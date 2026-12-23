(() => {
  'use strict';
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const updateThemeButton = () => {
    const dark = root.dataset.theme === 'dark';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#12161c' : '#ffffff';
  };
  if (themeButton) {
    themeButton.hidden = false;
    updateThemeButton();
    themeButton.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('mhz-theme', root.dataset.theme); } catch (_) { /* Storage may be disabled. */ }
      updateThemeButton();
    });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
      try { if (localStorage.getItem('mhz-theme')) return; } catch (_) { return; }
      root.dataset.theme = event.matches ? 'dark' : 'light';
      updateThemeButton();
    });
  }

  document.querySelectorAll('.publication-module').forEach(module => {
    const controls = module.querySelector('.publication-filters');
    const buttons = [...module.querySelectorAll('[data-publication-filter]')];
    const papers = [...module.querySelectorAll('[data-topics]')];
    const status = module.querySelector('[data-filter-status]');
    if (!controls || !papers.length) return;
    controls.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      const filter = button.dataset.publicationFilter;
      let count = 0;
      papers.forEach(paper => {
        const show = filter === 'all' || paper.dataset.topics.split(' ').includes(filter);
        paper.hidden = !show;
        if (show) count++;
      });
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      status.textContent = `${count} ${count === 1 ? 'publication' : 'publications'} shown`;
    }));
  });

  const links = [...document.querySelectorAll('.header-nav [data-section]')];
  const sections = links.map(link => document.getElementById(link.dataset.section)).filter(Boolean);
  if (document.body.classList.contains('is-home') && sections.length) {
    let queued = false;
    const updateNavigation = () => {
      const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let current = sections[0];
      for (const section of sections) if (section.getBoundingClientRect().top <= 160) current = section;
      if (bottom) current = sections[sections.length - 1];
      links.forEach(link => {
        if (link.dataset.section === current.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      queued = false;
    };
    addEventListener('scroll', () => {
      if (!queued) { queued = true; requestAnimationFrame(updateNavigation); }
    }, { passive: true });
    addEventListener('resize', updateNavigation);
    updateNavigation();
  }
})();
