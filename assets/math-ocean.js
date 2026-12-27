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
  const symbols = ['∇', '∂', '∫', 'Σ', 'λ', 'α', 'β', 'θ', '𝔼', 'π', 'Ω'];
  const font = '"Cambria Math", "STIX Two Math", Cambria, "Times New Roman", serif';
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const random = seed => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };
  const mod = (value, period) => ((value % period) + period) % period;
  let width = 0, height = 0, fields = [], time = 0, last = 0, frame = 0;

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
      const lanes = field.width > 580 ? 2 : 1;
      const rows = Math.max(6, Math.ceil(height / (compact ? 125 : 103)));
      const items = [];
      for (let lane = 0; lane < lanes; lane++) for (let row = 0; row < rows; row++) {
        const seed = row + lane * 47 + field.side * 139;
        const formula = formulas[(row * 5 + lane * 11 + field.side * 7) % formulas.length];
        items.push({ formula, lane, row, seed, depth: random(seed + 4),
          speed: 4 + random(seed + 8) * 7, phase: random(seed + 13) * Math.PI * 2 });
      }
      return { ...field, compact, lanes, rows, items };
    });
    canvas.dataset.renderMode = 'formula-ocean';
    canvas.dataset.formulaCount = String(fields.reduce((sum, field) => sum + field.items.length, 0));
    canvas.dataset.topics = [...new Set(formulas.map(item => item[0]))].join(',');
    canvas.dataset.fieldBounds = JSON.stringify(fields.map(field => ({ left: Math.round(field.left), width: Math.round(field.width) })));
    draw();
  }

  function drawField(field, dark) {
    if (field.width <= 0) return;
    const { left, width: extent, compact, lanes, rows, side } = field;
    pen.save();
    pen.beginPath();
    pen.rect(left, 0, extent, height);
    pen.clip();
    pen.fillStyle = dark ? '#89d5ff' : '#216589';

    // Sparse mathematical symbols trace gently bending currents, like sea foam.
    const strands = compact ? 2 : Math.min(5, Math.max(2, Math.floor(extent / 120)));
    for (let strand = 0; strand < strands; strand++) {
      const phase = strand * 1.9 + side * 2.4;
      for (let row = 0; row < Math.ceil(height / 22) + 5; row++) {
        const y = mod(row * 22 + time * (side ? 3 : -3) + phase * 17, height + 80) - 40;
        const x = left + extent * (.14 + .72 * (strand + .5) / strands)
          + Math.sin(y / height * 5.6 + time * .10 + phase) * Math.min(40, extent * .10);
        pen.globalAlpha = compact ? .035 : .065;
        if (row % 6 === 0) {
          pen.font = 'italic ' + (compact ? 10 : 12) + 'px ' + font;
          pen.fillText(symbols[(row + strand * 3 + side * 5) % symbols.length], x, y);
        } else {
          pen.fillRect(Math.round(x), Math.round(y), 1, 1);
        }
      }
    }

    for (const item of field.items) {
      const laneWidth = extent / lanes;
      const pad = 72;
      const period = height + pad * 2;
      const direction = side ? 1 : -1;
      const y = mod((item.row + .5) / rows * period + item.lane * 43
        + direction * time * item.speed, period) - pad;
      const center = left + laneWidth * (item.lane + .5);
      const x = center + Math.sin(y / height * 5.1 + time * .12 + item.phase)
        * Math.min(30, laneWidth * .08);
      let size = compact ? 11 + item.depth * 2 : 15 + item.depth * 7;
      let text = item.formula[laneWidth < 340 ? 2 : 1];
      pen.font = 'italic ' + size + 'px ' + font;
      const maxWidth = Math.max(70, laneWidth - (compact ? 7 : 30));
      const measured = pen.measureText(text).width;
      if (measured > maxWidth) size *= maxWidth / measured;
      size = Math.max(compact ? 8.5 : 11, size);
      pen.font = 'italic ' + size + 'px ' + font;
      const fade = clamp(Math.min(y + 30, height + 30 - y) / 90, 0, 1);
      pen.globalAlpha = (compact ? .055 : .115 + item.depth * .10) * fade;
      pen.save();
      pen.translate(x, y);
      pen.rotate(Math.sin(time * .10 + item.phase) * .055);
      pen.textAlign = 'center';
      pen.textBaseline = 'middle';
      pen.fillText(text, 0, 0, maxWidth);
      pen.restore();
    }
    pen.restore();
  }

  function draw() {
    pen.clearRect(0, 0, width, height);
    const dark = root.dataset.theme === 'dark';
    fields.forEach(field => drawField(field, dark));
    pen.globalAlpha = 1;
  }

  function animate(now) {
    if (!last || now - last >= 1000 / 25) {
      if (last) time += Math.min(.10, (now - last) / 1000);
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
