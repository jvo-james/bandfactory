# Hardcoded catalogue update (2026-12-01)

- `catalog.js` now includes all 79 catalogue records that were not marked deleted in the supplied Firestore export, plus all 6 visible categories. Of those 79, 20 were already represented in the old hardcoded defaults (the separately managed Spandex Tube Top is not part of the active catalogue); 59 active product records are newly hardcoded.
- The 12 catalogue records marked `deleted: true` were intentionally not restored. `Spandex Tube Top` remains on its separate page and its fallback data is in `tube-top.js`.
- The storefront and Admin Studio still read Firestore for live stock/admin updates. The local defaults allow catalogue pages to render without a successful catalogue read, and Cloudinary URLs are removed from product, category, smooth-palette and Admin previews.
- Products without a matching local photo use category-specific local placeholders. The supplied export contains image URLs, not the original image files, so those photographs must be recovered from a backup or supplied again before accurate local photos can be mapped.
- This catalogue update does not replace the Admin image uploader, which still uses the Cloudinary upload flow.
