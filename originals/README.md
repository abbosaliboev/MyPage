# Original portfolio media

This folder preserves the unmodified source images and documents. It is tracked
in Git but is outside `public/` and `src/`, so Create React App does not include
these files in the deployed site. Paths inside `src/` and `public/` mirror their
original locations. The three recently supplied files are stored at this level.

`manifest.json` records the byte size and SHA-256 checksum of each original.
The OASIS-6 document is a completion certificate, not an award certificate.

Website copies live in `src/assets/optimized/`. Full images are at most 1600 px
on the longest side; thumbnails are at most 360 px. Original public image URLs
remain available with optimized copies for social previews and bookmarks.

To regenerate the website copies, install Python Pillow and Poppler, then run:

```sh
python3 scripts/optimize_images.py
```

Keep this folder in commits and pushes to preserve the originals on GitHub.
