/* The Set — Christmas season layer. All decorative cut-outs have transparent backgrounds. */
(() => {
  'use strict';

  const ASSET_ROOT = 'images/christmas';

  const image = (className, file, alt = '') => {
    const node = document.createElement('img');
    node.className = className;
    node.src = `${ASSET_ROOT}/${file}`;
    node.alt = alt;
    node.setAttribute('aria-hidden', 'true');
    node.decoding = 'async';
    node.draggable = false;
    node.addEventListener('error', () => node.remove(), { once: true });
    return node;
  };

  const addSnow = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (document.querySelector('.set-xmas-snow')) return;

    const layer = document.createElement('div');
    layer.className = 'set-xmas-snow';
    layer.setAttribute('aria-hidden', 'true');

    const count = window.matchMedia?.('(max-width: 700px)').matches ? 26 : 52;
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement('span');
      flake.className = 'set-xmas-snowflake';
      flake.style.setProperty('--snow-left', `${(i * 31.7 + 8.5) % 100}%`);
      flake.style.setProperty('--snow-size', `${2 + (i % 4) * 1.15}px`);
      flake.style.setProperty('--snow-duration', `${12 + (i % 9) * 1.7}s`);
      flake.style.setProperty('--snow-delay', `${-((i * 1.91) % 18)}s`);
      flake.style.setProperty('--snow-drift', `${(i % 2 ? 1 : -1) * (12 + (i % 6) * 5)}px`);
      flake.style.setProperty('--snow-opacity', `${0.24 + (i % 5) * 0.11}`);
      layer.appendChild(flake);
    }
    document.body.appendChild(layer);
  };

  const dressHeader = () => {
    const header = document.querySelector('.site-header');
    if (!header) return;

    header.classList.add('set-xmas-header');

    const announcement = header.querySelector('.announcement p');
    if (announcement) {
      announcement.textContent = 'HALF-PRICE CHRISTMAS SALE  ·  PIECES FROM $20  ·  EVERY PIECE 50% OFF';
    }

    const nav = header.querySelector('.desktop-nav');
    if (nav && !nav.querySelector('[data-xmas-gifts-link]')) {
      const link = document.createElement('a');
      link.className = 'nav-link set-xmas-nav-link';
      link.href = 'shop.html?category=gifts';
      link.textContent = 'Gifts';
      link.dataset.xmasGiftsLink = 'true';
      nav.appendChild(link);
    }

    if (!header.querySelector('.set-xmas-header-garland')) {
      header.prepend(image('set-xmas-header-garland', 'garland.svg'));
    }
    if (!header.querySelector('.set-xmas-header-baubles-left')) {
      header.append(
        image('set-xmas-header-baubles set-xmas-header-baubles-left', 'ornaments.svg'),
        image('set-xmas-header-baubles set-xmas-header-baubles-right', 'ornaments.svg'),
        image('set-xmas-header-bells', 'bells.svg')
      );
    }
  };

  const dressHome = () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    hero.classList.add('set-xmas-hero');
    if (!hero.querySelector('.set-xmas-hero-holly')) {
      hero.append(
        image('set-xmas-hero-holly', 'holly.svg'),
        image('set-xmas-hero-ornaments', 'ornaments.svg')
      );
    }
  };

  const dressShop = () => {
    const banner = document.querySelector('.set-xmas-shop-banner');
    if (banner) banner.classList.add('set-xmas-shop-banner--ready');
  };

  const dressProduct = () => {
    const panel = document.querySelector('.purchase-panel');
    const price = panel?.querySelector('.set-xmas-product-price');
    if (!panel || !price || panel.querySelector('.set-xmas-gift-note')) return;

    const note = document.createElement('div');
    note.className = 'set-xmas-gift-note';
    note.innerHTML = '<span class="set-xmas-gift-note__seal">GIFT<br>READY</span><p><strong>A lovely one to unwrap.</strong><span>Christmas prices are already included. No code needed.</span></p>';
    price.insertAdjacentElement('afterend', note);
  };

  const dressFooter = () => {
    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    footer.classList.add('set-xmas-footer');
    if (!footer.querySelector('.set-xmas-footer-holly-left')) {
      footer.append(
        image('set-xmas-footer-holly set-xmas-footer-holly-left', 'holly.svg'),
        image('set-xmas-footer-holly set-xmas-footer-holly-right', 'holly.svg')
      );
    }
  };

  const boot = () => {
    const body = document.body;
    if (!body || body.classList.contains('admin-body')) return;
    if (body.classList.contains('set-xmas-ready')) return;

    body.classList.add('set-christmas', 'set-xmas-ready');

    dressHeader();
    dressHome();
    dressShop();
    dressProduct();
    dressFooter();
    addSnow();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
