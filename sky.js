(() => {
  const canvas = document.getElementById("sky-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // A tall phone at 2x is a four-times-larger surface to clear for stars that are two dots wide,
  // and it shares every frame with the garden video, so touch renders lighter.
  const TOUCH = window.matchMedia("(pointer: coarse)").matches;
  const MAX_DPR = TOUCH ? 1.25 : 2;
  const MIN_FRAME_MS = TOUCH ? 31 : 0;
  let lastPaint = 0;

  const PALETTES = [
    ["#d1fae5", "#6ee7b7", "#10b981"],
    ["#fef3c7", "#f5dc93", "#6ee7b7"],
    ["#ecfdf5", "#a7f3d0", "#34d399"],
    ["#fff1f2", "#fbcfe8", "#6ee7b7"],
    ["#fef9c3", "#86efac", "#22c55e"],
  ];

  const FLOWER_PALETTES = [
    { outer: "#6ee7b7", inner: "#d1fae5", core: "#fde68a", stem: "#1f7a55" },
    { outer: "#a7f3d0", inner: "#ecfdf5", core: "#fcd34d", stem: "#248f63" },
    { outer: "#f5dc93", inner: "#fffbeb", core: "#4ade9d", stem: "#237a57" },
    { outer: "#f9c8d4", inner: "#fff1f2", core: "#fde047", stem: "#22805a" },
    { outer: "#34d399", inner: "#bbf7d0", core: "#fef08a", stem: "#166547" },
  ];

  // The five wishes the sky carries forever. Each owns a lantern that relaunches itself
  // after drifting off the top, so they loop without a form, a list, or a button.
  const WISHES = ["Be happy", "Be humble", "Stay healthy", "Start embrace yourself", "Be kind"];

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

  const stars = [];
  const shootingStars = [];
  const rockets = [];
  const particles = [];
  const lanterns = [];
  const petals = [];
  const gardenFlowers = [];
  const floatingBlooms = [];
  const fireflies = [];
  const geminiStars = [];
  const bloomFireworks = [];

  let twinPulse = 0;
  let heroFade = 1;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let animationFrame = 0;
  const flowerSprites = new Map();
  let shootingStarTimer = 130;
  let skyShowTimer = 12000;
  let finaleQueue = 0;
  let finaleTick = 0;
  let lastTime = performance.now();

  const soundCallbacks = {
    onBurst: null,
    onStarChime: null,
    onBloom: null,
  };

  function resize() {
    const nextW = window.innerWidth || canvas.clientWidth;
    const nextH = window.innerHeight || canvas.clientHeight;
    if (nextW <= 0 || nextH <= 0) return false;
    width = nextW;
    height = nextH;
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedStars();
    layoutGeminiStars();
    seedPetals();
    seedGarden();
    seedFireflies();
    return true;
  }

  function seedStars() {
    stars.length = 0;
    const count = Math.min(90, Math.max(35, Math.floor((width * height) / 16000)));
    for (let i = 0; i < count; i++) {
      const pick = Math.random();
      let color = "#f0fdf4";
      if (pick < 0.34) color = "#a7f3d0";
      else if (pick < 0.58) color = "#fef3c7";
      else if (pick < 0.7) color = "#bbf7d0";

      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.35,
        alpha: Math.random() * 0.65 + 0.22,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        phase: Math.random() * Math.PI * 2,
        color,
        glow: 0,
      });
    }
  }

  function layoutGeminiStars() {
    // Gemini Twin Stars (Castor & Pollux) flanking the upper sky
    geminiStars.length = 0;
    if (width <= 640) return;
    const top = width < 900 ? 68 : 90;
    const leftX = Math.max(54, width * 0.19);
    const rightX = Math.min(width - 54, width * 0.81);
    geminiStars.push(
      {
        label: "Castor ♊",
        x: leftX,
        y: top + 26,
        twinX: leftX + 26,
        twinY: top + 62,
        phase: 0.4,
      },
      {
        label: "Pollux ♊",
        x: rightX,
        y: top + 22,
        twinX: rightX - 24,
        twinY: top + 60,
        phase: 2.1,
      }
    );
  }

  function withAlpha(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  }

  const petalSprites = [];

  function buildPetalSprites() {
    if (petalSprites.length) return;
    [
      ["#6ee7b7", "#ecfdf5"],
      ["#a7f3d0", "#fefce8"],
      ["#f5dc93", "#fff8dd"],
      ["#f9c8d4", "#fff3f6"],
      ["#d9fbe8", "#ffffff"],
    ].forEach(([body, edge]) => {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 76;
      const p = sprite.getContext("2d");
      p.translate(38, 38);

      const glow = p.createRadialGradient(0, 0, 0, 0, 0, 36);
      glow.addColorStop(0, withAlpha(body, 0.36));
      glow.addColorStop(0.55, withAlpha(body, 0.12));
      glow.addColorStop(1, withAlpha(body, 0));
      p.fillStyle = glow;
      p.beginPath();
      p.arc(0, 0, 36, 0, Math.PI * 2);
      p.fill();

      const shape = () => {
        p.beginPath();
        p.moveTo(0, -23);
        p.bezierCurveTo(15, -13, 13, 13, 0, 23);
        p.bezierCurveTo(-13, 13, -15, -13, 0, -23);
        p.closePath();
      };

      const fill = p.createLinearGradient(0, 23, 0, -23);
      fill.addColorStop(0, withAlpha(body, 0.55));
      fill.addColorStop(0.55, withAlpha(body, 0.94));
      fill.addColorStop(1, withAlpha(edge, 0.98));
      shape();
      p.fillStyle = fill;
      p.fill();

      p.save();
      shape();
      p.clip();
      const sheen = p.createLinearGradient(-15, 6, 13, -20);
      sheen.addColorStop(0, "rgba(255,255,255,0)");
      sheen.addColorStop(0.62, "rgba(255,255,255,0.34)");
      sheen.addColorStop(1, "rgba(255,255,255,0.08)");
      p.fillStyle = sheen;
      p.fillRect(-16, -24, 32, 48);
      p.strokeStyle = "rgba(255,255,255,0.30)";
      p.lineWidth = 0.9;
      [-0.42, 0, 0.42].forEach((k) => {
        p.beginPath();
        p.moveTo(0, 17);
        p.quadraticCurveTo(9 * k, 1, 12 * k, -17);
        p.stroke();
      });
      p.restore();

      shape();
      p.strokeStyle = "rgba(255, 255, 255, 0.38)";
      p.lineWidth = 0.85;
      p.stroke();
      petalSprites.push(sprite);
    });
  }

  function seedPetals() {
    petals.length = 0;
    buildPetalSprites();
    const count = Math.min(84, Math.max(34, Math.floor(width / 19)));
    for (let i = 0; i < count; i++) {
      const depth = 0.5 + Math.random() * 0.75;
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: -0.22 + Math.random() * 0.6,
        vy: 0.28 + Math.random() * 0.5,
        size: (6.6 + Math.random() * 7.4) * depth,
        depth,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.028,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: 0.016 + Math.random() * 0.022,
        alpha: 0.42 + depth * 0.5,
        sprite: Math.floor(Math.random() * petalSprites.length),
      });
    }
  }

  function seedGarden() {
    gardenFlowers.length = 0;
    // Lucky 7 primary emerald-moonlight blossoms swaying along the bottom garden border (+ extra on wide screens)
    const count = width > 1100 ? 11 : 7;
    for (let i = 0; i < count; i++) {
      const edge = (i / count) * width * 0.2;
      const x = i % 2 === 0 ? 16 + edge : width - 16 - edge;
      gardenFlowers.push(createGardenFlower(x, 0.55 + Math.random() * 0.45));
    }
  }

  function createGardenFlower(x, initialBloom = 0) {
    const palette = FLOWER_PALETTES[Math.floor(Math.random() * FLOWER_PALETTES.length)];
    return {
      x,
      stemHeight: 58 + Math.random() * 68,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.0014 + Math.random() * 0.001,
      swayAmp: 6 + Math.random() * 8,
      species: window.FaeFlowers100.getNextSpecies(),
      petalLen: 13 + Math.random() * 9,
      bloom: initialBloom,
      targetBloom: 1,
      rotOffset: Math.random() * Math.PI * 2,
      palette,
    };
  }

  function seedFireflies() {
    fireflies.length = 0;
    const count = 21; // 3 x 7 fireflies
    for (let i = 0; i < count; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: height * (0.58 + Math.random() * 0.4),
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.003 + Math.random() * 0.003,
        size: 1.6 + Math.random() * 1.8,
        gold: i % 3 === 0,
      });
    }
  }

  function spawnFloatingBloom(x, y, species = window.FaeFlowers100.getNextSpecies(), notify = true) {
    if (floatingBlooms.length >= 140) floatingBlooms.shift();
    floatingBlooms.push({
      x: typeof x === "number" ? x : width * (0.14 + Math.random() * 0.72),
      y: typeof y === "number" ? y : height * (0.28 + Math.random() * 0.52),
      species,
      maxRadius: 26 + Math.random() * 16,
      progress: paused ? 1 : 0,
      rot: (Math.random() - .5) * .7,
      rotSpeed: (Math.random() - 0.5) * 0.006,
      vy: -0.22 - Math.random() * 0.25,
      life: 1,
    });
    if (typeof soundCallbacks.onBloom === "function") soundCallbacks.onBloom();
    if (notify) window.dispatchEvent(new CustomEvent("fae-flower-bloom", { detail: species }));
    if (paused) frame(performance.now());
    return species;
  }

  function drawBotanical(species, x, y, radius, rotation, alpha) {
    if (!flowerSprites.has(species.id)) {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 192;
      window.FaeFlowers100.drawFlower(sprite.getContext("2d"), species, 96, 96, 60);
      flowerSprites.set(species.id, sprite);
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    const extent = radius * 1.6;
    ctx.drawImage(flowerSprites.get(species.id), -extent, -extent, extent * 2, extent * 2);
    ctx.restore();
  }

  function launch100FlowerCascade(onStep) {
    window.FaeFlowers100.CATALOG.forEach((species, index) => {
      setTimeout(() => {
        const x = width * (.08 + (index % 10) * .093);
        const y = height * (.16 + Math.floor(index / 10) * .075);
        spawnFloatingBloom(x, y, species, false);
        if (!paused && index % 20 === 0) launchRocket(x, height * .25, "flower7");
        if (onStep) onStep(species, index + 1);
      }, index * 70);
    });
  }

  function bloomGardenShower(count = 7) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const rx = width * (0.1 + Math.random() * 0.8);
        const ry = height * (0.25 + Math.random() * 0.58);
        spawnFloatingBloom(rx, ry);
        if (gardenFlowers.length < 18) {
          gardenFlowers.push(createGardenFlower(rx, 0.02));
        } else {
          const pick = gardenFlowers[Math.floor(Math.random() * gardenFlowers.length)];
          pick.bloom = 0.05;
        }
      }, i * 150);
    }
  }

  function showerPetals(count = 30) {
    buildPetalSprites();
    for (let i = 0; i < count; i++) {
      const depth = 0.7 + Math.random() * 0.6;
      petals.push({
        x: Math.random() * width,
        y: -20 - Math.random() * height * 0.5,
        vx: -0.5 + Math.random() * 1.1,
        vy: 0.7 + Math.random() * 0.85,
        size: (6.4 + Math.random() * 7.2) * depth,
        depth,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.05,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: 0.03 + Math.random() * 0.03,
        alpha: Math.min(0.86, 0.5 + depth * 0.34),
        sprite: Math.floor(Math.random() * petalSprites.length),
        transient: true,
      });
    }
    if (paused) frame(performance.now());
  }

  function spawnShootingStar() {
    const startX = Math.random() * width * 0.75 + width * 0.1;
    const startY = Math.random() * height * 0.34;
    const angle = Math.PI * (0.14 + Math.random() * 0.16);
    const speed = 11 + Math.random() * 7;
    shootingStars.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 75 + Math.random() * 65,
      life: 1,
      decay: 0.018 + Math.random() * 0.012,
    });
  }

  function launchRocket(targetX, targetY, style) {
    const x =
      typeof targetX === "number"
        ? targetX + (Math.random() - 0.5) * 30
        : width * (0.16 + Math.random() * 0.68);
    const ty =
      typeof targetY === "number"
        ? targetY
        : height * (0.14 + Math.random() * 0.34);
    const startX = x + (Math.random() - 0.5) * 70;
    const startY = height + 10;
    const dx = x - startX;
    const dy = ty - startY;
    const steps = 38 + Math.random() * 14;
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    const styles = ["bloom", "flower7", "chrysanthemum", "willow", "ring", "heart"];
    rockets.push({
      x: startX,
      y: startY,
      vx: dx / steps,
      vy: dy / steps,
      targetY: ty,
      trail: [],
      palette,
      style: style || styles[Math.floor(Math.random() * styles.length)],
    });
  }

  function createBurst(x, y, palette, style) {
    const colors = palette || PALETTES[Math.floor(Math.random() * PALETTES.length)];
    const burstStyle = style || "flower7";

    if (typeof soundCallbacks.onBurst === "function") {
      soundCallbacks.onBurst();
    }

    if (burstStyle === "flower7") {
      // 7-petal emerald flower burst!
      const count = 70;
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2;
        const petalWave = 1.65 + 1.95 * Math.pow(Math.abs(Math.cos(3.5 * theta)), 0.75);
        particles.push({
          x,
          y,
          vx: Math.cos(theta) * petalWave,
          vy: Math.sin(theta) * petalWave,
          color: colors[i % colors.length],
          size: 2.1 + Math.random() * 1.1,
          life: 1,
          decay: 0.011 + Math.random() * 0.005,
          gravity: 0.026,
          drag: 0.968,
          sparkle: true,
        });
      }
      // Golden flower stamen center
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const s = 0.6 + Math.random() * 0.7;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          color: "#fef08a",
          size: 1.9,
          life: 0.9,
          decay: 0.018,
          gravity: 0.012,
          drag: 0.95,
          sparkle: true,
        });
      }
      return;
    }

    if (burstStyle === "heart") {
      const count = 48;
      for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const scale = 0.19 + Math.random() * 0.04;
        particles.push({
          x,
          y,
          vx: hx * scale,
          vy: hy * scale,
          color: colors[i % colors.length],
          size: 2.1 + Math.random() * 1.1,
          life: 1,
          decay: 0.011 + Math.random() * 0.005,
          gravity: 0.025,
          drag: 0.968,
          sparkle: true,
        });
      }
      return;
    }

    const count = burstStyle === "willow" ? 66 : burstStyle === "ring" ? 44 : 58;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
      let speed = 1.6 + Math.random() * 3.8;
      if (burstStyle === "ring") speed = 3.2 + (Math.random() - 0.5) * 0.35;
      if (burstStyle === "willow") speed = 1.4 + Math.random() * 2.9;

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: burstStyle === "willow" ? 1.9 : 1.8 + Math.random() * 1.4,
        life: 1,
        decay: burstStyle === "willow" ? 0.0085 + Math.random() * 0.004 : 0.013 + Math.random() * 0.007,
        gravity: burstStyle === "willow" ? 0.055 : 0.036,
        drag: burstStyle === "willow" ? 0.978 : 0.964,
        sparkle: Math.random() > 0.35,
      });
    }
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function smoothstep(lo, hi, v) {
    const t = clamp((v - lo) / (hi - lo), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeOutCubic(g) {
    return 1 - Math.pow(1 - g, 3);
  }

  function hexRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  // The iq cosine palette the lily-bloom sparkle shader uses, blended only part-way into
  // the palette colour so the shimmer stays emerald-and-gold instead of going rainbow.
  function pastelTint(base, seed, mix) {
    const s = (seed * 7) % 1;
    return base.map((c, i) =>
      Math.round(c + (255 * (0.62 + 0.38 * Math.cos(6.2831 * (s + i / 3))) - c) * mix)
    );
  }

  function petalOutline(len, wid) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.34, -wid, len, 0);
    ctx.quadraticCurveTo(len * 0.34, wid, 0, 0);
    ctx.closePath();
  }

  // The signature firework: instead of exploding, it grows. A growth front unfurls seven
  // petals one after another (wire first, then skin filling out from the throat), stamen
  // rays shoot with sparkling tips, glitter throws off as the bloom finishes, and finally
  // the petals let go and drift down through the garden.
  function spawnBloomFirework(x, y, palette) {
    if (paused) return;
    if (bloomFireworks.length >= 4) bloomFireworks.shift();
    const rays = [];
    for (let i = 0; i < 28; i++) {
      rays.push({ a: Math.random() * Math.PI * 2, reach: 0.4 + Math.random() * 0.6, seed: Math.random() });
    }
    const petals = [];
    for (let i = 0; i < 7; i++) {
      petals.push({ a: (i / 7) * Math.PI * 2 + (Math.random() - 0.5) * 0.1, seed: Math.random() });
    }
    bloomFireworks.push({
      x,
      y,
      age: 0,
      rot: Math.random() * Math.PI * 2,
      reach: 72 + Math.random() * 44,
      colors: palette || PALETTES[Math.floor(Math.random() * PALETTES.length)],
      rays,
      petals,
      glittered: false,
      released: false,
    });
    if (typeof soundCallbacks.onBurst === "function") soundCallbacks.onBurst();
  }

  function throwGlitter(f) {
    for (let i = 0; i < 62; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 0.5 + Math.random() * 2.4;
      particles.push({
        x: f.x + Math.cos(a) * f.reach * 0.55,
        y: f.y + Math.sin(a) * f.reach * 0.55,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.3,
        color: i % 5 === 0 ? "#fff7d6" : f.colors[i % f.colors.length],
        size: 1.2 + Math.random() * 1.5,
        life: 1,
        decay: 0.012 + Math.random() * 0.008,
        gravity: 0.015,
        drag: 0.945,
        sparkle: true,
      });
    }
  }

  function releasePetals(f) {
    buildPetalSprites();
    for (let i = 0; i < 6; i++) {
      const depth = 0.8 + Math.random() * 0.5;
      petals.push({
        x: f.x + (Math.random() - 0.5) * f.reach,
        y: f.y + (Math.random() - 0.5) * f.reach * 0.6,
        vx: (Math.random() - 0.5) * 0.9,
        vy: 0.34 + Math.random() * 0.5,
        size: (6.2 + Math.random() * 6) * depth,
        depth,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.05,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: 0.03 + Math.random() * 0.03,
        alpha: Math.min(0.86, 0.5 + depth * 0.34),
        sprite: Math.floor(Math.random() * petalSprites.length),
        transient: true,
      });
    }
    if (typeof soundCallbacks.onBloom === "function") soundCallbacks.onBloom();
  }

  function updateAndDrawBloomFireworks(dt) {
    if (!bloomFireworks.length) return;
    const secs = dt / 1000;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    for (let i = bloomFireworks.length - 1; i >= 0; i--) {
      const f = bloomFireworks[i];
      f.age += secs;
      const fade = 1 - smoothstep(2.05, 2.95, f.age);
      if (fade <= 0.01) {
        bloomFireworks.splice(i, 1);
        continue;
      }
      if (!f.glittered && f.age > 1.05) {
        f.glittered = true;
        throwGlitter(f);
      }
      if (!f.released && f.age > 2.05) {
        f.released = true;
        releasePetals(f);
      }

      const grow = easeOutCubic(clamp(f.age / 1.55, 0, 1));
      const reach = f.reach * (0.5 + grow);
      const halo = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, reach);
      halo.addColorStop(0, `rgba(236, 253, 245, ${0.2 * grow * fade})`);
      halo.addColorStop(0.55, `rgba(110, 231, 183, ${0.1 * grow * fade})`);
      halo.addColorStop(1, "rgba(110, 231, 183, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(f.x, f.y, reach, 0, Math.PI * 2);
      ctx.fill();

      for (const p of f.petals) {
        const g = easeOutCubic(clamp(f.age * 1.3 - p.seed * 0.3, 0, 1));
        if (g <= 0.002) continue;
        const len = f.reach;
        const wid = f.reach * 0.3;
        const fill = smoothstep(0.25, 0.95, g);
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot + p.a);
        petalOutline(len, wid);
        ctx.strokeStyle = `rgba(214, 250, 232, ${(1 - fill) * 0.55 * g * fade})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.scale(g, g);
        const skin = ctx.createLinearGradient(0, 0, len, 0);
        const inner = hexRgb(f.colors[0]);
        const outer = hexRgb(f.colors[f.colors.length - 1]);
        skin.addColorStop(0, `rgba(${inner[0]}, ${inner[1]}, ${inner[2]}, ${0.8 * fill * fade})`);
        skin.addColorStop(1, `rgba(${outer[0]}, ${outer[1]}, ${outer[2]}, ${0.08 * fill * fade})`);
        ctx.fillStyle = skin;
        petalOutline(len, wid);
        ctx.fill();
        ctx.restore();
      }

      const rayAge = Math.max(0, f.age - 0.28);
      const rayFade = fade * (1 - smoothstep(1.85, 2.5, f.age));
      for (const r of f.rays) {
        const g = easeOutCubic(clamp(rayAge * 1.6 - r.seed * 0.35, 0, 1));
        if (g <= 0.002) continue;
        const dist = f.reach * 0.95 * r.reach * g;
        const ca = Math.cos(f.rot + r.a);
        const sa = Math.sin(f.rot + r.a);
        const tw = 0.5 + 0.5 * Math.sin(f.age * 7 + r.seed * 50);
        ctx.strokeStyle = `rgba(190, 242, 214, ${0.22 * g * rayFade})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(f.x, f.y);
        ctx.lineTo(f.x + ca * dist, f.y + sa * dist);
        ctx.stroke();

        for (let k = 1; k <= 4; k++) {
          const along = (k / 4) * dist;
          const wob = Math.sin(r.seed * 30 + f.age * 2.2) * along * 0.02;
          const px = f.x + ca * along - sa * wob;
          const py = f.y + sa * along + ca * wob;
          const tint = pastelTint(hexRgb(f.colors[k % f.colors.length]), r.seed, 0.18 + 0.4 * (k / 4));
          const alpha = (0.3 + 0.7 * (k / 4)) * (0.55 + 0.45 * tw) * rayFade;
          ctx.fillStyle = `rgba(${tint[0]}, ${tint[1]}, ${tint[2]}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, (k === 4 ? 2.2 : 1.1) * (0.6 + 0.5 * (k / 4)), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const heart = 0.5 + 0.5 * Math.sin(f.age * 5.5);
      ctx.fillStyle = `rgba(254, 240, 138, ${(0.5 + 0.4 * heart) * grow * fade})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 2.6 + heart * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function launchSkyShow(count = 3) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        if (paused || document.hidden) return;
        launchRocket(width * (0.18 + Math.random() * 0.64), height * (0.13 + Math.random() * 0.3), "bloom");
      }, i * 470);
    }
  }

  function newLantern(text, y) {
    return {
      x: width * (0.18 + Math.random() * 0.64),
      y,
      vy: -(0.55 + Math.random() * 0.4),
      swayAmp: 0.35 + Math.random() * 0.45,
      swaySpeed: 0.014 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      scale: 0.85 + Math.random() * 0.35,
      text,
      alpha: 0,
    };
  }

  function seedWishLanterns() {
    lanterns.length = 0;
    for (let i = 0; i < WISHES.length; i++) {
      lanterns.push(newLantern(WISHES[i], height * (0.88 - i * 0.15)));
    }
  }

  function triggerFinale(bursts = 14) {
    finaleQueue += bursts;
    twinPulse = 1.6;
    bloomGardenShower(7);
  }

  function drawStars(time) {
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.55 + 0.45 * Math.sin(time * s.twinkleSpeed * 0.06 + s.phase);
      if (s.glow > 0.01) s.glow *= 0.94;
      else s.glow = 0;
      ctx.globalAlpha = Math.min(1, s.alpha * twinkle + s.glow);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (1 + s.glow * 1.5), 0, Math.PI * 2);
      ctx.fill();
      if (s.glow > 0.04) {
        const reach = 14 + s.glow * 24;
        const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, reach);
        halo.addColorStop(0, `rgba(236, 253, 245, ${0.4 * s.glow})`);
        halo.addColorStop(1, "rgba(110, 231, 183, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(s.x, s.y, reach, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawGeminiStars(time) {
    const pulseBoost = Math.max(0, twinPulse);
    twinPulse *= 0.96;
    if (heroFade <= 0.02) return;

    ctx.save();
    ctx.globalAlpha = heroFade;

    geminiStars.forEach((g) => {
      const breath = 0.72 + 0.28 * Math.sin(time * 0.002 + g.phase) + pulseBoost * 0.22;
      const reach = 15 + pulseBoost * 9;
      ctx.save();
      ctx.strokeStyle = `rgba(110, 231, 183, ${0.22 * breath})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      ctx.lineTo(g.twinX, g.twinY);
      ctx.stroke();

      [
        [g.x, g.y, 2.8],
        [g.twinX, g.twinY, 2.1],
      ].forEach(([px, py, r]) => {
        const halo = ctx.createRadialGradient(px, py, 0, px, py, reach);
        halo.addColorStop(0, `rgba(159, 247, 207, ${Math.min(1, 0.6 * breath + pulseBoost * 0.2)})`);
        halo.addColorStop(0.5, `rgba(245, 220, 147, ${0.16 * breath})`);
        halo.addColorStop(1, "rgba(159, 247, 207, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, reach, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fef9c3";
        ctx.beginPath();
        ctx.arc(px, py, r + pulseBoost * 0.8, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.font = '500 10px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = `rgba(167, 243, 208, ${0.55 * breath})`;
      ctx.textAlign = "center";
      ctx.fillText(g.label, (g.x + g.twinX) * 0.5, g.twinY + 18);
      ctx.restore();
    });
    ctx.restore();
  }

  // One 60 Hz frame is the unit every subsystem scales its motion by, so the sky
  // moves at the same speed and with the same easing on a 60 Hz or a 144 Hz panel.
  function stepScale(dt) {
    return Math.min(2.4, Math.max(0.3, (dt || 16.7) / 16.7));
  }

  function updateAndDrawGarden(time, dt) {
    const step = stepScale(dt);
    for (let i = 0; i < gardenFlowers.length; i++) {
      const f = gardenFlowers[i];
      if (f.bloom < f.targetBloom) {
        f.bloom = Math.min(f.targetBloom, f.bloom + 0.0085 * step);
      }
      const sway = Math.sin(time * f.swaySpeed + f.swayPhase) * f.swayAmp;
      const baseX = f.x;
      const baseY = height + 4;
      const tipX = baseX + sway;
      const tipY = height - f.stemHeight * Math.min(1, f.bloom * 1.15);

      // Swaying emerald stem
      ctx.save();
      ctx.strokeStyle = f.palette.stem;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.quadraticCurveTo(baseX + sway * 0.45, height - f.stemHeight * 0.5, tipX, tipY);
      ctx.stroke();

      // Delicate twin leaves on stem
      const midX = baseX + sway * 0.42;
      const midY = height - f.stemHeight * 0.45 * Math.min(1, f.bloom * 1.15);
      ctx.fillStyle = "#1d8a5e";
      ctx.beginPath();
      ctx.ellipse(midX - 7, midY, 8 * f.bloom, 3.5 * f.bloom, -0.5, 0, Math.PI * 2);
      ctx.ellipse(midX + 7, midY + 4, 8 * f.bloom, 3.5 * f.bloom, 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const radius = f.petalLen * (0.3 + 0.7 * f.bloom);
      drawBotanical(f.species, tipX, tipY, radius, f.rotOffset + sway * .015, .82 * Math.min(1, f.bloom * 1.2));
    }

    // Floating ephemeral flower blooms spawned on clicks / celebrations
    for (let i = floatingBlooms.length - 1; i >= 0; i--) {
      const b = floatingBlooms[i];
      b.progress = Math.min(1, b.progress + 0.026 * step);
      b.y += b.vy * step;
      b.rot += b.rotSpeed * step;
      if (b.progress >= 1) {
        b.life -= 0.008 * step;
      }
      if (b.life <= 0) {
        floatingBlooms.splice(i, 1);
        continue;
      }
      const easeOut = 1 - Math.pow(1 - b.progress, 3);
      drawBotanical(b.species, b.x, b.y, b.maxRadius * easeOut, b.rot, b.life * .9);
    }
  }

  function updateAndDrawPetals(dt) {
    if (!petalSprites.length) return;
    const step = Math.min(2.6, Math.max(0.35, (dt || 16.7) / 16.7));
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.flutterPhase += p.flutterSpeed * step;
      p.x += (p.vx + Math.sin(p.flutterPhase * 0.7) * 0.55) * step * p.depth;
      p.y += p.vy * step * (0.6 + p.depth * 0.7);
      p.rot += p.rotSpeed * step;

      if (p.y > height + 20) {
        if (p.transient) {
          petals.splice(i, 1);
          i -= 1;
          continue;
        }
        p.y = -18;
        p.x = Math.random() * width;
      }
      if (p.x > width + 22) p.x = -18;
      if (p.x < -22) p.x = width + 18;

      const sprite = petalSprites[p.sprite];
      const w = p.size * 2.6;
      const h = p.size * 3.1;
      const flip = Math.cos(p.flutterPhase);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot + flip * 0.12);
      ctx.scale(0.4 + 0.6 * Math.abs(flip), 1 - 0.1 * Math.abs(flip));
      ctx.globalAlpha = p.alpha * (0.72 + 0.28 * Math.abs(flip));
      ctx.drawImage(sprite, -w / 2, -h / 2, w, h);
      ctx.restore();
    }
    ctx.restore();
  }

  function updateAndDrawFireflies(time, dt) {
    const step = stepScale(dt);
    for (let i = 0; i < fireflies.length; i++) {
      const ff = fireflies[i];
      ff.x += (ff.vx + Math.sin(time * 0.001 + ff.phase) * 0.25) * step;
      ff.y += (ff.vy + Math.cos(time * 0.0012 + ff.phase) * 0.2) * step;

      if (ff.x < -10) ff.x = width + 10;
      if (ff.x > width + 10) ff.x = -10;
      if (ff.y < height * 0.52) ff.vy = Math.abs(ff.vy);
      if (ff.y > height - 10) ff.vy = -Math.abs(ff.vy);

      const glow = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(time * ff.speed + ff.phase), 2);
      const grad = ctx.createRadialGradient(ff.x, ff.y, 0, ff.x, ff.y, ff.size * 5);
      if (ff.gold) {
        grad.addColorStop(0, `rgba(254, 240, 138, ${glow})`);
        grad.addColorStop(1, "rgba(254, 240, 138, 0)");
      } else {
        grad.addColorStop(0, `rgba(110, 231, 183, ${glow})`);
        grad.addColorStop(1, "rgba(110, 231, 183, 0)");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ff.x, ff.y, ff.size * 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function updateAndDrawShootingStars(dt) {
    const step = stepScale(dt);
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const s = shootingStars[i];
      s.x += s.vx * step;
      s.y += s.vy * step;
      s.life -= s.decay * step;

      if (s.life <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }

      const norm = Math.hypot(s.vx, s.vy) || 1;
      const tailX = s.x - (s.vx / norm) * s.len;
      const tailY = s.y - (s.vy / norm) * s.len;
      const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
      grad.addColorStop(0, `rgba(209, 250, 229, ${s.life})`);
      grad.addColorStop(1, "rgba(209, 250, 229, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
    }
  }

  function updateAndDrawRockets(dt) {
    const step = stepScale(dt);
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      const last = r.trail[r.trail.length - 1];
      if (!last || Math.hypot(r.x - last.x, r.y - last.y) > 3) {
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();
      }

      r.x += r.vx * step;
      r.y += r.vy * step;

      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        const ratio = t / r.trail.length;
        ctx.fillStyle = `rgba(167, 243, 208, ${ratio * 0.65})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.5 * ratio + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (r.y <= r.targetY) {
        if (r.style === "bloom") spawnBloomFirework(r.x, r.y, r.palette);
        else createBurst(r.x, r.y, r.palette, r.style);
        rockets.splice(i, 1);
      }
    }
  }

  function updateAndDrawParticles(dt) {
    const step = stepScale(dt);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      const drag = Math.pow(p.drag, step);
      p.vx *= drag;
      p.vy = p.vy * drag + p.gravity * step;
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.life -= p.decay * step;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      const flicker = p.sparkle ? 0.6 + Math.random() * 0.4 : 1;
      ctx.globalAlpha = Math.max(0, p.life * flicker);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.45 + p.life * 0.65), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function updateAndDrawLanterns(dt) {
    const step = stepScale(dt);
    for (let i = lanterns.length - 1; i >= 0; i--) {
      const l = lanterns[i];
      l.phase += l.swaySpeed * step;
      l.x += Math.sin(l.phase) * l.swayAmp * step;
      l.y += l.vy * step;
      l.alpha = Math.min(1, l.alpha + 0.015 * step);

      if (l.y < -90) {
        // Delivered to the stars — the same wish begins the climb again.
        lanterns[i] = newLantern(l.text, height + 30 + Math.random() * 150);
        continue;
      }

      const fadeOut = l.y < 110 ? Math.max(0, l.y / 110) : 1;
      const a = l.alpha * fadeOut;

      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.scale(l.scale, l.scale);
      ctx.globalAlpha = a;

      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 38);
      glow.addColorStop(0, "rgba(245, 220, 147, 0.56)");
      glow.addColorStop(0.55, "rgba(74, 222, 157, 0.18)");
      glow.addColorStop(1, "rgba(74, 222, 157, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fill();

      const bodyGrad = ctx.createLinearGradient(0, -16, 0, 14);
      bodyGrad.addColorStop(0, "#43b888");
      bodyGrad.addColorStop(0.55, "#c9e8a8");
      bodyGrad.addColorStop(1, "#fff8d6");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(-9, -15);
      ctx.quadraticCurveTo(-13, -2, -7, 13);
      ctx.lineTo(7, 13);
      ctx.quadraticCurveTo(13, -2, 9, -15);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#fffdf5";
      ctx.beginPath();
      ctx.arc(0, 9, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '500 11px "Plus Jakarta Sans", "Segoe UI", sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(236, 253, 245, 0.92)";
      ctx.fillText(l.text, 0, 29);

      ctx.restore();
    }

    for (let i = lanterns.length; i < WISHES.length; i++) {
      lanterns.push(newLantern(WISHES[i], height + 30 + Math.random() * 150));
    }
  }

  function frame(now) {
    if (now - lastPaint < MIN_FRAME_MS) {
      if (!paused && !document.hidden) animationFrame = requestAnimationFrame(frame);
      return;
    }
    lastPaint = now;
    const dt = Math.min(36, now - lastTime);
    lastTime = now;

    const curW = window.innerWidth || canvas.clientWidth;
    const curH = window.innerHeight || canvas.clientHeight;
    if (curW > 0 && curH > 0 && (curW !== width || curH !== height || canvas.width === 0)) {
      resize();
      ctx.clearRect(0, 0, width, height);
    }
    if (canvas.width === 0 || canvas.height === 0) {
      if (!paused && !document.hidden) animationFrame = requestAnimationFrame(frame);
      return;
    }

    ctx.clearRect(0, 0, width, height);
    drawStars(now);
    drawGeminiStars(now);
    updateAndDrawShootingStars(dt);
    updateAndDrawRockets(dt);
    updateAndDrawBloomFireworks(dt);
    updateAndDrawParticles(dt);
    updateAndDrawPetals(dt);
    updateAndDrawLanterns(dt);
    updateAndDrawGarden(now, dt);
    updateAndDrawFireflies(now, dt);

    shootingStarTimer -= stepScale(dt);
    if (shootingStarTimer <= 0) {
      spawnShootingStar();
      shootingStarTimer = 175 + Math.random() * 230;
    }

    // The sky performs on its own: every so often a three-rocket bloom show crosses it,
    // so the fireworks never needed a button.
    skyShowTimer -= dt;
    if (skyShowTimer <= 0) {
      launchSkyShow(3);
      skyShowTimer = 36000 + Math.random() * 26000;
    }

    if (finaleQueue > 0) {
      finaleTick += dt;
      if (finaleTick > 210) {
        finaleTick = 0;
        finaleQueue -= 1;
        launchRocket(
          width * (0.14 + Math.random() * 0.72),
          height * (0.12 + Math.random() * 0.35),
          finaleQueue % 3 === 1 ? "heart" : "bloom"
        );
      }
    }

    if (!paused && !document.hidden) animationFrame = requestAnimationFrame(frame);
  }

  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, input, select, textarea, dialog, .interactive-panel, .top-bar")) return;
    const x = e.clientX;
    const y = e.clientY;
    let hitStar = false;

    for (const g of geminiStars) {
      if (Math.hypot(g.x - x, g.y - y) < 44 || Math.hypot(g.twinX - x, g.twinY - y) < 44) {
        hitStar = true;
        break;
      }
    }
    if (!hitStar) {
      for (const s of stars) {
        if (Math.hypot(s.x - x, s.y - y) < 24) {
          s.glow = 1;
          hitStar = true;
          break;
        }
      }
    }

    if (hitStar) {
      twinPulse = 1.25;
      spawnBloomFirework(x, y, ["#ecfdf5", "#6ee7b7", "#f5dc93"]);
      spawnFloatingBloom(x, y);
      if (typeof soundCallbacks.onStarChime === "function") {
        soundCallbacks.onStarChime();
      }
    } else if (y > height * 0.68) {
      // Clicking in the lower emerald garden blooms a flower right where Fae taps!
      spawnFloatingBloom(x, y);
      if (gardenFlowers.length < 20) {
        gardenFlowers.push(createGardenFlower(x, 0.05));
      }
    } else {
      launchRocket(x, y, "bloom");
      spawnFloatingBloom(x, y);
    }
  });

  function updateHeroFade() {
    const span = Math.max(240, innerHeight * 0.8);
    heroFade = Math.min(1, Math.max(0, 1 - scrollY / span));
  }

  window.addEventListener("resize", resize);
  window.addEventListener("scroll", updateHeroFade, { passive: true });
  window.addEventListener("resize", updateHeroFade);
  updateHeroFade();

  if (resize()) {
    seedWishLanterns();
    ctx.clearRect(0, 0, width, height);
    const now = performance.now();
    drawStars(now);
    drawGeminiStars(now);
    updateAndDrawGarden(now);
  }

  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(animationFrame);
    if (!document.hidden) {
      lastTime = performance.now();
      frame(lastTime);
    }
  });
  if (!paused) animationFrame = requestAnimationFrame(frame);

  window.FaeSky = {
    launch100FlowerCascade,
    launchRocket,
    createBurst,
    spawnBloomFirework,
    launchSkyShow,
    triggerFinale,
    spawnFloatingBloom,
    bloomGardenShower,
    showerPetals,
    setSoundCallbacks(cbs) {
      Object.assign(soundCallbacks, cbs);
    },
  };
})();
