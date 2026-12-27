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
  let width = 0, height = 0, fields = [], time = 0, last = 0, frame = 0;
  let fish = [], leapCount = 0;

  function wave(field, x, depth = 0) {
    const wavelength = Math.max(320, field.width * 1.15);
    const k = Math.PI * 2 / wavelength;
    const amplitude = field.amplitude * Math.max(.48, 1 - depth * .015);
    const phase = k * x - time * .38 + field.side * 1.8 + depth * .065;
    return amplitude * Math.sin(phase)
      + amplitude * .23 * Math.sin(phase * .47 + time * .13);
  }

  function surface(field, x) {
    return field.seaLevel + wave(field, x - field.left);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    const content = document.getElementById('academic-content')?.getBoundingClientRect();
    const compact = width < 1100;
    const leftWidth = compact ? width * .29 : Math.max(0, (content?.left ?? (width - 800) / 2) - 24);
    const rightStart = compact ? width * .71 : Math.min(width, (content?.right ?? (width + 800) / 2) + 24);
    fields = [{ left: 0, width: leftWidth, side: 0 },
      { left: rightStart, width: width - rightStart, side: 1 }].map(field => {
      const seaLevel = height * (compact ? .65 : .52);
      const gap = compact ? 19 : 22;
      const rows = Math.ceil((height - seaLevel) / gap) + 4;
      const lines = [];
      for (let row = 0; row < rows; row++) {
        const size = compact ? 10 + random(row + field.side * 23) * 1.5 : 12 + random(row + field.side * 23) * 3;
        pen.font = 'italic ' + size + 'px ' + font;
        const segments = [];
        let length = 0, index = 0;
        const period = Math.max(1200, field.width * 2 + 400);
        while (length < period) {
          const formula = formulas[(row * 7 + index * 5 + field.side * 11) % formulas.length];
          const label = formula[field.width < 360 ? 2 : 1];
          const textWidth = pen.measureText(label).width;
          segments.push({ text: label, width: textWidth, advance: textWidth + 9 });
          length += textWidth + 9;
          index++;
        }
        lines.push({ row, size, y: seaLevel + row * gap, segments, length,
          speed: (field.side ? -1 : 1) * (14 + random(row + 91) * 10),
          offset: random(row + field.side * 71) * length });
      }
      return { ...field, compact, seaLevel, amplitude: compact ? 13 : clamp(height * .028, 22, 36), lines };
    });
    fish = [];
    canvas.dataset.renderMode = 'horizontal-formula-ocean';
    canvas.dataset.flowDirection = 'horizontal';
    canvas.dataset.composition = 'formulas-only';
    canvas.dataset.topics = [...new Set(formulas.map(item => item[0]))].join(',');
    canvas.dataset.fieldBounds = JSON.stringify(fields.map(field => ({ left: Math.round(field.left), width: Math.round(field.width), seaLevel: Math.round(field.seaLevel) })));
    canvas.dataset.fishCount = '0';
    draw();
  }

  function drawWater(field, dark) {
    pen.fillStyle = dark ? '#89d5ff' : '#216589';
    let visible = 0;
    for (const line of field.lines) {
      pen.font = 'italic ' + line.size + 'px ' + font;
      pen.textAlign = 'center';
      pen.textBaseline = 'middle';
      const shift = mod(time * line.speed + line.offset, line.length);
      let cursor = -shift, index = 0;
      while (cursor < field.width + 280) {
        const segment = line.segments[index % line.segments.length];
        const x = cursor + segment.width / 2;
        if (cursor + segment.width > -15 && cursor < field.width + 15) {
          const y = line.y + wave(field, x, line.row);
          if (y > -25 && y < height + 25) {
            const slope = (wave(field, x + 2, line.row) - wave(field, x - 2, line.row)) / 4;
            pen.globalAlpha = field.compact ? .070 : (.17 + random(line.row + field.side * 17) * .09)
              * (line.row < 2 ? 1 : .78);
            pen.save();
            pen.translate(field.left + x, y);
            pen.rotate(clamp(Math.atan(slope), -.14, .14));
            pen.fillText(segment.text, 0, 0);
            pen.restore();
            visible++;
          }
        }
        cursor += segment.advance;
        index++;
      }
    }
    return visible;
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
    pen.fillStyle = dark ? '#a7ddff' : '#216589';
    pen.globalAlpha = (item.field.compact ? .42 : .66) * fade;
    pen.font = 'italic 8px ' + font;
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    let count = 0;
    for (let row = 0; row <= 9; row++) {
      const v = -.62 + row * .14;
      for (let column = 0; column <= 13; column++) {
        const u = -.98 + column * .14;
        if (!insideFish(u, v, progress)) continue;
        pen.fillText(terms[(row * 3 + column + item.seed) % terms.length], u * item.length / 2, v * item.length * .47);
        count++;
      }
    }
    // The eye is the mathematical constant zero, not a separate graphic.
    pen.font = 'bold 11px ' + font;
    pen.fillText('0', item.length * .27, -item.length * .045);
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
    let count = 0;
    for (const field of fields) {
      if (field.width <= 0) continue;
      pen.save();
      pen.beginPath();
      pen.rect(field.left, 0, field.width, height);
      pen.clip();
      count += drawWater(field, dark);
      fish.filter(item => item.field === field).forEach(item => drawFish(item, dark));
      pen.restore();
    }
    pen.globalAlpha = 1;
    if (canvas.dataset.formulaCount !== String(count)) canvas.dataset.formulaCount = String(count);
    if (canvas.dataset.fishCount !== String(fish.length)) canvas.dataset.fishCount = String(fish.length);
  }

  function animate(now) {
    if (!last || now - last >= 1000 / 25) {
      if (last) time += (now - last) / 1000;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }

  function play() {
    cancelAnimationFrame(frame);
    last = 0;
    draw();
    const paused = document.hidden || !!document.querySelector('dialog[open]');
    canvas.dataset.motion = reduced.matches ? 'reduced' : paused ? 'paused' : 'running';
    if (!paused && !reduced.matches) frame = requestAnimationFrame(animate);
  }

  addEventListener('pointerdown', event => {
    if (event.button !== 0 || document.querySelector('dialog[open]') ||
      event.target.closest('a,button,input,textarea,select,dialog,.profile,#academic-content,.glass-header,.mountain-footer')) return;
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
    draw();
    if (item.static) setTimeout(() => { fish = fish.filter(other => other !== item); draw(); }, 1000);
  }, { passive: true });
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', play);
  reduced.addEventListener('change', play);
  const observer = new MutationObserver(play);
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  document.querySelectorAll('dialog').forEach(dialog =>
    observer.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
  resize();
  play();
})();
