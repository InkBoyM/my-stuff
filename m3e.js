(function () {
  var scriptEl = document.currentScript;
  var root = (scriptEl && scriptEl.getAttribute('data-root')) || '';
  var isFile = location.protocol === 'file:';

  function urlFor(target) {
    if (isFile) {
      if (target === 'home') return root + 'index.html';
      if (target === 'projects') return root + 'projects/index.html';
      if (target === 'uses') return root + 'uses/index.html';
      if (target === 'random') return root + 'random-stuff.html';
      if (target === 'info') return root + 'info/index.html';
    }
    if (target === 'home') return '/';
    if (target === 'projects') return '/projects/';
    if (target === 'uses') return '/uses/';
    if (target === 'random') return '/random-stuff';
    if (target === 'info') return '/info/';
    return '/';
  }

  function detectPage() {
    var p = location.pathname.toLowerCase();
    if (p.indexOf('/projects') !== -1) return 'projects';
    if (p.indexOf('/uses') !== -1) return 'uses';
    if (p.indexOf('/random-stuff') !== -1) return 'random';
    if (p.indexOf('/info') !== -1) return 'info';
    if (p === '/' || p.endsWith('/index.html') && p.indexOf('/projects/') === -1 && p.indexOf('/uses/') === -1 && p.indexOf('/info/') === -1) return 'home';
    return 'other';
  }

  var page = detectPage();
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var socials = document.createElement('div');
  socials.className = 'm3e-socials';

  var xLink = document.getElementById('x-link');
  if (!xLink) {
    xLink = document.createElement('a');
    xLink.id = 'x-link';
    xLink.href = 'https://x.com/inkboym';
    xLink.target = '_blank';
    xLink.rel = 'noopener noreferrer';
    xLink.setAttribute('aria-label', 'X (Twitter)');
    xLink.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
  }
  socials.appendChild(xLink);

  var ghLink = document.getElementById('gh-link');
  if (!ghLink) {
    ghLink = document.createElement('a');
    ghLink.id = 'gh-link';
    ghLink.href = 'https://github.com/InkBoyM';
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    ghLink.setAttribute('aria-label', 'GitHub');
    ghLink.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.13-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>';
  }
  socials.appendChild(ghLink);
  document.body.appendChild(socials);

  var infoBtn = document.createElement('a');
  infoBtn.id = 'm3e-info-btn';
  infoBtn.href = urlFor('info');
  infoBtn.setAttribute('aria-label', 'Info');
  infoBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>';
  document.body.appendChild(infoBtn);

  var scrim = document.createElement('div');
  scrim.className = 'm3e-scrim';
  document.body.appendChild(scrim);

  var menu = document.createElement('div');
  menu.className = 'm3e-menu';
  menu.id = 'm3e-menu';
  menu.setAttribute('aria-hidden', 'true');

  var menuItems = [
    {
      key: 'info',
      label: 'Info',
      href: urlFor('info'),
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>'
    },
    {
      key: 'uses',
      label: 'Uses',
      href: urlFor('uses'),
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>'
    },
    {
      key: 'random',
      label: 'Other stuff',
      href: urlFor('random'),
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'
    }
  ];

  menuItems.forEach(function (item) {
    var a = document.createElement('a');
    a.className = 'm3e-menu-item' + (page === item.key ? ' m3e-active' : '');
    a.href = item.href;
    a.innerHTML = item.icon + '<span>' + item.label + '</span>';
    menu.appendChild(a);
  });
  document.body.appendChild(menu);

  var dock = document.createElement('div');
  dock.className = 'm3e-dock';
  dock.setAttribute('role', 'navigation');
  dock.setAttribute('aria-label', 'Mobile navigation');

  var pill = document.createElement('div');
  pill.className = 'm3e-pill';

  var indicator = document.createElement('div');
  indicator.className = 'm3e-indicator';
  var currentPos = page === 'projects' ? 52 : 0;
  indicator.style.setProperty('--m3e-x', currentPos + 'px');
  indicator.style.setProperty('--m3e-from', currentPos + 'px');
  if (page !== 'home' && page !== 'projects') {
    indicator.classList.add('m3e-hidden');
  }
  pill.appendChild(indicator);

  var homeLink = document.createElement('a');
  homeLink.className = 'm3e-pill-link' + (page === 'home' ? ' m3e-active' : '');
  homeLink.href = urlFor('home');
  homeLink.setAttribute('aria-label', 'Home');
  homeLink.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/></svg>';

  var projLink = document.createElement('a');
  projLink.className = 'm3e-pill-link' + (page === 'projects' ? ' m3e-active' : '');
  projLink.href = urlFor('projects');
  projLink.setAttribute('aria-label', 'Projects');
  projLink.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>';

  pill.appendChild(homeLink);
  pill.appendChild(projLink);

  function bindPillLink(link, targetKey, targetPos) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (reducedMotion) return;
      e.preventDefault();
      var fromPos = indicator.classList.contains('m3e-hidden') ? targetPos : currentPos;
      indicator.classList.remove('m3e-hidden');
      indicator.classList.remove('m3e-sliding');
      indicator.style.setProperty('--m3e-from', fromPos + 'px');
      indicator.style.setProperty('--m3e-x', targetPos + 'px');
      void indicator.offsetWidth;
      indicator.classList.add('m3e-sliding');
      currentPos = targetPos;
      homeLink.classList.toggle('m3e-active', targetKey === 'home');
      projLink.classList.toggle('m3e-active', targetKey === 'projects');
      var dest = link.href;
      if (page === targetKey) return;
      setTimeout(function () {
        location.href = dest;
      }, 240);
    });
  }

  bindPillLink(homeLink, 'home', 0);
  bindPillLink(projLink, 'projects', 52);

  var menuBtn = document.createElement('button');
  menuBtn.type = 'button';
  menuBtn.className = 'm3e-menu-btn';
  menuBtn.setAttribute('aria-label', 'Menu');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-controls', 'm3e-menu');
  menuBtn.innerHTML = '<span class="m3e-hamburger" aria-hidden="true"><span class="m3e-bar m3e-bar-1"></span><span class="m3e-bar m3e-bar-2"></span><span class="m3e-bar m3e-bar-3"></span></span>';

  function setMenuExpanded(expanded) {
    menuBtn.classList.toggle('m3e-expanded', expanded);
    menu.classList.toggle('m3e-expanded', expanded);
    scrim.classList.toggle('m3e-expanded', expanded);
    menuBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    menu.setAttribute('aria-hidden', expanded ? 'false' : 'true');
  }

  menuBtn.addEventListener('click', function () {
    setMenuExpanded(!menuBtn.classList.contains('m3e-expanded'));
  });

  scrim.addEventListener('click', function () {
    setMenuExpanded(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuBtn.classList.contains('m3e-expanded')) {
      setMenuExpanded(false);
    }
  });

  dock.appendChild(pill);
  dock.appendChild(menuBtn);
  document.body.appendChild(dock);

  var ogSwitch = document.getElementById('m3e-og-switch');
  if (ogSwitch) {
    ogSwitch.checked = document.documentElement.classList.contains('m3e-og');
    ogSwitch.addEventListener('change', function () {
      var useOg = ogSwitch.checked;
      document.documentElement.classList.toggle('m3e-og', useOg);
      try {
        localStorage.setItem('site-style', useOg ? 'og' : 'm3e');
      } catch (e) {}
    });
  }

  var copyButtons = document.querySelectorAll('[data-m3e-copy]');
  copyButtons.forEach(function (btn) {
    var defaultLabel = btn.textContent;
    var timer = null;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-m3e-copy');
      function done() {
        btn.textContent = 'Copied!';
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.textContent = defaultLabel;
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          fallbackCopy(text, done);
        });
      } else {
        fallbackCopy(text, done);
      }
    });
  });

  function fallbackCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      cb();
    } catch (e) {}
    document.body.removeChild(ta);
  }
})();
