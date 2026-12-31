(() => {
  const RAW_FLOWERS = [
    ["White Garden Rose", "Rosa × alba", "Roses & Peonies", "rose", "#f3f6f0", "#ffffff", "#e9cf7c", "#c8dec9", "Pure new beginnings at midnight"],
    ["Emerald Rose", "Rosa chinensis 'Viridiflora'", "Emerald & Night", "rose", "#2d936c", "#9ff7cf", "#f5dc93", "#114d36", "Rare real green rose — Fae's signature hue"],
    ["Blush Peony", "Paeonia lactiflora", "Roses & Peonies", "rose", "#f4a7b9", "#ffe7ee", "#f8d86b", "#d96f8a", "Lush good fortune and sweet romance"],
    ["Red Camellia", "Camellia japonica", "Roses & Peonies", "rose", "#c92a49", "#ff7591", "#ffd769", "#7e1227", "Deep quiet admiration that lasts all winter"],
    ["Champagne Ranunculus", "Ranunculus asiaticus", "Roses & Peonies", "rose", "#f2c68c", "#fff3db", "#6a9e52", "#cf914e", "Dazzling charm in layered silk petals"],
    ["Cape Jasmine Gardenia", "Gardenia jasminoides", "Roses & Peonies", "rose", "#eef2e6", "#ffffff", "#d8e39e", "#8fb398", "Secret grace and nocturnal sweetness"],
    ["Pink Carnation", "Dianthus caryophyllus", "Roses & Peonies", "rose", "#ec7ca1", "#ffd4e3", "#f6e59a", "#b8456c", "Unforgettable warmth and affection"],
    ["Emerald Lisianthus", "Eustoma grandiflorum", "Emerald & Night", "rose", "#58c996", "#d8fbe8", "#f4df8d", "#247953", "Charisma, appreciation, and gentle poise"],
    ["Apricot English Rose", "Rosa 'Juliet'", "Roses & Peonies", "rose", "#f39c6b", "#ffe3cb", "#f2c94c", "#c86234", "Warmth like golden hour before summer"],
    ["Coral Charm Peony", "Paeonia 'Coral Charm'", "Roses & Peonies", "rose", "#f26b6b", "#ffd2c6", "#ffde59", "#bd3a43", "Joyful transformation across the seasons"],
    ["White Camellia", "Camellia sasanqua", "Roses & Peonies", "rose", "#e5ece8", "#ffffff", "#f5ce62", "#9ec4b0", "Silent devotion under starlight"],
    ["Burgundy Velvet Rose", "Rosa 'Black Baccara'", "Roses & Peonies", "rose", "#6d1428", "#ba2d4d", "#f0c869", "#3d0815", "Timeless depth and midnight elegance"],
    ["Buttercream Rose", "Rosa 'Vendela'", "Roses & Peonies", "rose", "#f3dfb2", "#fff9eb", "#e3b64d", "#bfa26b", "Soft comfort on every quiet morning"],
    ["Lavender Rose", "Rosa 'Sterling Silver'", "Roses & Peonies", "rose", "#b799e0", "#f0e6ff", "#f7dc7e", "#7c58b0", "Enchantment at first sight"],
    ["Double Tuberose", "Agave amica", "Roses & Peonies", "rose", "#e8f0e4", "#ffffff", "#c9e28c", "#7fa886", "Moonlit fragrance that wakes at dusk"],

    ["Sacred Pink Lotus", "Nelumbo nucifera", "Lotuses & Lilies", "lotus", "#f182ab", "#ffeaf2", "#f6d155", "#c84678", "Grace rising pure above still waters"],
    ["Blue Nile Water Lily", "Nymphaea caerulea", "Lotuses & Lilies", "lotus", "#6aa8e8", "#dcf0ff", "#ffd85e", "#3668b3", "Tranquil mind and celestial reflection"],
    ["Star Magnolia", "Magnolia stellata", "Lotuses & Lilies", "lotus", "#eef3f0", "#ffffff", "#d9e07a", "#9eb8ac", "Early courage and luminous beauty"],
    ["Saucer Magnolia", "Magnolia × soulangeana", "Lotuses & Lilies", "lotus", "#d87aa2", "#fff2f7", "#e8cd68", "#9e3f6c", "Dignity and quiet nobility"],
    ["Damask Rose", "Rosa × damascena", "Roses & Peonies", "rose", "#e85d88", "#ffdce8", "#ffe074", "#9e254c", "Flower #20 for Fae's June 20th · Turning 18!"],
    ["White Water Lily", "Nymphaea alba", "Lotuses & Lilies", "lotus", "#dcebe3", "#ffffff", "#f9d65c", "#7eb598", "Peace floating softly on midnight rain"],
    ["Golden Lotus", "Nelumbo lutea", "Lotuses & Lilies", "lotus", "#f0c965", "#fff9dc", "#e59c24", "#b88725", "Radiant clarity and golden luck"],
    ["Green Smoke Water Lily", "Nymphaea 'Green Smoke'", "Emerald & Night", "lotus", "#c2d7a6", "#f2f0df", "#f9df7b", "#847593", "Living jade calm under drifting lanterns"],
    ["Stargazer Lily", "Lilium 'Stargazer'", "Lotuses & Lilies", "lily", "#d9326f", "#ffd6e6", "#d9f076", "#8c133f", "Boundless ambition reaching for the stars"],
    ["Madonna Lily", "Lilium candidum", "Lotuses & Lilies", "lily", "#e8f0ec", "#ffffff", "#f4c945", "#8fb8a3", "Serene light and true-hearted grace"],
    ["Tiger Lily", "Lilium lancifolium", "Lotuses & Lilies", "lily", "#f0722b", "#ffd79c", "#6c1f10", "#4a170b", "Bold Gemini confidence and fierce joy"],
    ["Calla Lily", "Zantedeschia aethiopica", "Lotuses & Lilies", "cupped", "#e4efe9", "#ffffff", "#f4cf4a", "#4b9e74", "Sculptural elegance and fresh chapters"],
    ["Crimson Amaryllis", "Hippeastrum striatum", "Lotuses & Lilies", "lily", "#d1273b", "#ff8c9b", "#d6ee82", "#7d0c1c", "Radiant pride and winter magic"],

    ["Peruvian Lily", "Alstroemeria aurea", "Lotuses & Lilies", "lily", "#f0859a", "#ffe6b8", "#f7cc4d", "#a62b4d", "Devoted friendship that never fades"],
    ["Red Spider Lily", "Lycoris radiata", "Lotuses & Lilies", "feather", "#e02b3a", "#ff7a84", "#ffe082", "#8a111c", "Dramatic beauty glowing against night"],
    ["Golden Daylily", "Hemerocallis lilioasphodelus", "Lotuses & Lilies", "lily", "#f5be3b", "#fff5b8", "#b9d94f", "#c97d12", "Cherishing every sunlit afternoon"],
    ["Sweet Freesia", "Freesia refracta", "Lotuses & Lilies", "star", "#f4d35e", "#fffbe0", "#f79d3e", "#c9961d", "Playful trust and effortless sweetness"],
    ["Gladiolus", "Gladiolus grandiflorus", "Lotuses & Lilies", "spire", "#ec6c7a", "#ffd9de", "#f9e07c", "#ab3144", "Strength of character and shining honor"],
    ["White Agapanthus", "Agapanthus africanus", "Clusters & Vines", "cluster", "#d9ebe6", "#ffffff", "#9edec0", "#6da895", "Starburst of quiet love"],
    ["Blue Agapanthus", "Agapanthus praecox", "Clusters & Vines", "cluster", "#6692e5", "#d8e7ff", "#a4c2f7", "#365bb0", "Clear blue summer sky in bloom"],
    ["Canna Lily", "Canna indica", "Lotuses & Lilies", "lily", "#f25738", "#ffc27a", "#ffe066", "#a82414", "Vibrant summer vitality"],
    ["Easter Lily", "Lilium longiflorum", "Lotuses & Lilies", "lily", "#eef5f0", "#ffffff", "#f0cc52", "#9ec4ae", "Hope renewing with every sunrise"],
    ["Flame Lily", "Gloriosa superba", "Emerald & Night", "feather", "#e63946", "#ffd166", "#6ee7b7", "#9b1d26", "Unmistakable spark that lights the dark"],
    ["Siberian Iris", "Iris sibirica", "Orchids & Irises", "orchid", "#5c6bc0", "#cfd8ff", "#ffdf6b", "#2f3a8f", "Wisdom, wit, and eloquent dreams"],
    ["Bells of Ireland", "Moluccella laevis", "Emerald & Night", "spire", "#62d2a2", "#d9fced", "#f6e38f", "#24825a", "Gratitude ringing softly in the breeze"],
    ["Night-Blooming Cereus", "Epiphyllum oxypetalum", "Emerald & Night", "feather", "#e7f7ef", "#ffffff", "#f7e088", "#6ec9a0", "Queen of the Night — blooms only after dark"],
    ["Moonflower", "Ipomoea alba", "Emerald & Night", "star", "#dff7ed", "#ffffff", "#c4f0a8", "#5ab890", "Opens at twilight just for starlit wishes"],

    ["Golden Sunflower", "Helianthus annuus", "Wildflowers & Daisies", "composite", "#f7b519", "#ffe570", "#4d2c12", "#c97a08", "Always turning toward bright warmth"],
    ["German Chamomile", "Matricaria chamomilla", "Wildflowers & Daisies", "composite", "#eef5f0", "#ffffff", "#f2c12e", "#87b594", "Calm in the storm and gentle rest"],
    ["Shasta Daisy", "Leucanthemum × superbum", "Wildflowers & Daisies", "composite", "#f0f7f4", "#ffffff", "#f6c93b", "#a7c9b8", "Bright innocence and joyful honesty"],
    ["Cafe au Lait Dahlia", "Dahlia pinnata", "Wildflowers & Daisies", "composite", "#f0c9b7", "#fff5ee", "#e6ad7a", "#c2866b", "Staying graceful through every bold change"],
    ["Crimson Dahlia", "Dahlia 'Arabian Night'", "Wildflowers & Daisies", "composite", "#9e1c3a", "#e64e6f", "#f6ce63", "#570a1d", "Inner strength and magnetic presence"],
    ["Green Shamrock Mum", "Chrysanthemum × morifolium", "Emerald & Night", "composite", "#6be39b", "#e3ffed", "#f7e47e", "#1c804e", "Lucky emerald joy — Fae's own colour"],
    ["Imperial Gold Chrysanthemum", "Chrysanthemum indicum", "Wildflowers & Daisies", "composite", "#f0b429", "#fff099", "#b56a12", "#c27d10", "Long happiness and sunlit laughter"],
    ["Coral Gerbera Daisy", "Gerbera jamesonii", "Wildflowers & Daisies", "composite", "#ff6b6b", "#ffc4b8", "#3d2219", "#c93838", "Cheerful heart that brightens any room"],
    ["French Marigold", "Tagetes patula", "Wildflowers & Daisies", "composite", "#f57c16", "#ffd34d", "#a63b0c", "#c94c0e", "Warm sunshine and protective glow"],
    ["Garden Cosmos", "Cosmos bipinnatus", "Wildflowers & Daisies", "composite", "#ee82b5", "#ffe0f0", "#f7cf45", "#b8437b", "Harmony and order in the night sky"],
    ["Chocolate Cosmos", "Cosmos atrosanguineus", "Wildflowers & Daisies", "composite", "#6e1b29", "#a83344", "#e3b34c", "#3a0b13", "Sweet rarity that feels like a secret"],
    ["Scarlet Zinnia", "Zinnia elegans", "Wildflowers & Daisies", "composite", "#e8455c", "#ffa6b2", "#ffd954", "#9e1b30", "Thinking of someone dear every day"],
    ["Purple New England Aster", "Symphyotrichum novae-angliae", "Wildflowers & Daisies", "composite", "#936ce0", "#e3d6ff", "#f8d348", "#5732a3", "Star-shaped wisdom and autumn sparkle"],
    ["Purple Coneflower", "Echinacea purpurea", "Wildflowers & Daisies", "composite", "#d668b3", "#f8c7e8", "#87431d", "#8c2f70", "Resilience and glowing health"],
    ["Pot Marigold Calendula", "Calendula officinalis", "Wildflowers & Daisies", "composite", "#f59d22", "#ffdf78", "#94460b", "#c7640e", "Golden comfort and sunny optimism"],
    ["Cornflower", "Centaurea cyanus", "Wildflowers & Daisies", "composite", "#447be3", "#bad5ff", "#213f82", "#2850a6", "Delicate devotion and wildflower freedom"],

    ["White Moth Orchid", "Phalaenopsis amabilis", "Orchids & Irises", "orchid", "#eef5f2", "#ffffff", "#f5d056", "#8bc4a7", "Rare refinement and effortless poise"],
    ["Emerald Cymbidium Orchid", "Cymbidium ensifolium", "Emerald & Night", "orchid", "#63d49b", "#e3ffef", "#f4c85b", "#1e7a4e", "Noble emerald harmony and calm virtue"],
    ["Blue Vanda Orchid", "Vanda coerulea", "Orchids & Irises", "orchid", "#6f86e8", "#dce4ff", "#ffe07d", "#3a4ca8", "One-of-a-kind wonder"],
    ["Cattleya Orchid", "Cattleya labiata", "Orchids & Irises", "orchid", "#d96bc9", "#fce0f8", "#ffd447", "#8c247e", "Unforgettable charm and celebration"],
    ["Lady's Slipper Orchid", "Cypripedium reginae", "Orchids & Irises", "orchid", "#e884a4", "#fff0f5", "#f5d76e", "#9e3b5c", "Capricious beauty and fairytale magic"],
    ["Bearded Iris", "Iris germanica", "Orchids & Irises", "orchid", "#7764db", "#dfd8ff", "#f9cf47", "#43309e", "Rainbow messenger of good news"],
    ["Japanese Water Iris", "Iris ensata", "Orchids & Irises", "orchid", "#5679d9", "#d6e2ff", "#ffe26a", "#2b4696", "Graceful poise beside quiet rain"],
    ["Sweet Violet", "Viola odorata", "Orchids & Irises", "orchid", "#784ec7", "#d9c7ff", "#f7d459", "#46228a", "Modest sweetness and faithful affection"],
    ["Velvet Pansy", "Viola × wittrockiana", "Orchids & Irises", "orchid", "#583d9e", "#f7d66b", "#2a164f", "#c95fa8", "Gentle thoughts sent across every mile"],
    ["Sweet Pea", "Lathyrus odoratus", "Orchids & Irises", "orchid", "#f29ab8", "#ffe8f0", "#f7e596", "#c4567d", "Blissful pleasure and sweet memories"],
    ["Bird of Paradise", "Strelitzia reginae", "Orchids & Irises", "feather", "#f77f1e", "#ffd15c", "#3a6be8", "#bd3e0a", "Joyful freedom taking wing in 2027"],
    ["Black-Eyed Susan", "Rudbeckia hirta", "Wildflowers & Daisies", "composite", "#f4b91a", "#ffea70", "#2f1b0d", "#c77b0a", "Encouragement and bright summer spirit"],

    ["Emerald Viridiflora Tulip", "Tulipa 'Spring Green'", "Emerald & Night", "cupped", "#62d69f", "#f3fff7", "#f6df7e", "#1e7c50", "Ivory feathered with living emerald green"],
    ["Crimson Tulip", "Tulipa gesneriana", "Tulips & Poppies", "cupped", "#d92b48", "#ff8fa3", "#2b1620", "#8c1027", "Wholehearted warmth and clear joy"],
    ["Golden Sun Tulip", "Tulipa 'Golden Apeldoorn'", "Tulips & Poppies", "cupped", "#f4be2a", "#fff39c", "#d47311", "#b8780b", "Sunshine tucked right inside your smile"],
    ["Flanders Red Poppy", "Papaver rhoeas", "Tulips & Poppies", "cupped", "#e03131", "#ff8787", "#1e1a1d", "#941414", "Vivid imagination and restful dreams"],
    ["Himalayan Blue Poppy", "Meconopsis betonicifolia", "Tulips & Poppies", "cupped", "#54a0e8", "#cfe8ff", "#f6d458", "#2764a6", "Rare fairytale magic found once in a lifetime"],
    ["Iceland Poppy", "Papaver nudicaule", "Tulips & Poppies", "cupped", "#f79d5c", "#ffe6c4", "#f4d35e", "#c95b1e", "Delicate paper-silk light in the breeze"],
    ["California Poppy", "Eschscholzia californica", "Tulips & Poppies", "cupped", "#f78819", "#ffdb70", "#d94e0a", "#bd4d08", "Golden afternoon freedom"],
    ["White Windflower Anemone", "Anemone coronaria", "Tulips & Poppies", "cupped", "#eaf2ee", "#ffffff", "#1d2436", "#8db5a4", "Anticipation of wonderful things ahead"],
    ["Emerald Hellebore", "Helleborus viridis", "Emerald & Night", "cupped", "#58c48c", "#d9fbe7", "#f5e38c", "#1d6e47", "Midwinter emerald bloom that thrives in frost"],
    ["Spring Crocus", "Crocus vernus", "Tulips & Poppies", "cupped", "#9470e8", "#e8ddff", "#f79a1e", "#5b37b0", "Youthful gladness returning fresh each year"],
    ["Winter Snowdrop", "Galanthus nivalis", "Tulips & Poppies", "cupped", "#e6f2ed", "#ffffff", "#58c48c", "#2d8a61", "First emerald-tipped promise of hope"],
    ["Meadow Buttercup", "Ranunculus acris", "Tulips & Poppies", "cupped", "#f5cb22", "#fff799", "#8eb83b", "#c9950c", "Playful radiance and effortless charm"],
    ["White Narcissus Daffodil", "Narcissus poeticus", "Tulips & Poppies", "star", "#eef5f0", "#ffffff", "#f5b82e", "#e04a32", "Fresh renewal and bright beginnings"],
    ["Pink Hibiscus", "Hibiscus rosa-sinensis", "Star & Vine Blooms", "star", "#f05486", "#ffc2d8", "#ffe169", "#a81d4e", "Delicate beauty and warm sunshine"],

    ["Frangipani Plumeria", "Plumeria rubra", "Star & Vine Blooms", "star", "#f7f3e3", "#ffffff", "#f5b932", "#f28e72", "Grace, shelter, and timeless sweetness"],
    ["Heavenly Blue Morning Glory", "Ipomoea tricolor", "Star & Vine Blooms", "star", "#4785eb", "#d9e9ff", "#fff08a", "#244ea3", "Fresh joy greeting every new morning"],
    ["Blue Passionflower", "Passiflora caerulea", "Star & Vine Blooms", "feather", "#7a89e8", "#eef2ff", "#5ee3a8", "#353d8c", "Intricate cosmic wonder in every petal"],
    ["Star Jasmine", "Trachelospermum jasminoides", "Star & Vine Blooms", "star", "#edf7f1", "#ffffff", "#f3e28c", "#74b895", "Sweet starlight drifting on night air"],
    ["Purple Clematis", "Clematis 'Jackmanii'", "Star & Vine Blooms", "star", "#6e4ec9", "#c8b5ff", "#e8f29e", "#3d228a", "Clever Gemini ingenuity and high aspiration"],
    ["Periwinkle", "Vinca minor", "Star & Vine Blooms", "star", "#7b84e6", "#dfe3ff", "#fff6d6", "#454da8", "Sweet lasting memories and calm joy"],
    ["Sakura Cherry Blossom", "Prunus serrulata", "Clusters & Vines", "cluster", "#f7b5cc", "#fff0f5", "#f27999", "#d47294", "Cherishing every fleeting magical moment"],
    ["Blue Hydrangea", "Hydrangea macrophylla", "Clusters & Vines", "cluster", "#74a9eb", "#deeeff", "#c2f0dc", "#3e6fb5", "Heartfelt gratitude and abundant grace"],
    ["Emerald Hydrangea", "Hydrangea 'Limelight'", "Emerald & Night", "cluster", "#7be0a7", "#e8fff0", "#f4f2b8", "#359966", "Lush cloud of living green blooms"],
    ["English Lavender", "Lavandula angustifolia", "Clusters & Vines", "spire", "#8d72db", "#dfd4ff", "#6ec295", "#543a9e", "Serenity, calm sleep, and gentle peace"],
    ["Cascading Wisteria", "Wisteria sinensis", "Clusters & Vines", "spire", "#a685e8", "#ede3ff", "#84d9ae", "#6847ad", "Poetic devotion flowing like starlight"],
    ["Forget-Me-Not", "Myosotis sylvatica", "Clusters & Vines", "cluster", "#68b5f5", "#dff2ff", "#ffdf59", "#3478bd", "True remembrance across every season"],
    ["Common Lilac", "Syringa vulgaris", "Clusters & Vines", "cluster", "#c196e8", "#f4e6ff", "#9cd9b8", "#804fb0", "First springtime confidence and wonder"],
    ["Woodland Bluebell", "Hyacinthoides non-scripta", "Clusters & Vines", "spire", "#5a7ce3", "#cfdcfc", "#7cd4a6", "#2e4ba3", "Kindness and enchanted forest stillness"],
    ["Lily of the Valley", "Convallaria majalis", "Clusters & Vines", "spire", "#ebf7f0", "#ffffff", "#7be0a7", "#369464", "Return of happiness and sweet humility"],
    ["Bleeding Heart", "Lamprocapnos spectabilis", "Clusters & Vines", "spire", "#eb658f", "#ffe3ec", "#ffffff", "#a82452", "Open-hearted tenderness and deep care"],
  ];

  const pinkCarnation = RAW_FLOWERS[6];
  RAW_FLOWERS[6] = [
    "Emerald Jade Vine",
    "Strongylodon macrobotrys",
    "Emerald & Night",
    "spire",
    "#2ee6a8",
    "#b8ffea",
    "#f7e28a",
    "#0f7a58",
    "Flower #07 · Real luminous emerald-jade vine for Fae's lucky 7 & green!",
  ];
  RAW_FLOWERS[33] = pinkCarnation;

  const CATALOG = RAW_FLOWERS.map((row, idx) => ({
    id: idx + 1,
    code: String(idx + 1).padStart(3, "0"),
    name: row[0],
    latin: row[1],
    category: row[2],
    shape: row[3],
    outer: row[4],
    inner: row[5],
    core: row[6],
    accent: row[7],
    note: row[8],
    isLucky7: idx + 1 === 7,
    isBirthday20: idx + 1 === 20,
  }));

  const CATEGORIES = [
    "All 100",
    "Emerald & Night",
    "Roses & Peonies",
    "Lotuses & Lilies",
    "Wildflowers & Daisies",
    "Orchids & Irises",
    "Tulips & Poppies",
    "Star & Vine Blooms",
    "Clusters & Vines",
  ];

  function drawLeaf(ctx, x, y, len, wid, angle, colorA, colorB) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, colorA || "#14533a");
    g.addColorStop(0.62, colorB || "#34a876");
    g.addColorStop(1, colorA || "#14533a");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.35, -wid, len * 0.78, -wid * 0.55, len, 0);
    ctx.bezierCurveTo(len * 0.78, wid * 0.55, len * 0.35, wid, 0, 0);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.clip();
    const sheen = ctx.createLinearGradient(0, -wid, 0, wid);
    sheen.addColorStop(0, "rgba(226, 255, 240, 0.22)");
    sheen.addColorStop(0.5, "rgba(226, 255, 240, 0)");
    sheen.addColorStop(1, "rgba(4, 26, 16, 0.30)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, -wid, len, wid * 2);
    ctx.restore();

    ctx.strokeStyle = "rgba(196, 250, 222, 0.42)";
    ctx.lineWidth = Math.max(0.5, len * 0.028);
    ctx.beginPath();
    ctx.moveTo(len * 0.06, 0);
    ctx.lineTo(len * 0.9, 0);
    ctx.stroke();

    ctx.strokeStyle = "rgba(196, 250, 222, 0.20)";
    ctx.lineWidth = Math.max(0.35, len * 0.016);
    for (let v = 0; v < 4; v++) {
      const t = 0.2 + v * 0.18;
      ctx.beginPath();
      ctx.moveTo(len * t, 0);
      ctx.quadraticCurveTo(len * (t + 0.1), -wid * 0.42, len * (t + 0.2), -wid * 0.16);
      ctx.moveTo(len * t, 0);
      ctx.quadraticCurveTo(len * (t + 0.1), wid * 0.42, len * (t + 0.2), wid * 0.16);
      ctx.stroke();
    }
    ctx.restore();
  }

  // A stem is not a stroke: rebuild the curve as a tapering, shaded ribbon so it
  // reads as a rounded stalk catching light on one side.
  function drawStem(ctx, x0, y0, cx, cy, x1, y1, w0, w1, colorA, colorB) {
    const steps = 18;
    const left = [];
    const right = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      const px = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
      const py = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
      const dx = 2 * mt * (cx - x0) + 2 * t * (x1 - cx);
      const dy = 2 * mt * (cy - y0) + 2 * t * (y1 - cy);
      const mag = Math.hypot(dx, dy) || 1;
      const w = (w0 + (w1 - w0) * t) * 0.5;
      left.push([px - (dy / mag) * w, py + (dx / mag) * w]);
      right.push([px + (dy / mag) * w, py - (dx / mag) * w]);
    }

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(left[0][0], left[0][1]);
    for (let i = 1; i <= steps; i++) ctx.lineTo(left[i][0], left[i][1]);
    for (let i = steps; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
    ctx.closePath();
    const body = ctx.createLinearGradient(x0, y0, x1, y1);
    body.addColorStop(0, colorA || "#123c26");
    body.addColorStop(1, colorB || "#4c9a6a");
    ctx.fillStyle = body;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(right[0][0], right[0][1]);
    for (let i = 1; i <= steps; i++) ctx.lineTo(right[i][0], right[i][1]);
    ctx.strokeStyle = "rgba(205, 248, 216, 0.3)";
    ctx.lineWidth = Math.max(0.35, w1 * 0.32);
    ctx.stroke();
    ctx.restore();
  }

  function petalJitter(seed, i) {
    const v = Math.sin(seed * 2.7 + i * 2.31) + 0.5 * Math.sin(seed * 1.3 + i * 4.13);
    return Math.max(-1, Math.min(1, v));
  }

  function petalPath(ctx, len, wid, pointed) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    if (pointed) {
      ctx.bezierCurveTo(-wid * 0.85, -len * 0.28, -wid * 0.72, -len * 0.76, 0, -len);
      ctx.bezierCurveTo(wid * 0.72, -len * 0.76, wid * 0.85, -len * 0.28, 0, 0);
    } else {
      ctx.bezierCurveTo(-wid, -len * 0.24, -wid * 0.92, -len * 0.95, 0, -len);
      ctx.bezierCurveTo(wid * 0.92, -len * 0.95, wid, -len * 0.24, 0, 0);
    }
    ctx.closePath();
  }

  function drawPetalShape(ctx, len, wid, outer, inner, veinAlpha = 0.22, pointed = false, jitter = 0, fold = 0) {
    const L = len * (1 + jitter * 0.05);
    const W = wid * (1 - jitter * 0.04);

    const g = ctx.createLinearGradient(0, 0, 0, -L);
    g.addColorStop(0, inner);
    g.addColorStop(0.44, outer);
    g.addColorStop(0.86, outer);
    g.addColorStop(1, inner);
    petalPath(ctx, L, W, pointed);
    ctx.fillStyle = g;
    ctx.fill();

    ctx.save();
    petalPath(ctx, L, W, pointed);
    ctx.clip();

    const base = ctx.createRadialGradient(0, -L * 0.02, 0, 0, -L * 0.02, L * 0.48);
    base.addColorStop(0, "rgba(9, 32, 21, 0.34)");
    base.addColorStop(1, "rgba(9, 32, 21, 0)");
    ctx.fillStyle = base;
    ctx.fillRect(-W, -L, W * 2, L);

    const rim = ctx.createLinearGradient(-W, -L * 0.2, W * 0.5, -L);
    rim.addColorStop(0, "rgba(255, 252, 240, 0)");
    rim.addColorStop(0.6, "rgba(255, 252, 240, 0.20)");
    rim.addColorStop(1, "rgba(255, 252, 240, 0.05)");
    ctx.fillStyle = rim;
    ctx.fillRect(-W, -L, W * 2, L);

    if (fold > 0) {
      const crease = ctx.createLinearGradient(-W * 0.9, -L * 0.1, W * 0.7, -L);
      crease.addColorStop(0, `rgba(6, 38, 25, ${0.42 * fold})`);
      crease.addColorStop(0.42, "rgba(6, 38, 25, 0)");
      crease.addColorStop(0.78, `rgba(255, 252, 240, ${0.34 * fold})`);
      crease.addColorStop(1, "rgba(255, 252, 240, 0.04)");
      ctx.fillStyle = crease;
      ctx.fillRect(-W, -L, W * 2, L);

      ctx.strokeStyle = `rgba(255, 252, 240, ${0.3 * fold})`;
      ctx.lineWidth = Math.max(0.4, L * 0.014);
      ctx.beginPath();
      ctx.moveTo(W * 0.06, -L * 0.08);
      ctx.quadraticCurveTo(-W * 0.1, -L * 0.55, W * 0.04, -L * 0.94);
      ctx.stroke();
    }

    if (W > L * 0.2) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${veinAlpha})`;
      ctx.lineWidth = Math.max(0.38, L * 0.017);
      [-0.36, -0.13, 0.13, 0.36].forEach((k) => {
        ctx.beginPath();
        ctx.moveTo(0, -L * 0.12);
        ctx.quadraticCurveTo(W * k * 0.75, -L * 0.54, W * k * 1.1, -L * 0.85);
        ctx.stroke();
      });
    }
    ctx.restore();

    petalPath(ctx, L, W, pointed);
    ctx.strokeStyle = "rgba(255, 253, 244, 0.16)";
    ctx.lineWidth = Math.max(0.35, L * 0.013);
    ctx.stroke();
  }

  function drawStamenRing(ctx, radius, count, filamentColor, antherColor) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = radius * (0.78 + ((i * 37) % 10) * 0.032);
      const sx = Math.cos(a) * r;
      const sy = Math.sin(a) * r;
      ctx.strokeStyle = filamentColor;
      ctx.lineWidth = Math.max(0.6, radius * 0.06);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(sx * 0.55 - sy * 0.14, sy * 0.55 + sx * 0.14, sx, sy);
      ctx.stroke();

      const pollen = ctx.createRadialGradient(sx, sy, 0, sx, sy, Math.max(2.6, radius * 0.2));
      pollen.addColorStop(0, "rgba(255, 246, 198, 0.85)");
      pollen.addColorStop(1, "rgba(255, 246, 198, 0)");
      ctx.fillStyle = pollen;
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(2.6, radius * 0.2), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = antherColor;
      ctx.beginPath();
      ctx.ellipse(sx, sy, Math.max(1.1, radius * 0.11), Math.max(0.75, radius * 0.07), a, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawFlower(ctx, flower, cx, cy, radius, options = {}) {
    if (!flower || radius <= 0.5) return;
    const rot = options.rot || 0;
    const alpha = options.alpha !== undefined ? options.alpha : 1;
    const bloom = options.bloom !== undefined ? Math.max(0.05, Math.min(1, options.bloom)) : 1;
    const withLeaves = options.withLeaves !== false;
    const seed = flower.id * 1.6180339;
    const R = radius * (0.28 + 0.72 * bloom);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;

    const halo = ctx.createRadialGradient(0, 0, R * 0.08, 0, 0, R * 1.72);
    halo.addColorStop(0, "rgba(255, 251, 235, 0.26)");
    halo.addColorStop(0.34, "rgba(190, 245, 214, 0.15)");
    halo.addColorStop(0.68, "rgba(110, 231, 183, 0.07)");
    halo.addColorStop(1, "rgba(110, 231, 183, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, R * 1.72, 0, Math.PI * 2);
    ctx.fill();

    if (withLeaves) {
      const leafCount = flower.shape === "spire" ? 2 : 3;
      for (let l = 0; l < leafCount; l++) {
        const la = (l / leafCount) * Math.PI * 2 + 0.55 + (seed % 0.8);
        drawLeaf(ctx, 0, 0, R * 1.18, R * 0.31, la, "#124d36", "#2ea372");
      }
    }

    const shape = flower.shape;

    if (flower.latin === "Zantedeschia aethiopica") {
      const spathe = ctx.createLinearGradient(-R * 0.6, R * 0.5, R * 0.5, -R);
      spathe.addColorStop(0, "#92b7a0");
      spathe.addColorStop(0.45, flower.inner);
      spathe.addColorStop(1, flower.outer);
      ctx.fillStyle = spathe;
      ctx.beginPath();
      ctx.moveTo(0, R * 0.65);
      ctx.bezierCurveTo(-R * 1.1, R * 0.1, -R * 0.8, -R * 0.9, R * 0.22, -R * 1.05);
      ctx.bezierCurveTo(R * 0.8, -R * 0.3, R * 0.65, R * 0.35, 0, R * 0.65);
      ctx.fill();
      ctx.strokeStyle = "#c8d7c2";
      ctx.lineWidth = R * 0.025;
      ctx.beginPath();
      ctx.moveTo(0, R * 0.65);
      ctx.quadraticCurveTo(-R * 0.24, -R * 0.22, R * 0.22, -R * 1.05);
      ctx.stroke();
      ctx.fillStyle = flower.core;
      ctx.beginPath();
      ctx.ellipse(0, -R * 0.08, R * 0.09, R * 0.44, -0.08, 0, Math.PI * 2);
      ctx.fill();
    } else if (flower.latin === "Strelitzia reginae") {
      ctx.fillStyle = "#39735b";
      ctx.beginPath();
      ctx.moveTo(-R * 0.95, R * 0.3);
      ctx.quadraticCurveTo(0, -R * 0.15, R * 1.1, R * 0.13);
      ctx.lineTo(-R * 0.05, R * 0.48);
      ctx.closePath();
      ctx.fill();
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.translate(-R * 0.4 + i * R * 0.18, R * 0.2);
        ctx.rotate(-0.4 + i * 0.24);
        drawPetalShape(ctx, R * (0.82 + (i % 2) * 0.17), R * 0.12, flower.outer, flower.inner, 0.2, true);
        ctx.restore();
      }
      ctx.save();
      ctx.translate(R * 0.12, R * 0.2);
      ctx.rotate(0.85);
      drawPetalShape(ctx, R * 0.9, R * 0.12, "#3450b8", flower.core, 0.2, true);
      ctx.restore();
    } else if (shape === "rose") {
      const whorls = [
        { n: 7 + (flower.id % 3), r: R * 1.0, w: R * 0.52, c1: flower.outer, c2: flower.accent, rot: 0 },
        { n: 6 + (flower.id % 2), r: R * 0.76, w: R * 0.44, c1: flower.inner, c2: flower.outer, rot: 0.45 },
        { n: 5, r: R * 0.52, w: R * 0.34, c1: flower.outer, c2: flower.inner, rot: 0.9 },
        { n: 4, r: R * 0.3, w: R * 0.22, c1: flower.inner, c2: flower.core, rot: 1.4 },
      ];
      whorls.forEach((w) => {
        for (let i = 0; i < w.n; i++) {
          ctx.save();
          const wob = Math.sin(seed * 3.1 + i * 2.7 + w.rot * 4) * 0.055;
          const rr = w.r * (1 + wob * 0.8);
          const ww = w.w * (1 - wob * 0.55);
          ctx.rotate((i / w.n) * Math.PI * 2 + w.rot + (seed % 0.5) + wob);
          const g = ctx.createRadialGradient(0, -rr * 0.52, rr * 0.08, 0, -rr * 0.45, rr * 0.85);
          g.addColorStop(0, w.c1);
          g.addColorStop(0.7, w.c2);
          g.addColorStop(1, flower.accent);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(0, -rr * 0.05);
          ctx.bezierCurveTo(-ww, -rr * 0.22, -ww * 1.05, -rr * 0.92, 0, -rr);
          ctx.bezierCurveTo(ww * 1.05, -rr * 0.92, ww, -rr * 0.22, 0, -rr * 0.05);
          ctx.closePath();
          ctx.fill();

          ctx.save();
          ctx.clip();
          const fold = ctx.createLinearGradient(-ww, -rr * 0.15, ww * 0.6, -rr);
          fold.addColorStop(0, "rgba(12, 38, 24, 0.26)");
          fold.addColorStop(0.55, "rgba(12, 38, 24, 0)");
          fold.addColorStop(1, "rgba(255, 252, 240, 0.16)");
          ctx.fillStyle = fold;
          ctx.fillRect(-ww * 1.2, -rr * 1.05, ww * 2.4, rr * 1.1);
          ctx.restore();

          ctx.strokeStyle = "rgba(255,255,255,0.22)";
          ctx.lineWidth = Math.max(0.45, R * 0.018);
          ctx.stroke();
          ctx.strokeStyle = "rgba(18, 44, 28, 0.18)";
          ctx.lineWidth = Math.max(0.4, R * 0.02);
          ctx.beginPath();
          ctx.moveTo(0, -rr * 0.2);
          ctx.quadraticCurveTo(-ww * 0.44, -rr * 0.6, -ww * 0.1, -rr * 0.9);
          ctx.stroke();
          ctx.restore();
        }
      });
      ctx.fillStyle = flower.core;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.14, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === "lotus") {
      const outerN = 8 + (flower.id % 3) * 2;
      for (let i = 0; i < outerN; i++) {
        const j = petalJitter(seed, i);
        ctx.save();
        ctx.rotate((i / outerN) * Math.PI * 2 + j * 0.035);
        drawPetalShape(ctx, R * 1.05, R * 0.34, flower.outer, flower.inner, 0.26, true, j);
        ctx.restore();
      }
      for (let i = 0; i < outerN; i++) {
        const j = petalJitter(seed + 3, i);
        ctx.save();
        ctx.rotate(((i + 0.5) / outerN) * Math.PI * 2 + j * 0.03);
        drawPetalShape(ctx, R * 0.78, R * 0.28, flower.inner, flower.outer, 0.3, true, j);
        ctx.restore();
      }
      drawStamenRing(ctx, R * 0.34, 14, "rgba(255, 240, 175, 0.85)", flower.core);
      ctx.fillStyle = flower.core;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.17, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === "lily") {
      for (let layer = 0; layer < 2; layer++) {
        for (let i = 0; i < 3; i++) {
          const j = petalJitter(seed + layer, i);
          ctx.save();
          ctx.rotate((i / 3) * Math.PI * 2 + layer * (Math.PI / 3) + j * 0.03);
          const len = layer === 0 ? R * 1.06 : R * 0.96;
          const wid = layer === 0 ? R * 0.34 : R * 0.42;
          drawPetalShape(ctx, len, wid, flower.outer, flower.inner, 0.32, true, j);
          ctx.fillStyle = flower.accent;
          for (let d = 0; d < 5; d++) {
            const dx = (((d * 17 + flower.id) % 9) - 4) * wid * 0.09;
            const dy = -len * (0.22 + d * 0.09);
            ctx.beginPath();
            ctx.arc(dx, dy, Math.max(0.7, R * 0.028), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }
      drawStamenRing(ctx, R * 0.52, 6, "rgba(225, 248, 210, 0.9)", flower.core);
      ctx.fillStyle = flower.core;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.11, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === "composite") {
      const rays = 16 + (flower.id % 9) * 2;
      for (let layer = 0; layer < 2; layer++) {
        for (let i = 0; i < rays; i++) {
          const j = petalJitter(seed + layer * 5, i);
          ctx.save();
          ctx.rotate(((i + layer * 0.5) / rays) * Math.PI * 2 + j * 0.022);
          const len = layer === 0 ? R * 1.04 : R * 0.86;
          const wid = R * (rays > 22 ? 0.15 : 0.21);
          drawPetalShape(ctx, len, wid, flower.outer, flower.inner, 0.18, flower.id % 2 === 0, j);
          ctx.restore();
        }
      }
      const discR = R * 0.36;
      const dg = ctx.createRadialGradient(-discR * 0.2, -discR * 0.2, discR * 0.1, 0, 0, discR);
      dg.addColorStop(0, flower.inner);
      dg.addColorStop(0.35, flower.core);
      dg.addColorStop(1, flower.accent);
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.arc(0, 0, discR, 0, Math.PI * 2);
      ctx.fill();

      const goldenAngle = 2.39996323;
      ctx.fillStyle = "rgba(255, 248, 210, 0.55)";
      for (let k = 1; k <= 26; k++) {
        const rr = discR * 0.85 * Math.sqrt(k / 26);
        const th = k * goldenAngle;
        ctx.beginPath();
        ctx.arc(Math.cos(th) * rr, Math.sin(th) * rr, Math.max(0.65, R * 0.026), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (shape === "orchid") {
      const sepalAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
      sepalAngles.forEach((a, idx) => {
        const j = petalJitter(seed, idx);
        ctx.save();
        ctx.rotate(a + j * 0.03);
        drawPetalShape(ctx, R * 1.0, R * 0.3, flower.outer, flower.inner, 0.24, true, j);
        ctx.restore();
      });
      [-1.18, 1.18].forEach((a, idx) => {
        const j = petalJitter(seed + 2, idx);
        ctx.save();
        ctx.rotate(a + j * 0.03);
        drawPetalShape(ctx, R * 0.94, R * 0.52, flower.inner, flower.outer, 0.28, false, j);
        ctx.restore();
      });
      ctx.save();
      ctx.rotate(Math.PI);
      const lipG = ctx.createLinearGradient(0, 0, 0, -R * 0.78);
      lipG.addColorStop(0, flower.core);
      lipG.addColorStop(0.5, flower.accent);
      lipG.addColorStop(1, flower.outer);
      ctx.fillStyle = lipG;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-R * 0.44, -R * 0.16, -R * 0.48, -R * 0.68, -R * 0.14, -R * 0.78);
      ctx.quadraticCurveTo(0, -R * 0.62, R * 0.14, -R * 0.78);
      ctx.bezierCurveTo(R * 0.48, -R * 0.68, R * 0.44, -R * 0.16, 0, 0);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = flower.core;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.14, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === "cupped") {
      const n = 5 + (flower.id % 2);
      for (let i = 0; i < n; i++) {
        ctx.save();
        ctx.rotate((i / n) * Math.PI * 2 + (seed % 0.4));
        const g = ctx.createLinearGradient(0, 0, 0, -R);
        g.addColorStop(0, flower.accent);
        g.addColorStop(0.28, flower.outer);
        g.addColorStop(1, flower.inner);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-R * 0.66, -R * 0.18, -R * 0.64, -R * 0.94, 0, -R * 0.98);
        ctx.bezierCurveTo(R * 0.64, -R * 0.94, R * 0.66, -R * 0.18, 0, 0);
        ctx.fill();
        ctx.restore();
      }
      drawStamenRing(ctx, R * 0.34, 12, "rgba(255, 245, 210, 0.75)", flower.core);
      ctx.fillStyle = flower.accent;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.15, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === "star") {
      const n = flower.id % 4 === 0 ? 6 : 5;
      for (let i = 0; i < n; i++) {
        ctx.save();
        ctx.rotate((i / n) * Math.PI * 2);
        const g = ctx.createLinearGradient(0, 0, R * 0.2, -R);
        g.addColorStop(0, flower.core);
        g.addColorStop(0.32, flower.outer);
        g.addColorStop(1, flower.inner);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-R * 0.36, -R * 0.28, -R * 0.56, -R * 0.88, R * 0.08, -R * 1.02);
        ctx.bezierCurveTo(R * 0.54, -R * 0.84, R * 0.38, -R * 0.26, 0, 0);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = flower.core;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = flower.accent;
      ctx.lineWidth = Math.max(0.8, R * 0.045);
      ctx.stroke();
      drawStamenRing(ctx, R * 0.38, 7, flower.inner, flower.core);
    } else if (shape === "cluster") {
      const offsets = [
        [0, 0, 0.36],
        [0.44, -0.06, 0.31],
        [-0.44, 0.08, 0.31],
        [0.08, -0.46, 0.31],
        [-0.1, 0.45, 0.31],
        [0.36, 0.36, 0.27],
        [-0.38, -0.35, 0.27],
        [0.38, -0.36, 0.26],
        [-0.36, 0.38, 0.26],
        [0.64, 0.14, 0.21],
        [-0.64, -0.14, 0.21],
      ];
      const miniPetals = flower.id % 2 === 0 ? 5 : 4;
      offsets.forEach(([ox, oy, sc], idx) => {
        ctx.save();
        ctx.translate(ox * R, oy * R);
        ctx.rotate(idx * 0.7 + seed);
        const mr = R * sc;
        for (let p = 0; p < miniPetals; p++) {
          ctx.save();
          ctx.rotate((p / miniPetals) * Math.PI * 2);
          ctx.fillStyle = idx % 2 === 0 ? flower.outer : flower.inner;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-mr * 0.6, -mr * 0.25, -mr * 0.55, -mr, 0, -mr);
          ctx.bezierCurveTo(mr * 0.55, -mr, mr * 0.6, -mr * 0.25, 0, 0);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = flower.core;
        ctx.beginPath();
        ctx.arc(0, 0, mr * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    } else if (shape === "spire") {
      ctx.strokeStyle = "#2b9468";
      ctx.lineWidth = Math.max(1.2, R * 0.065);
      ctx.beginPath();
      ctx.moveTo(-R * 0.12, R * 0.92);
      ctx.quadraticCurveTo(R * 0.18, 0, -R * 0.08, -R * 0.92);
      ctx.stroke();

      const steps = 9;
      for (let s = 0; s < steps; s++) {
        const t = s / (steps - 1);
        const py = R * 0.76 - t * R * 1.56;
        const px = Math.sin(t * Math.PI) * R * 0.14 - R * 0.05;
        const side = s % 2 === 0 ? 1 : -1;
        const br = R * (0.34 - t * 0.15);

        ctx.save();
        ctx.translate(px + side * br * 0.52, py);
        const hanging = ["Strongylodon macrobotrys", "Lamprocapnos spectabilis", "Convallaria majalis", "Hyacinthoides non-scripta"].includes(flower.latin);
        if (!hanging) ctx.rotate(side * (0.65 + t * 0.35));
        const g = ctx.createLinearGradient(0, hanging ? -br * 0.5 : 0, 0, hanging ? br : -br * 1.4);
        g.addColorStop(0, flower.accent);
        g.addColorStop(0.5, flower.outer);
        g.addColorStop(1, flower.inner);
        ctx.fillStyle = g;
        ctx.beginPath();
        if (flower.latin === "Strongylodon macrobotrys") {
          ctx.moveTo(-br * 0.2, -br * 0.45);
          ctx.bezierCurveTo(br * 0.95, -br * 0.5, br * 1.1, br * 0.7, -br * 0.48, br * 1.05);
          ctx.bezierCurveTo(br * 0.1, br * 0.35, br * 0.1, 0, -br * 0.2, -br * 0.45);
          ctx.fill();
        } else if (flower.latin === "Lamprocapnos spectabilis") {
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-br * 0.95, -br * 0.7, -br * 1.1, br * 0.25, 0, br * 1.05);
          ctx.bezierCurveTo(br * 1.1, br * 0.25, br * 0.95, -br * 0.7, 0, 0);
          ctx.fill();
          ctx.fillStyle = flower.core;
          ctx.beginPath();
          ctx.ellipse(0, br * 0.98, br * 0.14, br * 0.33, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (hanging) {
          ctx.moveTo(0, -br * 0.35);
          ctx.bezierCurveTo(-br * 0.55, -br * 0.4, -br * 0.45, br * 0.3, -br * 0.62, br * 0.65);
          ctx.quadraticCurveTo(-br * 0.35, br * 0.52, -br * 0.2, br * 0.76);
          ctx.quadraticCurveTo(0, br * 0.58, br * 0.2, br * 0.76);
          ctx.quadraticCurveTo(br * 0.35, br * 0.52, br * 0.62, br * 0.65);
          ctx.bezierCurveTo(br * 0.45, br * 0.3, br * 0.55, -br * 0.4, 0, -br * 0.35);
          ctx.fill();
        } else {
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-br * 0.75, -br * 0.35, -br * 0.65, -br * 1.25, 0, -br * 1.45);
          ctx.bezierCurveTo(br * 0.65, -br * 1.25, br * 0.75, -br * 0.35, 0, 0);
          ctx.fill();
          ctx.fillStyle = flower.core;
          ctx.beginPath();
          ctx.arc(0, -br * 0.35, br * 0.16, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    } else {
      const outerRays = 14;
      for (let i = 0; i < outerRays; i++) {
        const j = petalJitter(seed, i);
        ctx.save();
        ctx.rotate((i / outerRays) * Math.PI * 2 + j * 0.03);
        drawPetalShape(ctx, R * 1.06, R * 0.16, flower.outer, flower.inner, 0.28, true, j);
        ctx.restore();
      }
      drawStamenRing(ctx, R * 0.72, 18, flower.accent, flower.core);
      for (let i = 0; i < 7; i++) {
        const j = petalJitter(seed + 4, i);
        ctx.save();
        ctx.rotate((i / 7) * Math.PI * 2 + 0.22 + j * 0.03);
        drawPetalShape(ctx, R * 0.62, R * 0.22, flower.inner, flower.core, 0.2, true, j);
        ctx.restore();
      }
      ctx.fillStyle = flower.core;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.16, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function renderPreviewCanvas(canvas, flower) {
    if (!canvas || !flower) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = canvas.clientWidth || 120;
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const bg = ctx.createRadialGradient(size * 0.5, size * 0.48, 4, size * 0.5, size * 0.5, size * 0.54);
    bg.addColorStop(0, "rgba(42, 136, 98, 0.22)");
    bg.addColorStop(1, "rgba(5, 22, 16, 0)");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    drawFlower(ctx, flower, size * 0.5, size * 0.51, size * 0.35, {
      rot: ((flower.id * 19) % 360) * (Math.PI / 180) * 0.08,
      bloom: 1,
      alpha: 0.98,
      withLeaves: true,
    });
  }

  let cycleCursor = 0;
  function getNextSpecies() {
    const f = CATALOG[cycleCursor % CATALOG.length];
    cycleCursor += 1;
    return f;
  }

  function getById(id) {
    return CATALOG[(Math.max(1, Math.min(CATALOG.length, id)) - 1)] || CATALOG[0];
  }

  function getRandomSpecies() {
    return CATALOG[Math.floor(Math.random() * CATALOG.length)];
  }

  // Petals overshoot a hair past full open, the way a real bloom springs apart.
  function bloomCurve(p) {
    const c1 = 1.62;
    const c3 = c1 + 1;
    const t = p - 1;
    return 1 + c3 * t * t * t + c1 * t * t;
  }

  function drawLuckyBlossom(ctx, cx, cy, radius, opts) {
    const o = opts || {};
    const opens = o.opens || [];
    const f = getById(7);
    if (!f || !(radius > 0.5)) return;
    const seed = f.id * 1.6180339;
    let sum = 0;
    for (let i = 0; i < 7; i++) sum += opens[i] || 0;
    const avg = sum / 7;
    const R = radius * (0.5 + 0.5 * avg);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(o.rot || 0);

    const halo = ctx.createRadialGradient(0, 0, R * 0.08, 0, 0, R * 1.8);
    halo.addColorStop(0, "rgba(255, 251, 235, 0.24)");
    halo.addColorStop(0.32, "rgba(184, 255, 234, 0.15)");
    halo.addColorStop(0.66, "rgba(46, 230, 168, 0.08)");
    halo.addColorStop(1, "rgba(46, 230, 168, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, R * 1.8, 0, Math.PI * 2);
    ctx.fill();

    for (let l = 0; l < 4; l++) {
      const la = ((l + 0.5) / 4) * Math.PI * 2 + 0.3 + (seed % 0.8);
      ctx.save();
      ctx.globalAlpha = 0.3 + 0.35 * Math.min(1, avg * 1.6);
      drawLeaf(ctx, 0, 0, R * 1.02, R * 0.2, la, "#0a3324", f.accent);
      ctx.restore();
    }

    for (let i = 0; i < 7; i++) {
      const p = Math.max(0, Math.min(1, opens[i] || 0));
      const e = bloomCurve(p);
      const j = petalJitter(seed, i);
      ctx.save();
      ctx.rotate((i / 7) * Math.PI * 2 + j * 0.05 + (1 - e) * 0.42);
      ctx.globalAlpha = Math.min(1, 0.34 + 0.66 * e);
      drawPetalShape(ctx, R * (0.24 + 0.76 * e), R * 0.34 * (0.6 + 0.4 * Math.min(1.05, e)), f.accent, "#0a3a28", 0.16, true, j, 0.3);
      ctx.restore();
    }

    for (let i = 0; i < 7; i++) {
      const p = Math.max(0, Math.min(1, opens[i] || 0));
      const e = bloomCurve(p);
      const j = petalJitter(seed + 2.7, i);
      ctx.save();
      ctx.rotate(((i + 0.5) / 7) * Math.PI * 2 + j * 0.055 + (1 - e) * 0.3);
      ctx.globalAlpha = Math.min(1, 0.3 + 0.7 * Math.max(0, e));
      drawPetalShape(ctx, R * (0.22 + 0.9 * e), R * 0.36 * (0.55 + 0.45 * Math.min(1.05, e)), f.outer, f.inner, 0.22, true, j, 0.7);
      ctx.restore();
    }

    for (let i = 0; i < 7; i++) {
      const p = Math.max(0, Math.min(1, opens[i] || 0));
      if (p <= 0.01) continue;
      const e = bloomCurve(p);
      const j = petalJitter(seed + 5.1, i);
      ctx.save();
      ctx.rotate(((i + 0.28) / 7) * Math.PI * 2 + j * 0.06 + (1 - e) * 0.5);
      ctx.globalAlpha = Math.min(1, e * 1.3);
      drawPetalShape(ctx, R * (0.05 + 0.49 * e), R * 0.24 * (0.72 + 0.28 * Math.min(1.05, e)), f.inner, "#e8fff7", 0.12, false, j, 0.4);
      ctx.restore();
    }

    const coreR = R * (0.14 + 0.1 * avg);
    ctx.save();
    ctx.globalAlpha = 0.5 + 0.5 * avg;
    drawStamenRing(ctx, coreR * 2.05, 14, "rgba(255, 246, 198, 0.8)", f.core);
    ctx.restore();

    const heart = ctx.createRadialGradient(-coreR * 0.3, -coreR * 0.36, coreR * 0.1, 0, 0, coreR);
    heart.addColorStop(0, "#fff6c9");
    heart.addColorStop(0.5, f.core);
    heart.addColorStop(1, "#9c7220");
    ctx.fillStyle = heart;
    ctx.beginPath();
    ctx.arc(0, 0, coreR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 249, 214, 0.55)";
    ctx.lineWidth = Math.max(0.6, R * 0.014);
    ctx.stroke();

    ctx.restore();
  }

  window.FaeFlowers100 = {
    CATALOG,
    CATEGORIES,
    drawFlower,
    drawLuckyBlossom,
    drawLeaf,
    drawStem,
    renderPreviewCanvas,
    getNextSpecies,
    getRandomSpecies,
    getById,
  };
})();
