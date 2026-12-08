# Band Factory storefront visual fixes

Updated: 4 December 2026

## What changed

- Header readability: the seasonal garland and ornaments remain visible, but the navigation, logo, hamburger and bag now sit above the decorations. Their light backing surfaces improve contrast on desktop and mobile.
- Mobile header decorations: the garland spans the full 64px header height, with the controls kept on top and readable.
- Homepage hero: desktop campaign photos are fitted to the hero height and aligned to the right instead of being enlarged to fill the entire width. This preserves the portrait images and leaves a darker text area on the left. Mobile retains a full-bleed crop.
- Wholesale: the wholesale hub and Other Products Wholesale catalogue now use the same festive berry, pink and champagne styling. The hairband wholesale hero receives a matching framed seasonal accent.
- Cache refresh: all HTML pages that load `christmas.css` now reference `christmas.css?v=20261204-visual-fixes`.

## Files changed

- `christmas.css`
- HTML pages that load `christmas.css` (version query string updated)
- `VISUAL_FIXES_NOTES.md` (this file)

## Deployment

Upload the contents of this folder to the same website location as the current project, replacing the existing files. Then hard-refresh the website on desktop and mobile. The `christmas.css` version query string was updated so the browser should request the new stylesheet rather than reusing the previous cached copy.
