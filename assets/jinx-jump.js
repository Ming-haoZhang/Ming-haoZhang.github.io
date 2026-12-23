(() => {
  'use strict';
  const stage = document.getElementById('jinx-stage');
  const context = stage?.getContext('2d');
  if (!context) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const sheet = new Image();
  // Resolve relative to this script so the sprite also works under a site base path.
  const script = document.currentScript;
  sheet.src = new URL('sprites/jinx-jump.png', script.src).href;
  const frames = [];
  const legDuration = 8.4;
  let width = 0, height = 0, ratio = 1, clock = 0, last = 0, frameRequest = 0;
  let cacheWidth = 0, cacheHeight = 0, baseline = 0, prepared = false;

  // Generated sheets can contain a few detached pixels from the adjacent cell.
  // Keep the character's connected silhouette without modifying the source PNG.
  function isolateCharacter(pen, w, h) {
    const image = pen.getImageData(0, 0, w, h);
    const pixels = image.data;
    const seen = new Uint8Array(w * h);
    let largest = [];
    for (let seed = 0; seed < w * h; seed++) {
      if (seen[seed] || pixels[seed * 4 + 3] < 96) continue;
      const queue = [seed], component = [];
      seen[seed] = 1;
      while (queue.length) {
        const position = queue.pop();
        component.push(position);
        const x = position % w, y = Math.floor(position / w);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy, next = ny * w + nx;
          if (nx < 0 || nx >= w || ny < 0 || ny >= h || seen[next] || pixels[next * 4 + 3] < 96) continue;
          seen[next] = 1;
          queue.push(next);
        }
      }
      if (component.length > largest.length) largest = component;
    }
    const keep = new Uint8Array(w * h);
    largest.forEach(position => { keep[position] = 1; });
    for (let position = 0; position < keep.length; position++)
      if (!keep[position]) pixels[position * 4 + 3] = 0;
    pen.putImageData(image, 0, 0);
  }

  function prepareFrames() {
    if (prepared) return;
    prepared = true;
    const cellWidth = sheet.naturalWidth / 6;
    cacheWidth = Math.round(cellWidth / 5);
    cacheHeight = Math.round(sheet.naturalHeight / 5);
    // All six poses use one scale and the same floor: they never stretch or swim.
    baseline = Math.round(cacheHeight * 643 / 724);
    for (let index = 0; index < 6; index++) {
      const cell = document.createElement('canvas');
      cell.width = cacheWidth;
      cell.height = cacheHeight;
      const pen = cell.getContext('2d');
      pen.imageSmoothingEnabled = false;
      pen.drawImage(sheet, index * cellWidth, 0, cellWidth, sheet.naturalHeight,
        0, 0, cacheWidth, cacheHeight);
      isolateCharacter(pen, cacheWidth, cacheHeight);
      frames.push(cell);
    }
    stage.dataset.spriteReady = 'true';
    resize();
    play();
  }

  function resize() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    ratio = Math.min(devicePixelRatio || 1, 2);
    stage.width = Math.round(width * ratio);
    stage.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.imageSmoothingEnabled = false;
    draw();
  }

  function pose() {
    const leg = Math.floor(clock / legDuration);
    const time = clock % legDuration;
    const leftToRight = leg % 2 === 0;
    const compact = width < 1100;
    const gutter = Math.max(0, (width - 800) / 2);
    const unit = compact ? .95 : Math.min(2, Math.max(1.2, gutter * .6 / cacheWidth));
    const half = cacheWidth * unit / 2;
    const inset = compact ? half + 12 : Math.max(half + 12, gutter * .48);
    const left = inset;
    const right = Math.max(left, width - inset);
    const start = leftToRight ? left : right;
    const end = leftToRight ? right : left;
    const floor = compact ? height - 12 : height * .70;
    const arc = compact ? Math.min(92, height * .12) : Math.min(230, height * .26);
    let x = start, y = floor, index = 0, phase = 'idle', landing = 0;
    if (!reducedMotion.matches) {
      if (time >= 4 && time < 4.32) {
        index = 1;
        phase = 'anticipation';
      } else if (time >= 4.32 && time < 5.92) {
        const progress = (time - 4.32) / 1.6;
        x = start + (end - start) * progress;
        y = floor - 4 * arc * progress * (1 - progress);
        index = progress < .18 ? 2 : progress < .72 ? 3 : 4;
        phase = 'jump';
      } else if (time >= 5.92 && time < 6.35) {
        x = end;
        index = 5;
        landing = (time - 5.92) / .43;
        phase = 'landing';
      } else if (time >= 6.35) {
        x = end;
      }
    }
    // Keep the character clear in the margins, faint behind the academic text.
    const edge = Math.min(x, width - x);
    const marginVisibility = Math.max(0, Math.min(1, (gutter + 40 - edge) / 100));
    const opacity = compact ? .24 : .16 + .70 * marginVisibility;
    return { x, y, index, phase, landing, unit, opacity, facing: leftToRight ? 1 : -1 };
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    if (!frames.length || !width || !height) return;
    const state = pose();
    if (stage.dataset.phase !== state.phase) stage.dataset.phase = state.phase;
    stage.dataset.side = state.x < width / 2 ? 'left' : 'right';
    context.save();
    context.globalAlpha = state.opacity;
    context.translate(Math.round(state.x), Math.round(state.y));
    context.scale(state.facing, 1);
    context.imageSmoothingEnabled = false;
    context.drawImage(frames[state.index], -Math.round(cacheWidth * state.unit / 2),
      -Math.round(baseline * state.unit), Math.round(cacheWidth * state.unit),
      Math.round(cacheHeight * state.unit));
    context.restore();
    if (state.phase === 'landing' && !reducedMotion.matches) {
      context.globalAlpha = state.opacity * (1 - state.landing);
      for (let n = 0; n < 6; n++) {
        context.fillStyle = n % 2 ? '#14badd' : '#df63b2';
        const direction = n % 2 ? 1 : -1;
        const x = state.x + direction * (8 + state.landing * (18 + n * 5));
        const y = state.y - Math.sin(state.landing * Math.PI) * (5 + n * 2);
        context.fillRect(Math.round(x), Math.round(y), 3, 3);
      }
    }
    context.globalAlpha = 1;
  }

  function animate(now) {
    if (!last || now - last >= 1000 / 25) {
      if (last) clock += Math.min(.10, (now - last) / 1000);
      last = now;
      draw();
    }
    frameRequest = requestAnimationFrame(animate);
  }

  function play() {
    cancelAnimationFrame(frameRequest);
    last = 0;
    if (!frames.length) return;
    draw();
    if (!document.hidden && !document.querySelector('dialog[open]') && !reducedMotion.matches)
      frameRequest = requestAnimationFrame(animate);
  }

  sheet.onload = prepareFrames;
  sheet.onerror = () => { stage.hidden = true; };
  if (sheet.complete && sheet.naturalWidth) prepareFrames();
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', play);
  reducedMotion.addEventListener('change', play);
  const observer = new MutationObserver(play);
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  document.querySelectorAll('dialog').forEach(dialog =>
    observer.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
  addEventListener('pointerdown', event => {
    if (reducedMotion.matches || event.button !== 0 || event.target.closest('a,button,dialog,input,select,textarea')) return;
    const margin = Math.max(0, (width - 800) / 2);
    if (event.clientX > margin && event.clientX < width - margin) return;
    clock = Math.floor(clock / legDuration) * legDuration + 4;
    play();
  }, { passive: true });
})();
