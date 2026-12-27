(() => {
  'use strict';
  const stage = document.getElementById('jinx-stage');
  const pen = stage?.getContext('2d');
  if (!pen) return;
  const root = document.documentElement;
  const source = new Image();
  const script = document.currentScript;
  let mask, bounds, ready = false;

  // Reuse the standing pose, but render it with the whale's monochrome glyphs.
  // The source sheet stays intact. There is no motion loop or jump interaction.
  function prepare() {
    if (ready) return;
    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 320;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(source, 0, 0, source.naturalWidth / 6, source.naturalHeight,
      0, 0, canvas.width, canvas.height);
    const image = context.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = image.data, w = canvas.width, h = canvas.height;
    const seen = new Uint8Array(w * h);
    let largest = [];
    for (let seed = 0; seed < w * h; seed++) {
      if (seen[seed] || pixels[seed * 4 + 3] < 110) continue;
      const queue = [seed], component = [];
      seen[seed] = 1;
      while (queue.length) {
        const position = queue.pop();
        component.push(position);
        const x = position % w, y = Math.floor(position / w);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy, next = ny * w + nx;
          if (nx < 0 || nx >= w || ny < 0 || ny >= h || seen[next] || pixels[next * 4 + 3] < 110) continue;
          seen[next] = 1;
          queue.push(next);
        }
      }
      if (component.length > largest.length) largest = component;
    }
    const keep = new Uint8Array(w * h);
    let left = w, top = h, right = 0, bottom = 0;
    largest.forEach(position => {
      keep[position] = 1;
      const x = position % w, y = Math.floor(position / w);
      left = Math.min(left, x); right = Math.max(right, x);
      top = Math.min(top, y); bottom = Math.max(bottom, y);
    });
    mask = { pixels, keep, width: w, height: h };
    bounds = { left, top, width: right - left + 1, height: bottom - top + 1 };
    ready = true;
    stage.dataset.spriteReady = 'true';
    stage.dataset.phase = 'fixed';
    stage.dataset.side = 'left';
    stage.dataset.renderMode = 'ascii-watermark';
    draw();
  }

  function draw() {
    const width = stage.clientWidth, height = stage.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    stage.width = Math.round(width * ratio);
    stage.height = Math.round(height * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, width, height);
    if (!ready) return;

    const dark = root.dataset.theme === 'dark';
    const compact = width < 1100;
    const content = document.getElementById('academic-content');
    const margin = Math.max(18, content?.getBoundingClientRect().left || (width - 800) / 2);
    const aspect = bounds.width / bounds.height;
    const figureHeight = compact
      ? Math.min(460, height * .57)
      : Math.min(1040, height * .86, Math.max(480, (margin + 90) / aspect));
    const figureWidth = figureHeight * aspect;
    const left = compact ? -figureWidth * .16 : Math.max(8, Math.min(30, margin * .035));
    const bottom = compact ? 8 : Math.max(18, height * .025);
    const top = height - bottom - figureHeight;
    const size = Math.max(5.5, Math.min(9, figureHeight / 100));
    const stepX = size * .65, stepY = size * .91;
    const opacity = compact ? (dark ? .13 : .14) : (dark ? .24 : .31);
    let count = 0;
    pen.fillStyle = dark ? '#89d5ff' : '#216589';
    pen.font = '600 ' + size + 'px ui-monospace, Menlo, Consolas, monospace';
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    for (let y = stepY / 2; y < figureHeight; y += stepY) {
      const sy = Math.min(mask.height - 1, Math.floor(bounds.top + y / figureHeight * bounds.height));
      for (let x = stepX / 2; x < figureWidth; x += stepX) {
        const sx = Math.min(mask.width - 1, Math.floor(bounds.left + x / figureWidth * bounds.width));
        const position = sy * mask.width + sx;
        if (!mask.keep[position]) continue;
        const i = position * 4;
        const luminance = (mask.pixels[i] * .2126 + mask.pixels[i + 1] * .7152 + mask.pixels[i + 2] * .0722) / 255;
        const set = luminance > .82 ? '●' : luminance > .65 ? '#8' : luminance > .41 ? 'WM8#%&' : luminance > .21 ? 'rxSxo+' : '·:;~';
        const seed = ((sx * 374761393) ^ (sy * 668265263)) >>> 0;
        const glyph = set[seed % set.length];
        const px = left + x;
        // Fade only the part that reaches the main column, preserving legibility.
        const fade = compact
          ? Math.max(.20, Math.min(1, (width * .75 - px) / (width * .30)))
          : Math.max(.06, Math.min(1, (margin + 60 - px) / 110));
        pen.globalAlpha = opacity * (.48 + luminance * .52) * fade;
        pen.fillText(glyph, px, top + y);
        count++;
      }
    }
    pen.globalAlpha = 1;
    stage.dataset.glyphs = String(count);
    stage.dataset.figureBounds = JSON.stringify({
      left: Math.round(left), top: Math.round(top),
      width: Math.round(figureWidth), height: Math.round(figureHeight), bottom: Math.round(bottom)
    });
  }

  source.onload = prepare;
  source.onerror = () => { stage.hidden = true; };
  source.src = new URL('sprites/jinx-jump.png', script.src).href;
  addEventListener('resize', draw);
  new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  draw();
})();
