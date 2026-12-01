/* Seasonal accents for Band Factory. Decorations stay light and accessible. */
(() => {
  const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const addAnnouncement = () => {
    if (document.querySelector('.bf-christmas-banner')) return;
    const body = document.body;
    if (!body) return;

    const isAdmin = body.classList.contains('admin-body');
    const isAdminLogin = /admin-login\.html$/i.test(location.pathname);
    const isHome = body.classList.contains('home-page');
    const banner = document.createElement('aside');
    banner.className = 'bf-christmas-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Band Factory Christmas announcement');

    const copy = document.createElement('div');
    copy.className = 'bf-banner-copy';
    const title = document.createElement('strong');
    title.textContent = isAdmin ? 'Christmas storefront' : 'Christmas is here';
    const message = document.createElement('span');
    message.textContent = isAdmin
      ? 'Your festive storefront styling is live. Preview the shop whenever you are ready.'
      : isAdminLogin
        ? 'Merry Christmas from Band Factory. Wishing you a season full of joy.'
        : 'Find something special for someone you love.';
    copy.append(title, message);
    banner.append(copy);

    if (!isAdmin && !isAdminLogin) {
      const mark = document.createElement('span');
      mark.className = 'bf-banner-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '✦';
      banner.insertBefore(mark, copy);

      const link = document.createElement('a');
      link.className = 'bf-banner-link';
      link.href = isHome ? '#christmas-shop' : 'index.html#christmas-shop';
      link.textContent = 'Shop Christmas';
      banner.append(link);
    } else if (isAdmin) {
      const link = document.createElement('a');
      link.className = 'bf-banner-link';
      link.href = 'index.html#christmas-shop';
      link.textContent = 'Preview storefront';
      banner.append(link);
    }

    body.insertBefore(banner, body.firstChild);
  };

  const addHeroSparkles = () => {
    const body = document.body;
    const hero = document.querySelector('.bf-holiday-home .hero-slider');
    if (!body?.classList.contains('home-page') || !hero || prefersReducedMotion()) return;
    if (hero.querySelector('.bf-hero-sparkles')) return;

    const layer = document.createElement('div');
    layer.className = 'bf-hero-sparkles';
    layer.setAttribute('aria-hidden', 'true');
    const sparkles = [
      { top: '21%', left: '8%', size: '10px', duration: '3.6s', delay: '-1.2s' },
      { top: '32%', left: '44%', size: '8px', duration: '4.2s', delay: '-2s' },
      { top: '13%', left: '76%', size: '11px', duration: '3.9s', delay: '-.4s' },
      { top: '55%', left: '91%', size: '9px', duration: '4.6s', delay: '-2.8s' },
      { top: '68%', left: '13%', size: '7px', duration: '4.1s', delay: '-1.8s' }
    ];
    sparkles.forEach((item, index) => {
      const sparkle = document.createElement('span');
      sparkle.className = 'bf-hero-sparkle';
      sparkle.textContent = index % 2 ? '✧' : '✦';
      sparkle.style.setProperty('--sparkle-top', item.top);
      sparkle.style.setProperty('--sparkle-left', item.left);
      sparkle.style.setProperty('--sparkle-size', item.size);
      sparkle.style.setProperty('--sparkle-duration', item.duration);
      sparkle.style.setProperty('--sparkle-delay', item.delay);
      layer.append(sparkle);
    });
    hero.append(layer);
  };

  const boot = () => {
    if (!document.body) return;
    document.body.classList.add('bf-christmas-season');
    if (document.body.classList.contains('home-page')) document.body.classList.add('bf-holiday-home');
    addAnnouncement();
    addHeroSparkles();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
