(() => {
  // Pinned to IST midnight, not to each viewer’s own clock, so the letter lands on one
  // instant for everyone. Date.UTC(2026, 11, 31, 18, 30) is 1 Jan 2027 00:00 +05:30.
  const NEW_YEAR_DATE = new Date(Date.UTC(2026, 11, 31, 18, 30));
  const BIRTHDAY_DATE = new Date(2027, 5, 20, 0, 0, 0); // June 20, 2027 — turning 18!
  const STORAGE_MONTHS = "fae_2027_months_v2";
  const STORAGE_PETALS = "fae_2027_petals_v1";

  const LUCKY_SEVEN_CHARMS = [
    {
      title: "Petal 1 · Emerald Calm",
      message: "Just like your favourite colour green, you bring quiet peace, fresh breath, and life to every space you walk into, Fae.",
    },
    {
      title: "Petal 2 · Gemini Spark (Mithuna ♊︎)",
      message: "Your bright Gemini mind is pure starlight — playful, quick, endlessly curious, and full of stories worth listening to forever.",
    },
    {
      title: "Petal 3 · June 20 Solstice Magic",
      message: "Born on the longest, brightest edge of summer, you carry golden-hour warmth even in the middle of December.",
    },
    {
      title: "Petal 4 · Turning 18 in 2027",
      message: "Seventeen was luminous, and this year brings your 18th chapter — may stepping into it feel thrilling, gentle, and completely yours.",
    },
    {
      title: "Petal 5 · Lucky Number 7 Serendipity",
      message: "May lucky 7 follow you all through 2027: green lights when you're in a hurry, perfect timing, and sweet coincidences every week.",
    },
    {
      title: "Petal 6 · Rare Kindness",
      message: "The way you care about small things and make people feel seen is one of the rarest kinds of magic in the world.",
    },
    {
      title: "Petal 7 · The Golden Wish for Fae",
      message: "Seven petals open in full emerald bloom: may 2027 guard your smile, reward your dreams, and remind you every day how treasured you are.",
    },
  ];

  const MONTHLY_BLESSINGS = [
    {
      month: "January",
      symbol: "✦",
      lines: [
        "Heyy, twin. You know that thing you keep saying you’ll do someday? I hope January is when you get to text me, “I finally tried it.”",
        "Give today your best and leave a little room for God to surprise you with the result.",
        "You don’t have to figure out all of 2027 in January, okie?",
      ],
      source: "Inspired by Bhagavad Gita 2.47  ·  Matthew 6:34",
    },
    {
      month: "February",
      symbol: "♡",
      lines: [
        "I hope a ridiculously fluffy cat walks past ten other people and comes straight to you.",
        "Honestly, good choice.",
        "You have a way of making someone feel safe without even realising it. I’d know.",
        "May the kindness you show every living creature find its way back to you, especially on the days you need it most.",
      ],
      source: "Inspired by Bhagavad Gita 12.13  ·  Proverbs 11:25",
    },
    {
      month: "March",
      symbol: "✿",
      lines: [
        "Hum... have you ever noticed how two flowers on the same branch can bloom on different mornings?",
        "Nobody calls the second one late.",
        "I hope you remember that whenever you feel like everyone else is getting ahead. May God help you follow your own path and see the beauty in your own timing.",
        "You’re allowed to take your time too, madam.",
      ],
      source: "Inspired by Bhagavad Gita 3.35  ·  Ecclesiastes 3:11",
    },
    {
      month: "April",
      symbol: "☀",
      lines: [
        "I hope we have a 1v1 so funny that halfway through, we both forget who’s winning.",
        "Okay, fine. You’ll remember. I’m probably the one who’ll be trying to forget.",
        "My wish for you is a heart that stays steady through wins and losses, and the kind of laughter that makes a difficult day feel lighter.",
        "Same time tomorrow, dumbo?",
      ],
      source: "Inspired by Bhagavad Gita 2.38  ·  Proverbs 17:22",
    },
    {
      month: "May",
      symbol: "✧",
      lines: [
        "I hope one of those places you’ve saved in a reel becomes the view outside your train window.",
        "May you feel God’s presence in the sunlight on your face and in the moonlight on your way home. May He keep you safe wherever you go.",
        "And if we ever take that trip together, I remember the deal.",
        "The window seat is yours.",
      ],
      source: "Inspired by Bhagavad Gita 7.8  ·  Psalm 121:8",
    },
    {
      month: "June",
      symbol: "♊︎",
      badge: "20 June · Turning 18 · Gemini",
      isBirthday: true,
      heading: "Happy Birthday Fae",
      lines: [
        "Ahhh... if I could make you one reel today, I’d show you a few moments from my side of the screen.",
        "You’d see me open our chat after a really hard day and put my phone down smiling. You gave me your time without asking for anything back. I wish you could’ve seen what that meant to me.",
        "I hope someone wraps up a little thing you mentioned once, ages ago, and never thought anyone would remember.",
        "May God bless you, keep you safe and give you peace.",
        "I’m so glad you were born, twin.",
      ],
      source: "Inspired by Bhagavad Gita 17.20  ·  Numbers 6:24–26",
    },
    {
      month: "July",
      symbol: "⑦",
      badge: "Lucky Month 07 ✦",
      isLucky: true,
      lines: [
        "I hope July gives you a rainy evening, a cosy blanket, your favourite Netflix show and absolutely nothing left to do.",
        "May you find a little balance between doing your best and giving yourself a break. And when you close your eyes, may God quiet your thoughts and help you sleep peacefully.",
        "The reels can wait till morning, okie?",
      ],
      source: "Inspired by Bhagavad Gita 6.17  ·  Psalm 4:8",
    },
    {
      month: "August",
      symbol: "❀",
      lines: [
        "I hope you get to say “I had a bad day” without typing “sorry for bothering you” first.",
        "May the people around you listen before they answer and tell you the truth gently. I hope I do that for you too.",
        "And if you ever feel alone in a room full of people, send me a dot. I’ll just ask one thing.",
        "Wanna talk or should I start yapping?",
      ],
      source: "Inspired by Bhagavad Gita 17.15  ·  James 1:19",
    },
    {
      month: "September",
      symbol: "❖",
      lines: [
        "Remember that reel about how girlfriend, boyfriend and friend all end with END, so we should be twins?",
        "To me, END means Effort Never Dies.",
        "I hope September lets you see a little of what’s been growing from all the good you’ve quietly done.",
        "And if you ever wonder whether those little efforts matter, ask me. I still remember yours.",
      ],
      source: "Inspired by Bhagavad Gita 2.40  ·  Galatians 6:9",
    },
    {
      month: "October",
      symbol: "✵",
      lines: [
        "You know what I like about a little lamp? It can’t show you the whole road, but it can show you where to put your foot next.",
        "The Gita speaks of wisdom as a lamp, and the Bible describes God’s word as a light for our path.",
        "So if October ever feels confusing, I hope God gives you enough light for just one step.",
        "We can figure out the next one later.",
      ],
      source: "Inspired by Bhagavad Gita 10.11  ·  Psalm 119:105",
    },
    {
      month: "November",
      symbol: "♡",
      lines: [
        "“Heyyy, guess whattt!”",
        "That’s the message I hope I get from you this month. The kind where you’re typing so fast I have to wait for the fourth message to understand the first three.",
        "May you have people who celebrate your happiness like it’s their own and stay just as close when things get hard.",
        "And yes, I want the whole story. Start from the beginning.",
      ],
      source: "Inspired by Bhagavad Gita 6.32  ·  Romans 12:15",
    },
    {
      month: "December",
      symbol: "★",
      lines: [
        "I hope one ordinary evening in December, you pause in the middle of whatever you’re doing and smile.",
        "“Wait... I used to pray for this.”",
        "And if a few wishes are still waiting, may your heart stay as steady as the ocean. I hope you can thank God for what came true and trust Him with what comes next.",
        "And one last thing, twin.",
        "Be happy, be humble, stay healthy and blessed.",
      ],
      source: "Inspired by Bhagavad Gita 2.70  ·  Philippians 4:6–7",
    },
  ];

  // Toast helper
  const toastHost = document.getElementById("toast");
  const TOAST_LIFE = 3600;
  function showToast(msg) {
    if (!toastHost) return;
    const note = document.createElement("div");
    note.className = "toast";
    note.textContent = msg;
    toastHost.appendChild(note);
    // Each message arrives, holds and leaves on its own, like the hub. The cap keeps a burst of
    // milestones from stacking far enough down to cover the page.
    while (toastHost.children.length > 3) toastHost.removeChild(toastHost.firstElementChild);
    const drop = () => { if (note.isConnected) note.remove(); };
    note.addEventListener("animationend", drop);
    // Reduced motion disables the lifecycle animation, so animationend never fires and the timer
    // is what makes the message leave.
    setTimeout(drop, TOAST_LIFE + 700);
  }

  let background = null;
  let motionPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The INKVERSE master page carries its own operator console. This is a keepsake, so the
  // footage is locked to its cinematic master and that console is sealed from view.
  function sealAmeChrome(frame) {
    const doc = frame.contentDocument;
    if (!doc || !doc.body) return false;
    if (!doc.getElementById("fae-chrome-seal")) {
      const seal = doc.createElement("style");
      seal.id = "fae-chrome-seal";
      seal.textContent = "#panel,#show{display:none!important}";
      (doc.head || doc.documentElement).appendChild(seal);
    }
    doc.body.classList.add("clean");
    return true;
  }

  // The integration entry inlines the 4K master, so a phone would have to pull ~86 MB before
  // a single frame paints. Those clients stream a 1 MB 720p cut of the very same footage;
  // desktop keeps the locked 4K composition exactly as it is.
  function preferLightBackground() {
    if (window.matchMedia("(pointer: coarse)").matches) return true;
    const conn = navigator.connection;
    if (conn && (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || ""))) return true;
    return window.innerWidth < 700;
  }

  function mountCompactBackground() {
    const video = document.createElement("video");
    video.id = "fae-compact-bg";
    video.setAttribute("aria-hidden", "true");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    // The shipped 1080p cut is 34 MB for eighteen seconds, which a phone sharing one free tunnel
    // can abandon mid-stream and leave on a grey half-decoded frame. Same footage, 1 MB, and the
    // poster paints the garden before a single video byte lands.
    video.poster = "./assets/bg-poster.jpg";
    video.src = "./assets/bg-720p.mp4";
    document.body.prepend(video);
    if (motionPaused) return video;
    // A phone that mounts the page while it is still being set up rejects the first play() and
    // never asks again, which leaves the background frozen on frame zero. Retry at the moments
    // where playback is actually allowed instead of trusting the single call at mount.
    function start() {
      if (video.paused) video.play().catch(() => {});
    }
    video.addEventListener("canplay", start);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") start();
    });
    // Some phone browsers only grant autoplay after the first touch.
    window.addEventListener("pointerdown", start, { once: true });
    start();
    return video;
  }

  if (preferLightBackground()) {
    mountCompactBackground();
  } else if (window.AME) {
    background = window.AME.create({
      src: "./ame-bg/integration/AME_V7_Integration_v5_4_1.html",
      container: document.body,
      zIndex: -1,
      interactive: false,
      readyTimeout: 60000,
    });
    window.FaeAmbience = background;
    const ameFrame = background.frame();
    ameFrame.addEventListener("load", () => sealAmeChrome(ameFrame));
    let sealTicks = 0;
    const sealTimer = setInterval(() => {
      sealAmeChrome(ameFrame);
      if (++sealTicks >= 40) clearInterval(sealTimer);
    }, 150);
    background.ready.then(async (status) => {
      if (status.ready === false || status.reason) throw new Error("Background unavailable");
      await background.setComposition(true);
      await background.setMode("max");
      await background.setMuted(true);
      await background.setVolume(35);
      if (motionPaused) await background.pause();
      else await background.play();
    })
      // A garden that fails to load leaves the emerald fallback painted behind the stage;
      // the letter, sky and fireworks all keep working without it.
      .catch(() => {});
  }


  // The Love Story instrumental sits under the whole page. The recording opens with ten seconds at
  // -34.6 dB, which reads as silence on a phone speaker, so playback lives in the body from 0:12
  // and never returns to that head. Browsers refuse sound before a gesture, so the first touch
  // arms it, and the header toggle is always there to quiet it.
  const musicEl = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  if (musicEl && musicToggle) {
    const MUSIC_LEVEL = 0.45;
    const MUSIC_START = 12;
    let musicOn = false;
    let waitingForGesture = false;
    let heldForHidden = false;

    function applyMusic(on) {
      musicOn = on;
      heldForHidden = false;
      musicToggle.setAttribute("aria-pressed", String(on));
      if (on) musicEl.play().then(disarmGesture).catch(() => musicToggle.setAttribute("aria-pressed", "false"));
      else musicEl.pause();
    }
    function musicStarted() {
      musicOn = true;
      heldForHidden = false;
      disarmGesture();
      musicToggle.setAttribute("aria-pressed", "true");
    }
    // The track is 7 MB, so the first tap on a shared mobile link often lands before the browser
    // has anything to play. Retiring the gesture listeners on that rejected play() used to leave
    // the page silent forever, so they stay until a play() actually resolves.
    function startMusic(ev) {
      if (ev && ev.target instanceof Node && musicToggle.contains(ev.target)) return;
      musicEl.play().then(musicStarted).catch(() => {});
    }
    function armGesture() {
      if (waitingForGesture) return;
      waitingForGesture = true;
      window.addEventListener("pointerdown", startMusic, { passive: true });
      window.addEventListener("click", startMusic, { passive: true });
      window.addEventListener("keydown", startMusic);
    }
    function disarmGesture() {
      waitingForGesture = false;
      window.removeEventListener("pointerdown", startMusic);
      window.removeEventListener("click", startMusic);
      window.removeEventListener("keydown", startMusic);
    }
    // Stay inside the audible body: the loop would otherwise wrap back into the silent head.
    function stayInBody() {
      if (!isFinite(musicEl.duration) || musicEl.seeking) return;
      if (musicEl.currentTime < MUSIC_START - 1 || musicEl.currentTime > musicEl.duration - 0.5) {
        musicEl.currentTime = MUSIC_START;
      }
    }
    musicEl.addEventListener("loadedmetadata", stayInBody);
    musicEl.addEventListener("timeupdate", stayInBody);
    musicToggle.addEventListener("click", () => applyMusic(!musicOn));
    // Body of the recording averages -20.8 dB, so 0.45 lands near -27.7 dB with peaks at -12.9 dBFS:
    // clearly present on a phone speaker and a laptop lid, with no clipping.
    musicEl.volume = MUSIC_LEVEL;
    if (!motionPaused) {
      musicEl
        .play()
        .then(musicStarted)
        .catch(() => {
          armGesture();
          showToast("Tap anywhere to wake the music \u266a");
        });
    } else {
      // Reduced motion asks for stillness on screen, not silence: nothing plays unprompted, but a
      // deliberate tap anywhere still brings the music.
      armGesture();
    }
    // A blocked play() at load is often just "not buffered yet", so retry once the data lands
    // while a gesture is still pending.
    musicEl.addEventListener("canplay", () => {
      if (waitingForGesture && musicEl.paused) startMusic();
    });
    // Leaving the tab hands the audio back to her; coming back resumes only if she had it playing.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        heldForHidden = !musicEl.paused;
        if (heldForHidden) musicEl.pause();
      } else if (heldForHidden) {
        musicEl.play().then(musicStarted).catch(() => {
          heldForHidden = false;
          musicToggle.setAttribute("aria-pressed", "false");
          armGesture();
        });
      }
    });
  }

  // Dual countdown (New Year 2027 & June 20, 2027 Sweet 18th Birthday)
  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMinutes = document.getElementById("cd-minutes");
  const elSeconds = document.getElementById("cd-seconds");
  const cdGrid = document.getElementById("countdown-grid");
  const cdCelebrate = document.getElementById("countdown-celebrate");
  const cdCaption = document.getElementById("countdown-caption");
  const cdTabNewYear = document.getElementById("cd-tab-ny");
  const cdTabBirthday = document.getElementById("cd-tab-bday");

  let countdownMode = "newyear";
  let midnightMomentStaged = Date.now() >= NEW_YEAR_DATE.getTime();
  let midnightDelivered = false;

  function pad(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  // She keeps asking how long, so every message says the exact time left instead of "not yet".
  function timeToMidnight() {
    const left = NEW_YEAR_DATE.getTime() - Date.now();
    if (left <= 0) return "midnight";
    const total = Math.ceil(left / 1000);
    const hours = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    if (hours > 0) return `${hours}h ${pad(mins)}m ${pad(secs)}s`;
    if (mins > 0) return `${mins}m ${pad(secs)}s`;
    return `${secs}s`;
  }

  function updateCountdown() {
    const now = new Date();
    const target = countdownMode === "birthday" ? BIRTHDAY_DATE : NEW_YEAR_DATE;
    const diff = target.getTime() - now.getTime();

    const clock = document.getElementById("header-clock");
    clock.textContent = `${now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(/,/g, "")}  ${now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`;
    clock.dateTime = now.toISOString();
    cdCaption.textContent = countdownMode === "birthday" ? "June 20 · your eighteenth chapter" : "opens at exactly 12:00 AM IST, 1 January 2027";
    cdGrid.classList.toggle("has-days", diff >= 86400000);
    const toNewYear = NEW_YEAR_DATE.getTime() - now.getTime();
    if (toNewYear <= 3600 && !midnightMomentStaged) {
      if (toNewYear > 0 && !document.hidden) {
        midnightMomentStaged = true;
        showToast("Three seconds to midnight — make a wish, Fae.");
        runMidnightMoment();
      } else if (toNewYear <= 0) {
        // A hidden tab gets its timers throttled to about one a minute, so the 1s tick can miss
        // midnight entirely. Replaying a stale 3-2-1 would be wrong; the moment has simply spent
        // itself, so hand her the letter against the real clock the moment the page runs again.
        midnightMomentStaged = true;
        midnightDelivered = true;
        showToast("Happy New Year, Fae. This moment belongs to you.");
        openLetter();
      }
    }

    if (diff <= 0) {
      if (cdGrid) cdGrid.style.display = "none";
      if (cdCelebrate) {
        cdCelebrate.textContent =
          countdownMode === "birthday"
            ? "✿ Happy 18th Birthday, Fae — Shine Bright, Gemini Star ♊︎ ✿"
            : "Happy New Year, Fae.";
        cdCelebrate.classList.add("visible");
      }
      if (countdownMode === "newyear") cdCaption.textContent = "your letter is ready to open";
      return;
    }

    if (cdGrid) cdGrid.style.display = "flex";
    if (cdCelebrate) cdCelebrate.classList.remove("visible");

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    if (elDays) elDays.textContent = pad(days);
    if (elHours) elHours.textContent = pad(hours);
    if (elMinutes) elMinutes.textContent = pad(minutes);
    if (elSeconds) elSeconds.textContent = pad(seconds);
  }

  function setCountdownMode(mode) {
    countdownMode = mode;
    if (cdTabNewYear) {
      cdTabNewYear.classList.toggle("active", mode === "newyear");
      cdTabNewYear.setAttribute("aria-pressed", String(mode === "newyear"));
    }
    if (cdTabBirthday) {
      cdTabBirthday.classList.toggle("active", mode === "birthday");
      cdTabBirthday.setAttribute("aria-pressed", String(mode === "birthday"));
    }
    updateCountdown();
  }

  // Throttled timers mean a backgrounded tab can sit on a stale clock for a minute. Coming back
  // re-reads the wall clock at once, and delivers the letter if midnight passed while she was away.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    updateCountdown();
    if (
      midnightMomentStaged &&
      !midnightDelivered &&
      !letterDialog.open &&
      !letterOpening &&
      Date.now() >= NEW_YEAR_DATE.getTime()
    ) {
      midnightDelivered = true;
      openLetter();
    }
  });

  if (cdTabNewYear) cdTabNewYear.addEventListener("click", () => setCountdownMode("newyear"));
  if (cdTabBirthday) cdTabBirthday.addEventListener("click", () => setCountdownMode("birthday"));

  // Midnight Moment: the only way in. No button, no preview — the clock alone triggers it.
  const overlay = document.getElementById("midnight-overlay");
  const overlayNum = document.getElementById("midnight-num");
  const overlayCap = document.getElementById("midnight-caption");
  let midnightRunning = false;
  let midnightTimers = [];

  function cancelMidnightMoment() {
    midnightTimers.forEach(clearTimeout);
    midnightTimers = [];
    overlay.classList.remove("active");
    midnightRunning = false;
    envelopeCard.disabled = false;
  }

  function runMidnightMoment() {
    if (midnightRunning || letterOpening || letterDialog.open) return;
    midnightRunning = true;
    envelopeCard.disabled = true;
    overlay.classList.add("active");
    const steps = [
      ["3", "A wish for your favourite colour…"],
      ["2", "A little luck. A little Gemini magic…"],
      ["1", "A hundred flowers, and one special person…"],
      ["2027", "Happy New Year, Fae."],
    ];
    // Scheduled against the clock, not against when this starts, so the last number lands on
    // 00:00:00 and the letter opens at midnight rather than a few seconds after it. A number
    // whose slot has already passed is skipped, and a late start opens the letter immediately.
    const toMidnight = NEW_YEAR_DATE.getTime() - Date.now();
    steps.forEach(([label, caption], index) => {
      const slot = (steps.length - 1 - index) * 1000;
      if (index < steps.length - 1 && slot > toMidnight) return;
      midnightTimers.push(setTimeout(() => {
        overlayNum.textContent = label;
        overlayCap.textContent = caption;
        if (index === steps.length - 1) {
          midnightDelivered = true;
          showToast("Happy New Year, Fae. This moment belongs to you.");
          openLetter();
        }
      }, Math.max(0, toMidnight - slot)));
    });
    midnightTimers.push(setTimeout(cancelMidnightMoment, Math.max(650, toMidnight + 650)));
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && midnightRunning) {
      cancelMidnightMoment();
      clearTimeout(letterTimer);
      letterOpening = false;
      envelopeCard.classList.remove("opened");
    }
  });

  // Interactive Lucky 7 Blooming Flower
  const flowerStage = document.getElementById("flower-stage");
  const flowerCore = document.getElementById("flower-core");
  const luckyStatus = document.getElementById("lucky7-status");
  const luckyTitle = document.getElementById("lucky7-title");
  const luckyMsg = document.getElementById("lucky7-message");
  const luckyDots = document.getElementById("lucky7-dots");
  const blossomCanvas = document.getElementById("lucky-blossom");

  let bloomedPetals = new Set();
  try {
    const savedPetals = JSON.parse(localStorage.getItem(STORAGE_PETALS) || "[]");
    if (Array.isArray(savedPetals)) bloomedPetals = new Set(savedPetals);
  } catch (_) {}

  function savePetals() {
    if (suppressPetalSave) return;
    try {
      localStorage.setItem(STORAGE_PETALS, JSON.stringify([...bloomedPetals]));
    } catch (_) {}
  }

  const petalHits = [];
  const dotButtons = [];
  const petalOpen = [0, 0, 0, 0, 0, 0, 0];
  let petalRaf = 0;
  let petalStamp = 0;
  let petalCtx = null;
  let stageSize = 300;
  let suppressPetalSave = false;
  let replayTimers = [];
  const calmMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function paintBlossom() {
    if (!petalCtx) return;
    petalCtx.clearRect(0, 0, stageSize, stageSize);
    window.FaeFlowers100.drawLuckyBlossom(petalCtx, stageSize / 2, stageSize / 2, stageSize * 0.32, {
      opens: petalOpen,
      rot: blossomSway,
    });
  }

  // A blossom that never moves looks printed on. This is a very slow tilt, throttled to about
  // 30 fps and only while the section is actually on screen.
  let blossomSway = 0;
  let swayRaf = 0;
  let swayStamp = 0;
  let swayVisible = false;

  function stepSway(now) {
    if (!swayVisible || calmMotion || document.hidden) {
      swayRaf = 0;
      swayStamp = 0;
      return;
    }
    if (!swayStamp || now - swayStamp >= 33) {
      swayStamp = now;
      blossomSway = Math.sin(now * 0.00042) * 0.055;
      paintBlossom();
    }
    swayRaf = requestAnimationFrame(stepSway);
  }

  function animateSway() {
    if (!swayRaf && swayVisible && !calmMotion) swayRaf = requestAnimationFrame(stepSway);
  }

  function stopSway() {
    swayVisible = false;
    if (swayRaf) {
      cancelAnimationFrame(swayRaf);
      swayRaf = 0;
    }
  }

  function stepBlossom(now) {
    const dt = petalStamp ? Math.min(0.05, (now - petalStamp) / 1000) : 0.016;
    petalStamp = now;
    const k = 1 - Math.exp(-dt * (calmMotion ? 14 : 2.6));
    let moving = false;
    for (let i = 0; i < 7; i++) {
      const target = bloomedPetals.has(i) ? 1 : 0;
      const delta = target - petalOpen[i];
      if (Math.abs(delta) > 0.002) {
        petalOpen[i] += delta * k;
        moving = true;
      } else {
        petalOpen[i] = target;
      }
    }
    paintBlossom();
    if (moving) {
      petalRaf = requestAnimationFrame(stepBlossom);
    } else {
      petalRaf = 0;
      petalStamp = 0;
    }
  }

  function animateBlossom() {
    if (!petalRaf) petalRaf = requestAnimationFrame(stepBlossom);
  }

  function sizeBlossom() {
    if (!blossomCanvas || !flowerStage) return;
    const box = flowerStage.getBoundingClientRect();
    stageSize = Math.max(160, Math.round(box.width || 300));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    blossomCanvas.width = Math.round(stageSize * dpr);
    blossomCanvas.height = Math.round(stageSize * dpr);
    petalCtx = blossomCanvas.getContext("2d");
    petalCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    petalHits.forEach((btn, i) => {
      const a = -Math.PI / 2 + (i / 7) * Math.PI * 2;
      btn.style.left = `${stageSize / 2 + Math.cos(a) * stageSize * 0.355}px`;
      btn.style.top = `${stageSize / 2 + Math.sin(a) * stageSize * 0.355}px`;
    });
    paintBlossom();
  }

  function syncLucky7UI(activeIndex) {
    petalHits.forEach((btn, i) => {
      const isOpen = bloomedPetals.has(i);
      btn.classList.toggle("bloomed", isOpen);
      btn.setAttribute("aria-pressed", String(isOpen));
    });
    dotButtons.forEach((dot, i) => {
      dot.classList.toggle("bloomed", bloomedPetals.has(i));
    });
    if (luckyStatus) {
      luckyStatus.textContent = `${bloomedPetals.size} / 7 lucky petals bloomed ✿`;
    }
    if (flowerCore) {
      flowerCore.classList.toggle("full-bloom", bloomedPetals.size === 7);
    }
    if (typeof activeIndex === "number" && LUCKY_SEVEN_CHARMS[activeIndex]) {
      if (luckyTitle) luckyTitle.textContent = LUCKY_SEVEN_CHARMS[activeIndex].title;
      if (luckyMsg) luckyMsg.textContent = LUCKY_SEVEN_CHARMS[activeIndex].message;
    }
  }

  function bloomPetal(index, celebrate = true) {
    const wasNew = !bloomedPetals.has(index);
    bloomedPetals.add(index);
    savePetals();
    syncLucky7UI(index);
    animateBlossom();
    if (window.FaeSky) {
      window.FaeSky.spawnFloatingBloom();
      if (wasNew && bloomedPetals.size === 7 && celebrate) window.FaeSky.triggerFinale(12);
    }
  }

  if (flowerStage && luckyDots) {
    if (blossomCanvas && window.FaeFlowers100) {
      LUCKY_SEVEN_CHARMS.forEach((charm, idx) => {
        const hit = document.createElement("button");
        hit.type = "button";
        hit.className = "petal-hit";
        hit.textContent = String(idx + 1);
        hit.setAttribute("aria-label", `Bloom petal ${idx + 1} — ${charm.title}`);
        hit.addEventListener("click", () => bloomPetal(idx, true));
        flowerStage.appendChild(hit);
        petalHits.push(hit);
      });
      for (let i = 0; i < 7; i++) petalOpen[i] = bloomedPetals.has(i) ? 1 : 0;
      sizeBlossom();
      window.addEventListener("resize", sizeBlossom);
    }

    LUCKY_SEVEN_CHARMS.forEach((charm, idx) => {
      const dBtn = document.createElement("button");
      dBtn.type = "button";
      dBtn.className = "lucky7-dot";
      dBtn.textContent = String(idx + 1);
      dBtn.setAttribute("aria-label", `Show ${charm.title}`);
      dBtn.addEventListener("click", () => bloomPetal(idx, true));
      luckyDots.appendChild(dBtn);
      dotButtons.push(dBtn);
    });

    const replayBtn = document.createElement("button");
    replayBtn.type = "button";
    replayBtn.className = "pill-btn lucky7-replay";
    replayBtn.textContent = "Watch it bloom again";
    replayBtn.addEventListener("click", () => replayBloom(true));
    luckyDots.parentNode.insertBefore(replayBtn, luckyDots);

    if (bloomedPetals.size > 0) {
      const last = [...bloomedPetals][bloomedPetals.size - 1];
      syncLucky7UI(last);
    } else {
      syncLucky7UI();
    }
  }

  if (flowerCore) {
    flowerCore.addEventListener("click", () => {
      LUCKY_SEVEN_CHARMS.forEach((_, idx) => {
        setTimeout(() => bloomPetal(idx, idx === 6), idx * 240);
      });
    });
  }

  function replayBloom(celebrate = true) {
    replayTimers.forEach(clearTimeout);
    replayTimers = [];
    suppressPetalSave = true;
    bloomedPetals.clear();
    if (luckyTitle) luckyTitle.textContent = "Seven petals, seven blessings";
    if (luckyMsg) luckyMsg.textContent = "Each one opening on its own, Fae — the way a whole year starts.";
    syncLucky7UI();
    animateBlossom();
    const step = calmMotion ? 150 : 660;
    LUCKY_SEVEN_CHARMS.forEach((_, idx) => {
      replayTimers.push(setTimeout(() => bloomPetal(idx, celebrate && idx === 6), 420 + idx * step));
    });
    replayTimers.push(setTimeout(() => {
      suppressPetalSave = false;
      savePetals();
    }, 420 + 7 * step + 900));
  }

  // Arriving is enough: the blossom opens itself, petal by petal, every time you come back to it.
  const luckySection = document.getElementById("lucky7");
  let lastAutoBloom = 0;
  function autoBloom() {
    if (calmMotion || document.hidden) return;
    for (let i = 0; i < 7; i++) petalOpen[i] = 0;
    lastAutoBloom = Date.now();
    replayBloom(false);
  }
  if (luckySection && "IntersectionObserver" in window) {
    let luckySeen = false;
    const luckyView = new IntersectionObserver((entries) => {
      const onScreen = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.15;
      if (onScreen) {
        swayVisible = true;
        animateSway();
      } else {
        stopSway();
        return;
      }
      if (entries[0].intersectionRatio < 0.4) return;
      if (!luckySeen) {
        luckySeen = true;
        setTimeout(autoBloom, 340);
      } else if (Date.now() - lastAutoBloom > 12000) {
        autoBloom();
      }
    }, { threshold: [0, 0.15, 0.4, 0.75] });
    luckyView.observe(luckySection);
  }

  // A hidden tab should not keep tilting a flower nobody can see.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (swayRaf) {
        cancelAnimationFrame(swayRaf);
        swayRaf = 0;
      }
    } else {
      animateSway();
    }
  });

  const envelopeCard = document.getElementById("envelope-card");
  const letterDialog = document.getElementById("letter-dialog");
  const resealBtn = document.getElementById("reseal-btn");
  const peekStatus = document.getElementById("peek-status");
  let letterOpening = false;
  let letterTimer;
  let peeks = 0;
  try {
    peeks = Math.max(0, Number.parseInt(localStorage.getItem("fae_2027_peeks"), 10) || 0);
  } catch (_) {}
  const refusals = [
    "Nice try, Fae. Even your smile can't hurry midnight.",
    "A little patience, Gemini. The stars are still getting ready.",
    "Your lucky 7 isn't a secret password. I checked.",
    "The flowers know what's inside. They've promised not to tell.",
    "Not yet. Good things bloom in their own time.",
    "The ribbon is stubborn. Almost as curious as you.",
    "One more wish, one less minute. It'll be worth it.",
  ];
  function syncPeekStatus() {
    const tried = peeks ? `Tried to peek ${peeks} ${peeks === 1 ? "time" : "times"} — still not midnight.` : "A little patience, a little magic.";
    peekStatus.textContent = `${tried} Opens in ${timeToMidnight()}.`;
  }
  if (Date.now() < NEW_YEAR_DATE.getTime()) {
    syncPeekStatus();
    setTimeout(() => showToast(`Your letter opens in ${timeToMidnight()} — at exactly 12:00 AM, 1 January 2027.`), 1500);
    // Minute granularity on purpose: the hero countdown owns the seconds, this line only has to
    // stay honest, and a polite live region should not chatter once a tick.
    const peekTick = setInterval(() => {
      if (Date.now() >= NEW_YEAR_DATE.getTime()) { clearInterval(peekTick); return; }
      if (!letterOpening && !letterDialog.open) syncPeekStatus();
    }, 60000);
  } else {
    peekStatus.textContent = "The waiting is over. This letter is yours.";
  }

  // The letter now runs to forty-odd lines, so the reveal is spaced by hand and capped:
  // the last line should already be resting on the page by the time she scrolls to it.
  function staggerLetterLines() {
    const paper = document.getElementById("letter-paper");
    if (!paper) return;
    const lines = paper.querySelectorAll(".letter-date, .letter-salutation, .letter-body > *, .letter-signoff");
    lines.forEach((line) => line.classList.remove("letter-line"));
    void paper.offsetWidth;
    lines.forEach((line, i) => {
      line.style.animationDelay = `${(0.16 + Math.min(i, 15) * 0.085).toFixed(3)}s`;
      line.classList.add("letter-line");
    });
  }

  let letterFolded = true;

  function resetLetter() {
    if (letterFolded) return;
    letterFolded = true;
    envelopeCard.classList.remove("opened");
    envelopeCard.setAttribute("aria-expanded", "false");
    showToast("Letter folded away — it stays yours all year.");
    if (Date.now() < NEW_YEAR_DATE.getTime()) syncPeekStatus();
    envelopeCard.focus();
  }

  function foldLetter() {
    if (!letterDialog.open) return;
    letterDialog.close();
    resetLetter();
  }

  function openLetter() {
    if (letterOpening || letterDialog.open) return;
    if (Date.now() < NEW_YEAR_DATE.getTime()) return;
    letterOpening = true;
    envelopeCard.classList.remove("shake");
    envelopeCard.classList.add("opened");
    peekStatus.textContent = "Happy New Year, Fae. This is for you.";
    showToast("Your letter is open, Fae. Read it as slowly as you like.");
    if (!motionPaused) {
      window.FaeSky.triggerFinale(7);
      window.FaeSky.showerPetals(34);
    }
    runFlowerCascade();
    letterTimer = setTimeout(() => {
      letterOpening = false;
      envelopeCard.setAttribute("aria-expanded", "true");
      staggerLetterLines();
      letterFolded = false;
      letterDialog.showModal();
    }, motionPaused ? 50 : 1200);
  }

  envelopeCard.addEventListener("click", () => {
    if (Date.now() >= NEW_YEAR_DATE.getTime()) {
      openLetter();
      return;
    }
    peeks += 1;
    try { localStorage.setItem("fae_2027_peeks", String(peeks)); } catch (_) {}
    syncPeekStatus();
    envelopeCard.classList.remove("shake");
    void envelopeCard.offsetWidth;
    envelopeCard.classList.add("shake");
    showToast(`${refusals[(peeks - 1) % refusals.length]} Opens in ${timeToMidnight()}.`);
    const bounds = envelopeCard.getBoundingClientRect();
    window.FaeSky.spawnFloatingBloom(bounds.left + bounds.width * .45, bounds.top + bounds.height * .3, window.FaeFlowers100.getById(peeks === 7 ? 7 : (peeks % 100) + 1), false);
  });
  envelopeCard.addEventListener("animationend", () => envelopeCard.classList.remove("shake"));
  resealBtn.addEventListener("click", foldLetter);
  letterDialog.addEventListener("close", resetLetter);
  // Escape closes the dialog natively; where the close event never arrives, this is the only path
  // that still folds the envelope and hands focus back.
  letterDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") foldLetter();
  });

  const botanicalCanvas = document.getElementById("envelope-botanicals");
  const botanicalCtx = botanicalCanvas.getContext("2d");
  botanicalCtx.scale(2, 2);

  // The bouquet is drawn with the same botanical renderer as the 100-species sky:
  // tapered shaded stems, veined leaves, closed buds beside each open bloom.
  (function paintEnvelopeBouquet() {
    const F = window.FaeFlowers100;
    const ox = 229;
    const oy = 170;
    const qAt = (a, c, b, t) => { const m = 1 - t; return m * m * a + 2 * m * t * c + t * t * b; };
    const qTan = (a, c, b, t) => 2 * (1 - t) * (c - a) + 2 * t * (b - c);

    function stalk(lean, len, bend) {
      const k = bend === undefined ? 0.34 : bend;
      return {
        tx: ox + Math.sin(lean) * len,
        ty: oy - Math.cos(lean) * len,
        cx: ox + Math.sin(lean * k) * len * 0.6,
        cy: oy - Math.cos(lean * k) * len * 0.6,
      };
    }

    const cast = botanicalCtx.createRadialGradient(ox, 116, 10, ox, 116, 160);
    cast.addColorStop(0, "rgba(98, 76, 38, 0.15)");
    cast.addColorStop(1, "rgba(98, 76, 38, 0)");
    botanicalCtx.fillStyle = cast;
    botanicalCtx.beginPath();
    botanicalCtx.arc(ox, 116, 160, 0, Math.PI * 2);
    botanicalCtx.fill();

    [[-2.36, 52], [-1.86, 42], [-1.16, 46], [-0.72, 36], [-0.2, 44]].forEach(([a, l], i) => {
      F.drawLeaf(botanicalCtx, ox, oy + 6, l, l * 0.4, a, "#0a3120", i % 2 ? "#5aab79" : "#3c8859");
    });

    // [lean, stem length, bloom radius, species id] — seven stems for lucky 7.
    const sprays = [
      [-0.74, 104, 15, 88],
      [-0.47, 132, 21, 1],
      [-0.23, 92, 13, 96],
      [-0.02, 150, 26, 6],
      [0.21, 100, 16, 11],
      [0.48, 122, 19, 42],
      [0.76, 88, 12, 88],
    ].map(([lean, len, rad, id]) => Object.assign(stalk(lean, len), { rad, sp: F.getById(id) }));

    sprays.forEach((s, i) => {
      F.drawStem(botanicalCtx, ox, oy + 8, s.cx, s.cy, s.tx, s.ty, 3.6, 1.3, "#123f28", i % 2 ? "#5aa06f" : "#468e60");
      for (let k = 0; k < 2; k++) {
        const t = 0.44 + k * 0.26;
        const px = qAt(ox, s.cx, s.tx, t);
        const py = qAt(oy + 8, s.cy, s.ty, t);
        const ang = Math.atan2(qTan(oy + 8, s.cy, s.ty, t), qTan(ox, s.cx, s.tx, t));
        const ll = s.rad * (1.18 - k * 0.22);
        F.drawLeaf(botanicalCtx, px, py, ll, ll * 0.42, ang + (k % 2 ? 1.12 : -1.16), "#0d3a24", k % 2 ? "#58a977" : "#3d8a5b");
      }
    });

    [[-0.6, 78], [-0.14, 112], [0.36, 92], [0.62, 70]].forEach(([lean, len], i) => {
      const s = stalk(lean, len, 0.5);
      F.drawStem(botanicalCtx, ox, oy + 8, s.cx, s.cy, s.tx, s.ty, 1.9, 0.8, "#15452c", "#4e9a68");
      const bud = F.getById(88);
      for (let b = 0; b < 3; b++) {
        const t = 0.7 + b * 0.15;
        F.drawFlower(botanicalCtx, bud, qAt(ox, s.cx, s.tx, t), qAt(oy + 8, s.cy, s.ty, t), 6.4 - b * 1.2, {
          withLeaves: false,
          rot: i * 0.9 + b * 1.1,
          bloom: 0.62,
          alpha: 0.94,
        });
      }
    });

    sprays.forEach((s, i) => {
      if (i % 2 === 1) {
        F.drawFlower(botanicalCtx, s.sp, s.tx + s.rad * 0.5, s.ty + s.rad * 0.62, s.rad * 0.52, {
          withLeaves: false,
          rot: i * 0.7,
          bloom: 0.4,
          alpha: 0.95,
        });
      }
      F.drawFlower(botanicalCtx, s.sp, s.tx, s.ty, s.rad, { withLeaves: false, rot: i * 0.42 + 0.2 });
    });
  })();


  let cascadeRunning = false;

  function runFlowerCascade() {
    if (cascadeRunning) return;
    cascadeRunning = true;
    window.FaeSky.launch100FlowerCascade((flower, count) => {
      if (count === 100) cascadeRunning = false;
    });
  }

  // 12 Monthly Blessings grid (safe DOM construction)
  const monthsGrid = document.getElementById("months-grid");
  const progressCount = document.getElementById("months-progress");
  const bonusBanner = document.getElementById("bonus-banner");
  const revealAllBtn = document.getElementById("reveal-all-months");

  let revealedMonths = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_MONTHS) || "[]");
    if (Array.isArray(saved)) revealedMonths = new Set(saved);
  } catch (_) {}

  function saveMonths() {
    try {
      localStorage.setItem(STORAGE_MONTHS, JSON.stringify([...revealedMonths]));
    } catch (_) {}
  }

  function updateMonthProgress() {
    if (progressCount) {
      progressCount.textContent = `${revealedMonths.size} / 12 months unsealed`;
    }
    if (bonusBanner) {
      bonusBanner.classList.toggle("visible", revealedMonths.size === 12);
    }
  }

  // One wish reads at a time, in a full-width panel under the grid, so opening a card never
  // stretches its neighbours. These live at IIFE scope because "Unseal All 12" uses them too.
  const readerEl = document.getElementById("month-reader");
  const readerNum = document.getElementById("reader-num");
  const readerMonth = document.getElementById("reader-month");
  const readerBadge = document.getElementById("reader-badge");
  const readerBody = document.getElementById("reader-body");
  const readerSource = document.getElementById("reader-source");
  const readerClose = document.getElementById("reader-close");
  let openEntry = null;
  const monthEntries = [];

  function markCard(entry, reading) {
    entry.btn.classList.toggle("active", reading);
    entry.btn.setAttribute("aria-expanded", String(reading));
    entry.hintEl.textContent = reading
      ? "Reading now — tap to fold away"
      : `Tap to read your ${entry.item.month} wish`;
  }

  function closeReader() {
    if (readerEl) readerEl.classList.remove("visible");
    if (openEntry) {
      const folded = openEntry.item.month;
      markCard(openEntry, false);
      openEntry = null;
      showToast(`${folded} wish folded away.`);
    }
  }

  function fillReader(item, index) {
    readerNum.textContent = `Month ${String(index + 1).padStart(2, "0")}`;
    readerMonth.textContent = item.month;
    readerBadge.textContent = item.badge || "";
    readerBadge.hidden = !item.badge;
    readerBody.textContent = "";
    if (item.heading) {
      const headEl = document.createElement("p");
      headEl.className = "reader-heading";
      headEl.textContent = item.heading;
      readerBody.appendChild(headEl);
    }
    item.lines.forEach((line) => {
      const lineEl = document.createElement("p");
      lineEl.textContent = line;
      readerBody.appendChild(lineEl);
    });
    readerSource.textContent = item.source || "";
    readerSource.hidden = !item.source;
  }

  function openMonth(entry) {
    if (openEntry === entry) {
      closeReader();
      return;
    }
    if (openEntry) markCard(openEntry, false);
    fillReader(entry.item, entry.index);
    readerEl.classList.remove("visible");
    void readerEl.offsetWidth;
    readerEl.classList.add("visible");
    markCard(entry, true);
    openEntry = entry;
    // The petals stay quiet now, so the wishes carry the notifications. A month she has already
    // unsealed gets the one-at-a-time reminder; the very first unseal is announced by the click
    // handler instead, where the running count is known.
    if (revealedMonths.has(entry.index)) {
      showToast(`${entry.item.month} wish is open — tap another month and this one folds away.`);
    }
    // On a phone the panel can sit below the fold, so nudge it into view only when it is out of it.
    readerEl.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth", block: "nearest" });
  }

  if (readerClose) readerClose.addEventListener("click", closeReader);

  if (monthsGrid) {
    MONTHLY_BLESSINGS.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "month-card";
      if (item.isBirthday) btn.classList.add("birthday-month");
      if (item.isLucky) btn.classList.add("lucky-month");
      if (revealedMonths.has(index)) btn.classList.add("revealed");
      btn.setAttribute("aria-expanded", "false");

      const headerWrap = document.createElement("div");
      const topRow = document.createElement("div");
      topRow.className = "month-top";

      const numSpan = document.createElement("span");
      numSpan.className = "month-num";
      numSpan.textContent = `Month ${String(index + 1).padStart(2, "0")}`;

      const symSpan = document.createElement("span");
      symSpan.className = "month-symbol";
      symSpan.setAttribute("aria-hidden", "true");
      symSpan.textContent = item.symbol;

      topRow.appendChild(numSpan);
      topRow.appendChild(symSpan);

      const nameEl = document.createElement("h3");
      nameEl.className = "month-name";
      nameEl.textContent = item.month;

      headerWrap.appendChild(topRow);
      headerWrap.appendChild(nameEl);

      if (item.badge) {
        const badgeEl = document.createElement("span");
        badgeEl.className = "month-badge";
        badgeEl.textContent = item.badge;
        headerWrap.appendChild(badgeEl);
      }

      const hintEl = document.createElement("span");
      hintEl.className = "month-sealed-hint";
      hintEl.textContent = revealedMonths.has(index)
        ? `Tap to read your ${item.month} wish`
        : `Tap to unseal your ${item.month} wish`;

      btn.appendChild(headerWrap);
      btn.appendChild(hintEl);

      const entry = { btn, hintEl, item, index };
      monthEntries.push(entry);

      btn.addEventListener("click", () => {
        const firstTime = !revealedMonths.has(index);
        openMonth(entry);
        if (!firstTime) return;
        btn.classList.add("revealed");
        revealedMonths.add(index);
        saveMonths();
        updateMonthProgress();
        if (item.isBirthday && window.FaeSky) {
          window.FaeSky.bloomGardenShower(7);
          showToast("June 20 · Happy early 18th Birthday month, Fae! ♊︎");
        } else if (revealedMonths.size === 12 && window.FaeSky) {
          window.FaeSky.triggerFinale(10);
          showToast("All 12 months unsealed — starlight note unlocked! ✿");
        } else {
          showToast(`${item.month} wish unsealed — ${revealedMonths.size} of 12 read.`);
        }
      });

      monthsGrid.appendChild(btn);
    });
    updateMonthProgress();
  }

  if (revealAllBtn && monthsGrid) {
    revealAllBtn.addEventListener("click", () => {
      // Unsealing all twelve still keeps one-wish-at-a-time: everything is lit and counted,
      // but the reader stays shut.
      closeReader();
      monthEntries.forEach((entry, idx) => {
        entry.btn.classList.add("revealed");
        entry.btn.setAttribute("aria-expanded", "false");
        entry.hintEl.textContent = `Tap to read your ${entry.item.month} wish`;
        revealedMonths.add(idx);
      });
      saveMonths();
      updateMonthProgress();
      showToast("All 12 wishes unsealed at once — tap any month to read it.");
      if (window.FaeSky) window.FaeSky.triggerFinale(8);
    });
  }

  setTimeout(() => {
    if (!motionPaused && window.FaeSky) window.FaeSky.bloomGardenShower(7);
  }, 1500);

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
