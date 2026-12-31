/* AME VII background component — embeddable host wrapper for the integration build.
   Transport: same-origin iframe + postMessage RPC against the page-side Stage 5 kernel.
   Reader-first contract: mount() never throws and instance.ready never rejects unhandled; a failed
   background only ever produces an 'error' event plus isReady() === false. ready always settles — it
   resolves with { ready: false, reason } when the background stays silent, so hosts never hang.
   Error kinds: FATAL (transport cannot work, or the background stayed silent), TIMEOUT (a command went
   unanswered), REJECT (the page refused one directive; mirrored as a 'reject' event with state unchanged). */
(function (root, factory) {
  // Loading this file a second time on the same page must not orphan the instances the first load owns: their
  // frames, message listeners and in-flight replies are held in that closure, so overwriting the global would leave
  // a host with no reachable dispose(). A reload that carries the same build marker therefore keeps the existing
  // namespace and never runs the factory again; a different marker means an intentional upgrade replaces it.
  // The literal has to match WRAPPER_BUILD inside the factory.
  var WRAPPER_BUILD = '5.4.1-r6';
  if (typeof module === 'object' && module.exports) { module.exports = factory(root); return; }
  if (root.AME && root.AME.wrapperBuild === WRAPPER_BUILD) return;
  root.AME = factory(root);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  var API_VERSION = '1.0.0';
  var WRAPPER_BUILD = '5.4.1-r6';
  var PROTOCOL = 1;
  var METHODS = ['play', 'pause', 'resume', 'setMode', 'setQuality', 'setComposition', 'setVolume',
    'setMuted', 'setWeather', 'setLocation', 'setNarrationState', 'setAIWorkload',
    'setResourcePressure', 'getStatus', 'getDiagnostics', 'retryPlayback'];
  var WEATHER_MODES = ['auto', 'original', 'sun', 'dusk', 'night', 'rain', 'storm', 'fog'];
  var QUALITY_LADDER = ['adaptive', '1080', '1440', '2160'];
  var GOVERNOR_MODES = ['auto', 'cinematic', 'balanced', 'battery', 'reading', 'max'];
  var SUPPORTED = new Set(METHODS);
  var instances = new Set();
  var seq = 0;

  function fail(code, message, kind) {
    var error = new Error(message);
    error.code = code;
    error.kind = kind || 'FATAL';
    return error;
  }

  function hostOrigin(explicit) {
    // 8.4-05: the origin is the only thing keeping telemetry out of the wrong window, so a wildcard or an
    // unparseable string is refused rather than forwarded to postMessage, where the browser would happily
    // deliver replies to any host.
    if (explicit) {
      var value = String(explicit).trim().replace(/\/+$/, '');
      if (value === '*' || value === '') {
        throw fail('BAD_ORIGIN', 'AME.mount cannot use "' + value + '" as the RPC origin: the page would reply to any host');
      }
      // An origin, not a URL: postMessage would silently widen the audience for every reply.
      if (!/^https?:\/\/[A-Za-z0-9.\-_]+(?::\d{1,5})?$/i.test(value)) {
        throw fail('BAD_ORIGIN', 'AME.mount needs hostOrigin as an http(s) origin without a path, got ' + JSON.stringify(explicit));
      }
      return value;
    }

    var origin = (root.location && root.location.origin) || '';
    if (!origin || origin === 'null' || origin === 'file://') {
      throw fail('OPAQUE_ORIGIN', 'AME.mount needs an http(s) origin: file:// iframes cannot receive RPC replies');
    }
    return origin;
  }

  // 8.4-12: the page answers several commands with a full AME_STATUS() payload, not only getStatus.
  function isStatusShape(value) {
    return !!value && typeof value === 'object' && typeof value.phase === 'string';
  }


  function create(options) {
    var opts = options || {};
    if (!opts.src) throw fail('BAD_ARG', 'AME.create needs { src }');
    if (opts.container && (typeof opts.container !== 'object'
      || typeof opts.container.appendChild !== 'function')) {
      // 8.4-04: a plain object passes a typeof check and then throws inside appendChild, which used to
      // leak both the frame and the window listener.
      throw fail('BAD_ARG', 'container must be an element that accepts children');
    }


    var targetOrigin = hostOrigin(opts.hostOrigin);
    var frame = null;
    var container = opts.container || null;
    var pending = new Map();
    var listeners = new Map();
    var poll = null;
    var lastStatus = null;
    var lastStatusAt = 0;
    var disposed = false;
    var timeoutStreak = {};

    var readyPromise;
    var resolveReady;
    var messageHandler = null;
    var instance = null;

    readyPromise = new Promise(function (resolve) { resolveReady = resolve; });
    // Hosts that never await readiness must not accumulate unhandled rejections.
    readyPromise.catch(function () {});

    function emit(event, payload) {
      var set = listeners.get(event);
      if (!set) return;
      set.forEach(function (fn) {
        try { fn(payload); } catch (error) { /* a host listener must not break the transport */ }
      });
    }

    function rejectAll(error) {
      pending.forEach(function (entry) {
        clearTimeout(entry.timer);
        entry.reject(error);
      });
      pending.clear();
    }

    function onMessage(event) {
      var data = event.data;
      if (!data || data.type !== 'AME_VII_EVT' || data.protocol !== PROTOCOL) return;
      if (!frame || event.origin !== targetOrigin || event.source !== frame.contentWindow) return;
      if (data.event === 'ready') {
        if (isStatusShape(data.data)) { lastStatus = data.data; lastStatusAt = Date.now(); }
        emit('ready', data.data);
        resolveReady(data.data);
        return;
      }

      if (data.event === 'status' || data.event === 'seam') {
        if (data.data && data.data.phase) { lastStatus = data.data; lastStatusAt = Date.now(); }
        emit(data.event, data.data);
        return;
      }
      var entry = pending.get(data.id);
      if (!entry) return;
      pending.delete(data.id);
      clearTimeout(entry.timer);
      if (data.ok) {
        timeoutStreak[entry.method] = 0;
        if (isStatusShape(data.data)) { lastStatus = data.data; lastStatusAt = Date.now(); }
        entry.resolve(data.data);
      } else {

        // A rejected directive is a host/API error, not a dead background: it gets its own event and
        // kind so hosts never render "background unavailable" because someone passed '8k' as a rung.
        var error = fail((data.error && data.error.code) || 'PAGE_ERROR',
          entry.method + ': ' + ((data.error && data.error.message) || 'rejected by page'), 'REJECT');
        emit('reject', error);
        emit('error', error);
        entry.reject(error);
      }
    }

    function post(message) {
      if (!frame || !frame.contentWindow) throw fail('NO_FRAME', 'AME instance has no live frame');
      frame.contentWindow.postMessage(message, targetOrigin);
    }

    function call(method, args, timeout, quiet) {

      if (disposed) return Promise.reject(fail('DISPOSED', 'AME instance is disposed', 'DISPOSED'));
      if (!SUPPORTED.has(method)) return Promise.reject(fail('UNSUPPORTED', 'AME: unsupported method "' + method + '"', 'REJECT'));
      var id = ++seq;
      var limit = Number(timeout) > 0 ? Number(timeout) : 12000;
      return new Promise(function (resolve, reject) {
        var timer = setTimeout(function () {
          pending.delete(id);
          var error = fail('TIMEOUT', 'AME.' + method + ' timed out after ' + limit + 'ms', 'TIMEOUT');
          // 8.4-11: a slow page must not turn into one error event per poll tick.
          timeoutStreak[method] = (timeoutStreak[method] || 0) + 1;
          if (!quiet && (timeoutStreak[method] === 1 || timeoutStreak[method] % 5 === 0)) {
            emit('error', Object.assign(error, { consecutive: timeoutStreak[method] }));
          }

          reject(error);
        }, limit);

        pending.set(id, { resolve: resolve, reject: reject, timer: timer, method: method });
        try {
          post({ type: 'AME_VII_CMD', protocol: PROTOCOL, id: id, method: method, args: args || {} });
        } catch (error) {
          clearTimeout(timer);
          pending.delete(id);
          reject(error);
        }
      });
    }

    function buildFrame() {
      var el = root.document.createElement('iframe');
      var url = opts.src + (opts.src.indexOf('?') >= 0 ? '&' : '?') + 'ameOrigin=' + encodeURIComponent(targetOrigin);
      el.setAttribute('src', url);
      el.setAttribute('title', opts.title || 'Animated background');
      // Declaring the frame hidden while pointerEvents makes it clickable would expose interactive UI
      // that assistive technology is told does not exist, so the two decisions have to agree.
      if (opts.interactive) el.setAttribute('tabindex', '0');
      else { el.setAttribute('aria-hidden', 'true'); el.setAttribute('tabindex', '-1'); }
      el.setAttribute('allow', 'autoplay; fullscreen');
      el.setAttribute('referrerpolicy', 'no-referrer');
      el.setAttribute('fetchpriority', 'high');
      el.setAttribute('credentialless', 'false');
      el.setAttribute('loading', 'eager');
      el.setAttribute('data-ame-api', API_VERSION);
      el.setAttribute('frameborder', '0');
      var style = el.style;
      style.position = opts.staticPosition ? 'static' : 'fixed';
      style.inset = '0';
      style.width = '100%';
      style.height = '100%';
      style.border = '0';
      style.zIndex = String(opts.zIndex === undefined ? -1 : opts.zIndex);
      style.pointerEvents = opts.interactive ? 'auto' : 'none';
      style.colorScheme = 'normal';
      return el;
    }

    function mount() {
      if (disposed) return Promise.reject(fail('DISPOSED', 'AME instance is disposed', 'DISPOSED'));
      if (frame) return readyPromise;
      if (container && container.__ameInstance && container.__ameInstance !== instance) {
        // Idempotent per container: re-mounting must not add a second context or listener set.
        return container.__ameInstance.ready;
      }
      // Attach the frame first: the listener only exists once the DOM actually took the element, so a
      // rejected container cannot leave an orphan listener behind (8.4-04).
      try {
        frame = buildFrame();
        if (container) container.appendChild(frame);
        else root.document.documentElement.appendChild(frame);
      } catch (error) {
        frame = null;
        var mountFailure = fail('MOUNT_FAILED', 'AME could not attach its background frame: '
          + ((error && error.message) || error));
        resolveReady({ version: API_VERSION, ready: false, reason: mountFailure.code, message: mountFailure.message });
        emit('error', mountFailure);
        return readyPromise;
      }
      if (container) container.__ameInstance = instance;
      messageHandler = onMessage;
      root.addEventListener('message', messageHandler);
      var limit = Number(opts.readyTimeout) > 0 ? Number(opts.readyTimeout) : 90000;
      setTimeout(function () {
        if (disposed || lastStatus) return;
        // The page is only obliged to answer a command; silence is not proof of death, so ask once before
        // declaring the background unavailable (8.4-02).
        call('getStatus', {}, Math.max(50, Math.min(limit, 8000)), true).then(function (status) {

          if (disposed) return;
          if (isStatusShape(status)) {
            lastStatus = status;
            lastStatusAt = Date.now();
            resolveReady(status);
            emit('status', status);
            return;
          }
          degrade();
        }, degrade);
      }, limit);
      if (opts.pollStatus) startPoll(opts.pollStatus);
      return readyPromise;

      function degrade() {
        if (disposed || lastStatus) return;
        var error = fail('READY_TIMEOUT', 'AME background did not report status within ' + limit + 'ms; the reader stays usable');
        // Hosts that await readiness must not hang forever on a silent background: ready resolves
        // with an honest degraded descriptor instead of staying pending or rejecting.
        resolveReady({ version: API_VERSION, ready: false, reason: error.code, message: error.message });
        emit('error', error);
      }
    }


    function startPoll(ms) {
      stopPoll();
      var period = Math.max(1000, Number(ms) || 5000);
      var inFlight = false;
      poll = setInterval(function () {
        // 8.4-11: the deadline has to outlive the period, and a slow reply must not stack a second poll.
        if (inFlight || disposed) return;
        inFlight = true;
        call('getStatus', {}, Math.round(period * 2.5)).then(function (status) {
          inFlight = false;
          if (disposed) return;
          if (isStatusShape(status)) { lastStatus = status; lastStatusAt = Date.now(); }
          emit('status', status);
        }, function () { inFlight = false; });
      }, period);
      return period;
    }


    function stopPoll() {
      if (poll) { clearInterval(poll); poll = null; }
    }

    instance = {
      apiVersion: API_VERSION,
      protocol: PROTOCOL,
      ready: readyPromise,
      isReady: function () { return !!lastStatus && lastStatus.phase === 'playing'; },
      isDisposed: function () { return disposed; },
      getStatus: function () {
        return { cached: lastStatus, stalenessMs: lastStatus ? Date.now() - lastStatusAt : null, disposed: disposed };
      },
      refreshStatus: function () { return call('getStatus', {}); },
      getDiagnostics: function () { return call('getDiagnostics', {}, 20000); },
      on: function (event, fn) {
        if (typeof fn !== 'function') throw fail('BAD_ARG', 'AME.on needs a function');
        // 8.4-23: a listener on a disposed instance could never fire and never left the map.
        if (disposed) return function () {};
        var set = listeners.get(event);
        if (!set) { set = new Set(); listeners.set(event, set); }
        set.add(fn);
        return function () { instance.off(event, fn); };
      },

      off: function (event, fn) {
        var set = listeners.get(event);
        if (set) set.delete(fn);
        if (set && !set.size) listeners.delete(event);
      },
      listenerCount: function () {
        var total = 0;
        listeners.forEach(function (set) { total += set.size; });
        return total;
      },
      mount: mount,
      unmount: function () { return dispose(); },
      dispose: function () { return dispose(); },
      frame: function () { return frame; }
    };

    METHODS.forEach(function (method) {
      // getStatus is the synchronous cached read the reader renders from; refreshStatus is its RPC twin.
      // setComposition has an explicit shape below; generating the heuristic version first only made a
      // dead wrapper (8.4-23).
      if (instance[method] || method === 'setComposition') return;

      instance[method] = function (arg) {
        var args = method === 'setMode' ? { mode: arg }
          : method === 'setQuality' ? { quality: arg }
          : method === 'setWeather' && typeof arg === 'string' ? { mode: arg }
          : method === 'setVolume' && typeof arg === 'number' ? { volume: arg }
          : method === 'setMuted' && typeof arg === 'boolean' ? { muted: arg }
          : arg || {};
        return call(method, args);
      };
    });
    // The directive names both pause/resume and a plain play toggle; resume is an alias of play.
    instance.setComposition = function (fillOrOptions) {
      if (typeof fillOrOptions === 'boolean') return call('setComposition', { fill: fillOrOptions });
      if (fillOrOptions && typeof fillOrOptions === 'object') return call('setComposition', fillOrOptions);
      if (fillOrOptions === undefined || fillOrOptions === null) return call('setComposition', {});
      // 8.4-23: the old heuristic swallowed 'cover' into {}, so the page saw an empty directive.
      return Promise.reject(fail('BAD_ARG', 'AME.setComposition needs a boolean or an options object', 'REJECT'));
    };

    function dispose() {
      if (disposed) return Promise.resolve({ disposed: true, alreadyDisposed: true });
      disposed = true;
      stopPoll();
      resolveReady({ version: API_VERSION, ready: false, reason: 'DISPOSED', message: 'AME instance was unmounted before the background reported' });
      if (messageHandler) { root.removeEventListener('message', messageHandler); messageHandler = null; }
      rejectAll(fail('DISPOSED', 'AME instance is disposed', 'DISPOSED'));
      // 8.4-23: 'dispose' used to be emitted after the map was cleared, so no subscriber could ever see it.
      emit('dispose', { disposed: true });
      listeners.clear();
      if (frame) {
        var parent = frame.parentNode;
        if (parent) parent.removeChild(frame);
        frame = null;
      }
      if (container && container.__ameInstance === instance) delete container.__ameInstance;
      instances.delete(instance);
      return Promise.resolve({ disposed: true });
    }


    instances.add(instance);
    if (opts.autoplay !== false) mount();
    return instance;
  }

  var defaultInstance = null;

  // 8.4-03: these members are synchronous on a live instance, so they must stay synchronous — and typed —
  // when there is no instance. Returning a rejected Promise from AME.isReady() made every host check
  // truthy and left an unhandled rejection behind.
  var SYNC_WITHOUT_INSTANCE = {
    getStatus: function () { return { cached: null, stalenessMs: null, disposed: true }; },
    isReady: function () { return false; },
    isDisposed: function () { return true; },
    listenerCount: function () { return 0; },
    on: function () { return function () {}; },
    off: function () { return undefined; }
  };

  function rejected(message) {
    var out = Promise.reject(fail('NO_INSTANCE', message));
    out.catch(function () {});
    return out;
  }

  function deadInstance(error) {
    var reason = (error && error.code) || 'BAD_ARG';
    var message = (error && error.message) || String(error);
    var dead = {
      apiVersion: API_VERSION,
      protocol: PROTOCOL,
      ready: Promise.resolve({ version: API_VERSION, ready: false, reason: reason, message: message }),
      isReady: function () { return false; },
      isDisposed: function () { return true; },
      getStatus: function () { return { cached: null, stalenessMs: null, disposed: true }; },
      listenerCount: function () { return 0; },
      on: function () { return function () {}; },
      off: function () { },
      mount: function () { return Promise.resolve({ version: API_VERSION, ready: false, reason: reason, message: message }); },
      unmount: function () { return Promise.resolve({ disposed: true, alreadyDisposed: true }); },
      dispose: function () { return Promise.resolve({ disposed: true, alreadyDisposed: true }); },
      frame: function () { return null; },
      creationError: { code: reason, message: message }
    };
    METHODS.concat(['refreshStatus', 'getDiagnostics']).forEach(function (method) {
      dead[method] = function () { return rejected('AME.' + method + ' has no mounted instance: ' + message); };
    });
    return dead;
  }

  var AME = {

    version: API_VERSION,
    wrapperBuild: WRAPPER_BUILD,
    protocol: PROTOCOL,
    methods: METHODS.slice(),
    weatherModes: WEATHER_MODES.slice(),
    qualityLadder: QUALITY_LADDER.slice(),
    governorModes: GOVERNOR_MODES.slice(),
    create: create,
    mount: function (options) {
      if (defaultInstance && !defaultInstance.isDisposed()) return defaultInstance;
      try {
        defaultInstance = create(options);
      } catch (error) {
        // 8.4-04: mount() is documented never to throw. A bad src/container/origin yields a dead instance
        // with the same surface instead of exploding inside the host's render path.
        return deadInstance(error);
      }
      defaultInstance.ready.then(function () {}, function () {});
      return defaultInstance;
    },
    unmount: function () {
      if (!defaultInstance) return Promise.resolve({ disposed: false });
      var done = defaultInstance.unmount();
      defaultInstance = null;
      return done;
    },
    getInstance: function () { return defaultInstance; },
    activeInstances: function () {
      var live = [];
      instances.forEach(function (i) { if (!i.isDisposed()) live.push(i); });
      return live;
    }
  };

  // Every instance method is also exposed on the namespace for the documented single-instance case.
  METHODS.concat(['refreshStatus', 'getDiagnostics', 'on', 'off', 'isReady', 'isDisposed', 'listenerCount']).forEach(function (method) {
    if (AME[method]) return;
    AME[method] = function () {
      var args = arguments;
      if (!defaultInstance || defaultInstance.isDisposed()) {
        var neutral = SYNC_WITHOUT_INSTANCE[method];
        if (neutral) return neutral.apply(AME, args);
        return rejected('AME.' + method + ' needs a mounted instance');
      }
      return defaultInstance[method].apply(defaultInstance, args);
    };
  });


  return AME;
});
