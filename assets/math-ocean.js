(() => {
  'use strict';
  const canvas = document.getElementById('math-ocean');
  const pen = canvas?.getContext('2d');
  if (!pen) return;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const formulas = [
    ['diffusion', 'q(xₜ|x₀) = 𝒩(√ᾱₜ x₀, (1−ᾱₜ)I)', 'qₜ = 𝒩(√ᾱₜ x₀, (1−ᾱₜ)I)'],
    ['diffusion', 'xₜ = √ᾱₜ x₀ + √(1−ᾱₜ) ε', 'xₜ = √ᾱₜ x₀ + √(1−ᾱₜ) ε'],
    ['diffusion', 'ℒ = 𝔼 ‖ε − εθ(xₜ,t)‖²', 'ℒ = 𝔼 ‖ε − εθ‖²'],
    ['diffusion', 'sθ(x,t) ≈ ∇ₓ log pₜ(x)', 'sθ ≈ ∇ₓ log pₜ'],
    ['flow-matching', '∂ₜpₜ + ∇·(pₜvₜ) = 0', '∂ₜpₜ + ∇·(pₜvₜ) = 0'],
    ['flow-matching', 'dφₜ(x)/dt = vₜ(φₜ(x))', 'φ̇ₜ = vₜ ∘ φₜ'],
    ['flow-matching', 'Xₜ = (1−t)X₀ + tX₁', 'Xₜ = (1−t)X₀ + tX₁'],
    ['flow-matching', 'ℒCFM = 𝔼 ‖vθ(Xₜ,t) − uₜ(Xₜ|Z)‖²', 'ℒCFM = 𝔼 ‖vθ − uₜ‖²'],
    ['probability', 'p(θ|x) = p(x|θ)p(θ) / p(x)', 'p(θ|x) ∝ p(x|θ)p(θ)'],
    ['probability', '𝔼[𝔼[X|Y]] = 𝔼[X]', '𝔼[𝔼[X|Y]] = 𝔼[X]'],
    ['probability', 'Var(X) = 𝔼[X²] − 𝔼[X]²', 'Var(X) = 𝔼[X²] − 𝔼[X]²'],
    ['probability', 'D_KL(p‖q) = ∫ p log(p/q) dx', 'D_KL(p‖q) = 𝔼p log(p/q)'],
    ['stochastic-processes', 'dXₜ = f(Xₜ,t)dt + g(t)dWₜ', 'dXₜ = f dt + g dWₜ'],
    ['stochastic-processes', '𝔼[WₛWₜ] = min(s,t)', '𝔼[WₛWₜ] = min(s,t)'],
    ['stochastic-processes', '∂ₜp = −∇·(fp) + ½g²Δp', '∂ₜp = −∇·(fp) + ½g²Δp'],
    ['stochastic-processes', 'Wₜ − Wₛ ∼ 𝒩(0,t−s),  t > s', 'Wₜ − Wₛ ∼ 𝒩(0,t−s)'],
    ['statistics', 'θ̂ = arg maxθ Σᵢ log pθ(xᵢ)', 'θ̂ = arg maxθ ℓ(θ)'],
    ['statistics', '√n(X̄ₙ−μ)/σ ⇒ 𝒩(0,1)', '√n(X̄ₙ−μ)/σ ⇒ 𝒩(0,1)'],
    ['statistics', 'I(θ) = 𝔼[(∂θ log pθ(X))²]', 'I(θ) = 𝔼[(∂θ log pθ)²]'],
    ['statistics', 'Cov(X) = 𝔼[(X−μ)(X−μ)ᵀ]', 'Cov(X) = 𝔼[(X−μ)(X−μ)ᵀ]'],
    ['calculus', '∫ₐᵇ f′(x) dx = f(b) − f(a)', '∫ₐᵇ f′ = f(b) − f(a)'],
    ['calculus', '∫ u dv = uv − ∫ v du', '∫ u dv = uv − ∫ v du'],
    ['calculus', '∇f = (∂₁f, …, ∂ₙf)ᵀ', '∇f = (∂₁f, …, ∂ₙf)ᵀ'],
    ['calculus', '∫Ω ∇·F dV = ∮∂Ω F·n dS', '∫Ω ∇·F = ∮∂Ω F·n'],
    ['linear-algebra', 'A = UΣVᵀ', 'A = UΣVᵀ'],
    ['linear-algebra', 'A = Aᵀ  ⇒  A = QΛQᵀ', 'A = QΛQᵀ'],
    ['linear-algebra', 'rank(A) + dim ker(A) = n', 'rank(A) + nullity(A) = n'],
    ['linear-algebra', '∇ₓ ½‖Ax−b‖² = Aᵀ(Ax−b)', '∇ₓ ½‖Ax−b‖² = Aᵀ(Ax−b)'],
    ['matrix-analysis', 'tr(AᵀA) = ‖A‖F²', 'tr(AᵀA) = ‖A‖F²'],
    ['matrix-analysis', '‖AB‖₂ ≤ ‖A‖₂ ‖B‖₂', '‖AB‖₂ ≤ ‖A‖₂ ‖B‖₂'],
    ['matrix-analysis', 'ρ(A) ≤ ‖A‖₂', 'ρ(A) ≤ ‖A‖₂'],
    ['matrix-analysis', 'x(t) = exp(tA)x(0)', 'x(t) = exp(tA)x(0)']
  ];
  const font = '"Cambria Math", "STIX Two Math", Cambria, "Times New Roman", serif';
  const terms = ['x²', '∇f', '∂x', '𝔼[X]', 'Σpᵢ', 'λI', 'Aᵀ', 'dx', '∫f', 'σ²', 'p(x)', 'dt'];
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const random = seed => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };
  const mod = (value, period) => ((value % period) + period) % period;
  // Rasterize equations only on resize/theme changes. The compositor moves one
  // periodic strip; there is no canvas animation loop while the sea is idle.
  const water = document.createElement('div');
  water.id = 'formula-water';
  water.setAttribute('aria-hidden', 'true');
  const strip = document.createElement('canvas');
  strip.className = 'formula-water-strip';
  water.append(strip);
  canvas.before(water);
  let width = 0, height = 0, fields = [], time = 0, last = 0, frame = 0;
  let fish = [], leapCount = 0, waterAnimation, seaLevel = 0, amplitude = 0;
  let period = 1280, speed = 24, waterTop = 0, waterHeight = 0;
  let compact = false, resizeTimer;
  const fishSprites = new Map();

  function waveAt(x, depth = 0) {
    const phase = Math.PI * 2 * x / period + depth * .065;
    const size = amplitude * Math.max(.48, 1 - depth * .015);
    return size * (Math.sin(phase) + .23 * Math.sin(phase * 2));
  }

  function surface(field, x) {
    return seaLevel + waveAt(x - time * speed);
  }

  function paintWater() {
    const dark = root.dataset.theme === 'dark';
    const tile = document.createElement('canvas');
    tile.width = period;
    tile.height = waterHeight;
    const ink = tile.getContext('2d');
    const gap = compact ? 19 : 22;
    const rows = Math.ceil((height - seaLevel) / gap) + 4;
    let formulaCount = 0;
    ink.fillStyle = dark ? '#89d5ff' : '#216589';
    ink.textAlign = 'center';
    ink.textBaseline = 'middle';
    for (let row = 0; row < rows; row++) {
      const size = compact ? 10 + random(row) * 1.5 : 12 + random(row) * 3;
      ink.font = 'italic ' + size + 'px ' + font;
      // Fit a complete sequence in one period, including a gap at the seam.
      const segments = [];
      let used = 0, index = 0;
      while (true) {
        const label = formulas[(row * 7 + index * 5) % formulas.length][compact ? 2 : 1];
        const textWidth = ink.measureText(label).width;
        if (used + textWidth + 9 > period && segments.length) break;
        segments.push({ label, width: textWidth });
        used += textWidth + 9;
        index++;
      }
      const spacing = 9 + (period - used) / segments.length;
      let cursor = random(row + 71) * period;
      ink.globalAlpha = (.82 + random(row + 17) * .18) * (row < 2 ? 1 : .78);
      for (const segment of segments) {
        const x = mod(cursor + segment.width / 2, period);
        const y = seaLevel - waterTop + row * gap + waveAt(x, row);
        const slope = (waveAt(x + 2, row) - waveAt(x - 2, row)) / 4;
        // Wrap glyphs across the tile boundary as well as their coordinates.
        for (const copy of [x - period, x, x + period]) {
          if (copy + segment.width / 2 < -8 || copy - segment.width / 2 > period + 8) continue;
          ink.save();
          ink.translate(copy, y);
          ink.rotate(clamp(Math.atan(slope), -.14, .14));
          ink.fillText(segment.label, 0, 0);
          ink.restore();
        }
        if (y < waterHeight + 20) formulaCount++;
        cursor += segment.width + spacing;
      }
    }
    // One CSS pixel per pixel is sufficient for a pale decorative background,
    // avoiding a fourfold pixel/memory cost on high-DPI screens.
    strip.width = Math.ceil(width + period);
    strip.height = waterHeight;
    strip.style.width = strip.width + 'px';
    strip.style.height = waterHeight + 'px';
    const target = strip.getContext('2d');
    for (let x = 0; x < strip.width; x += period) target.drawImage(tile, x, 0);
    canvas.dataset.formulaCount = String(Math.round(formulaCount * width / period));
    canvas.dataset.cacheBuilds = String(Number(canvas.dataset.cacheBuilds || 0) + 1);
    fishSprites.clear();
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width);
    canvas.height = Math.round(height);
    compact = width < 1100;
    period = compact ? 768 : 1280;
    seaLevel = height * (compact ? .65 : .52);
    amplitude = compact ? 13 : clamp(height * .028, 22, 36);
    waterTop = Math.floor(seaLevel - amplitude * 1.3 - 18);
    waterHeight = Math.ceil(height - waterTop);
    water.style.top = waterTop + 'px';
    water.style.height = waterHeight + 'px';
    water.style.opacity = compact ? '.065' : '.24';
    const content = document.getElementById('academic-content')?.getBoundingClientRect();
    const leftWidth = compact ? width * .29 : Math.max(0, (content?.left ?? (width - 800) / 2) - 24);
    const rightStart = compact ? width * .71 : Math.min(width, (content?.right ?? (width + 800) / 2) + 24);
    fields = [{ left: 0, width: leftWidth }, { left: rightStart, width: width - rightStart }]
      .map(field => ({ ...field, compact, seaLevel }));
    // A soft reading veil, never two separately clipped/animated oceans.
    const mask = compact ? 'none' : `linear-gradient(to right, #000 0px, #000 ${Math.max(0, leftWidth - 30)}px,
      #00000030 ${leftWidth + 45}px, #00000030 ${rightStart - 45}px,
      #000 ${Math.min(width, rightStart + 30)}px, #000 100%)`;
    water.style.maskImage = mask;
    water.style.webkitMaskImage = mask;
    fish = [];
    time = 0;
    paintWater();
    waterAnimation?.cancel();
    waterAnimation = strip.animate([
      { transform: `translate3d(${-period}px,0,0)` },
      { transform: 'translate3d(0,0,0)' }
    ], { duration: period / speed * 1000, iterations: Infinity, easing: 'linear' });
    canvas.dataset.renderMode = 'horizontal-formula-ocean';
    canvas.dataset.renderer = 'cached-compositor';
    canvas.dataset.flowDirection = 'left-to-right';
    canvas.dataset.continuity = 'single-world';
    canvas.dataset.waterDrawsPerFrame = '0';
    canvas.dataset.composition = 'formulas-only';
    canvas.dataset.topics = [...new Set(formulas.map(item => item[0]))].join(',');
    canvas.dataset.fieldBounds = JSON.stringify(fields.map(field => ({ left: Math.round(field.left), width: Math.round(field.width), seaLevel: Math.round(seaLevel) })));
    canvas.dataset.fishCount = '0';
    play();
  }

  function insideFish(u, v, progress) {
    const flex = u < -.45 ? Math.sin(progress * Math.PI * 9) * .08 * (-u - .45) : 0;
    v -= flex;
    const body = ((u - .08) / .68) ** 2 + (v / .36) ** 2 <= 1;
    const tail = u >= -.98 && u < -.48 && Math.abs(v) <= (-u - .44) * 1.05;
    const topFin = u > -.20 && u < .22 && v < -.22 && v > -.56 + Math.abs(u + .03) * .95;
    const lowerFin = u > -.13 && u < .20 && v > .22 && v < .49 - Math.abs(u - .02) * .7;
    return body || tail || topFin || lowerFin;
  }

  function spray(field, x, y, age, dark) {
    if (age < 0 || age > .60) return;
    const progress = age / .60;
    pen.fillStyle = dark ? '#a8ddff' : '#216589';
    pen.globalAlpha = (field.compact ? .22 : .44) * (1 - progress);
    pen.font = 'italic 10px ' + font;
    pen.textAlign = 'center';
    for (let index = 0; index < 8; index++) {
      const direction = index % 2 ? 1 : -1;
      const px = x + direction * progress * (18 + index * 7);
      const py = y - Math.sin(progress * Math.PI) * (14 + index * 4);
      pen.fillText(terms[(index + 3) % terms.length], px, py);
    }
  }

  function drawFish(item, dark) {
    const age = item.static ? .80 : time - item.born;
    const progress = clamp(age / item.duration, 0, 1);
    const x = item.x + item.travel * progress;
    const landingY = surface(item.field, item.x + item.travel);
    const y = item.y + (landingY - item.y) * progress
      - 4 * item.jump * progress * (1 - progress) + 10;
    const tangent = clamp(Math.atan2(-4 * item.jump * (1 - 2 * progress), Math.abs(item.travel) + 80), -.62, .62);
    const fade = progress < .82 ? 1 : Math.max(0, (1 - progress) / .18);
    pen.save();
    pen.translate(x, y);
    pen.scale(item.direction, 1);
    pen.rotate(tangent);
    pen.globalAlpha = (item.field.compact ? .42 : .66) * fade;
    const key = Math.round(item.length) + ':' + dark;
    let sprite = fishSprites.get(key);
    if (!sprite) {
      sprite = document.createElement('canvas');
      sprite.width = Math.ceil(item.length + 24);
      sprite.height = Math.ceil(item.length * .70 + 24);
      const ink = sprite.getContext('2d');
      ink.translate(sprite.width / 2, sprite.height / 2);
      ink.fillStyle = dark ? '#a7ddff' : '#216589';
      ink.font = 'italic 8px ' + font;
      ink.textAlign = 'center';
      ink.textBaseline = 'middle';
      for (let row = 0; row <= 9; row++) {
        const v = -.62 + row * .14;
        for (let column = 0; column <= 13; column++) {
          const u = -.98 + column * .14;
          if (insideFish(u, v, 0)) ink.fillText(terms[(row * 3 + column) % terms.length], u * item.length / 2, v * item.length * .47);
        }
      }
      ink.font = 'bold 11px ' + font;
      ink.fillText('0', item.length * .27, -item.length * .045);
      fishSprites.set(key, sprite);
    }
    pen.drawImage(sprite, -sprite.width / 2, -sprite.height / 2);
    pen.restore();
    if (!item.static) {
      spray(item.field, item.x, item.y, age, dark);
      spray(item.field, item.x + item.travel, landingY, age - item.duration * .88, dark);
    }
  }

  function draw() {
    pen.clearRect(0, 0, width, height);
    const dark = root.dataset.theme === 'dark';
    fish = fish.filter(item => item.static || time - item.born < item.duration + .45);
    for (const item of fish) {
      pen.save();
      pen.beginPath();
      pen.rect(item.field.left, 0, item.field.width, height);
      pen.clip();
      drawFish(item, dark);
      pen.restore();
    }
    pen.globalAlpha = 1;
    if (canvas.dataset.fishCount !== String(fish.length)) canvas.dataset.fishCount = String(fish.length);
  }

  function clock() {
    time = Number(waterAnimation?.currentTime || 0) / 1000;
  }

  function animate(now) {
    if (!last || now - last >= 1000 / 30) {
      clock();
      last = now;
      draw();
    }
    if (fish.length) frame = requestAnimationFrame(animate);
    else frame = 0;
  }

  function play() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    const paused = document.hidden || !!document.querySelector('dialog[open]');
    const still = reduced.matches || paused;
    if (still) waterAnimation?.pause();
    else waterAnimation?.play();
    clock();
    canvas.dataset.motion = reduced.matches ? 'reduced' : paused ? 'paused' : 'running';
    draw();
    if (!still && fish.length) frame = requestAnimationFrame(animate);
  }

  addEventListener('pointerdown', event => {
    if (event.button !== 0 || document.querySelector('dialog[open]') ||
      event.target.closest('a,button,input,textarea,select,dialog,.profile,#academic-content,.glass-header,.mountain-footer')) return;
    clock();
    const field = fields.find(item => event.clientX >= item.left && event.clientX <= item.left + item.width);
    if (!field || event.clientY < surface(field, event.clientX) - 18) return;
    const length = clamp(field.width * .30, 90, 175);
    const padding = Math.min(field.width * .30, length * .52 + 8);
    const x = clamp(event.clientX, field.left + padding, field.left + field.width - padding);
    const direction = x < field.left + field.width / 2 ? 1 : -1;
    const end = clamp(x + direction * Math.min(190, field.width * .36),
      field.left + padding, field.left + field.width - padding);
    if (fish.length >= 4) fish.shift();
    const item = { field, x, y: surface(field, x), direction, travel: end - x,
      jump: clamp(height * .12, 74, 155), length, born: time, duration: 1.85,
      seed: leapCount++, static: reduced.matches };
    fish.push(item);
    canvas.dataset.leaps = String(leapCount);
    play();
    if (item.static) setTimeout(() => { fish = fish.filter(other => other !== item); draw(); }, 1000);
  }, { passive: true });
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 120); });
  document.addEventListener('visibilitychange', play);
  reduced.addEventListener('change', () => { fish = []; play(); });
  const observer = new MutationObserver(records => {
    if (records.some(record => record.target === root)) paintWater();
    play();
  });
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  document.querySelectorAll('dialog').forEach(dialog =>
    observer.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
  resize();
})();
