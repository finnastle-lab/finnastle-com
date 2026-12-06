#!/usr/bin/env python3
"""Build the published 12-frame contact sheet for one film.

Unlike the review sheets this carries no timecode labels: it is an asset, not
a worksheet. Ground is --ink (#0f0f0e), which is what .essay-film already puts
behind the player, so the sheet sits in the same block of dark on the page.
"""
import sys, os, glob
from PIL import Image

COLS, ROWS, TILE_W, GUT = 4, 3, 490, 10
GROUND = (15, 15, 14)          # --ink

def build(slug, picks, root, out):
    full = os.path.join(root, slug, 'full')
    paths = []
    for n in picks:
        hit = glob.glob(os.path.join(full, f"{n:03d}_*.jpg"))
        if not hit:
            sys.exit(f"{slug}: no frame {n:03d}")
        paths.append(hit[0])

    thumbs = []
    for p in paths:
        im = Image.open(p).convert('RGB')
        im.thumbnail((TILE_W, TILE_W), Image.LANCZOS)
        thumbs.append(im)
    tw = max(i.width for i in thumbs)
    th = max(i.height for i in thumbs)

    sheet = Image.new('RGB', (COLS*tw + GUT*(COLS+1), ROWS*th + GUT*(ROWS+1)), GROUND)
    for i, im in enumerate(thumbs):
        x = GUT + (i % COLS) * (tw + GUT)
        y = GUT + (i // COLS) * (th + GUT)
        # Frames in a film that changes aspect ratio are narrower than the
        # cell. Centre them rather than letting them hang left.
        sheet.paste(im, (x + (tw - im.width)//2, y + (th - im.height)//2))
    sheet.save(out, quality=94, subsampling=0)
    print(f"{slug}: {out} {sheet.size}")

PICKS = {
  'phosphene':       [1, 3, 5, 8, 9, 11, 17, 20, 23, 26, 30, 34],
  'after-the-tone':  [1, 2, 4, 5, 10, 13, 15, 18, 21, 22, 31, 36],
  'downpour':        [3, 4, 9, 10, 13, 17, 18, 21, 24, 26, 29, 34],
  'its-our-problem': [3, 4, 6, 8, 10, 11, 15, 16, 20, 23, 30, 33],
}

if __name__ == '__main__':
    root = sys.argv[1]
    os.makedirs(os.path.join(root, '_sheets12'), exist_ok=True)
    for slug, picks in PICKS.items():
        build(slug, picks, root, os.path.join(root, '_sheets12', f"{slug}-contact-sheet.jpg"))
