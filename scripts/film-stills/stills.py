#!/usr/bin/env python3
"""Pull candidate stills from a film and build labelled contact sheets.

Scene-change detection finds the cuts, then each candidate is taken a beat
INTO the shot rather than on the cut itself, where a dissolve or a mid-motion
frame would be. Falls back to even sampling when a film has few cuts.

This ffmpeg has no drawtext filter, so labelling and tiling run through Pillow.
"""
import subprocess, sys, os, shutil
from PIL import Image, ImageDraw, ImageFont

SHOT_OFFSET  = 1.2    # seconds into the shot
MIN_GAP      = 4.0    # drop candidates closer together than this
TARGET       = 36     # candidates per film
SCENE_THRESH = 0.25
COLS, ROWS   = 4, 3
TILE_W       = 480
FONT         = "/System/Library/Fonts/Supplemental/Arial.ttf"
GROUND       = (20, 20, 15)

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stdout

def duration(src):
    return float(run(['ffprobe','-v','error','-show_entries','format=duration',
                      '-of','default=nw=1:nk=1', src]).strip())

def scene_times(src):
    out = run(['ffprobe','-v','error','-f','lavfi',
               f"movie={src},select=gt(scene\\,{SCENE_THRESH})",
               '-show_entries','frame=pkt_pts_time','-of','csv=p=0'])
    return [float(x) for x in out.split() if x.replace('.','',1).isdigit()]

def pick(src):
    dur = duration(src)
    cands = [t + SHOT_OFFSET for t in scene_times(src)]
    cands = [t for t in cands if 2.0 < t < dur - 2.0]
    kept = []
    for t in sorted(cands):
        if not kept or t - kept[-1] >= MIN_GAP:
            kept.append(t)
    cuts = len(kept)
    if len(kept) < TARGET:                      # thin cut list, sample evenly too
        step = dur / (TARGET + 1)
        for i in range(1, TARGET + 1):
            t = step * i
            if all(abs(t - k) >= MIN_GAP for k in kept):
                kept.append(t)
        kept.sort()
    if len(kept) > TARGET:                      # too many, spread the pick
        step = len(kept) / TARGET
        kept = [kept[int(i * step)] for i in range(TARGET)]
    return kept, dur, cuts

def tc(t):
    return f"{int(t)//60}m{int(t)%60:02d}s"

def sheets(paths, labels, outdir, slug):
    font = ImageFont.truetype(FONT, 19)
    per = COLS * ROWS
    for n in range(0, len(paths), per):
        chunk, chunk_lab = paths[n:n+per], labels[n:n+per]
        thumbs = []
        for p in chunk:
            im = Image.open(p).convert('RGB')
            im.thumbnail((TILE_W, TILE_W), Image.LANCZOS)
            thumbs.append(im)
        tw = max(i.width for i in thumbs)
        th = max(i.height for i in thumbs)
        pad, bar = 12, 30
        sheet = Image.new('RGB', (COLS*tw + pad*(COLS+1),
                                  ROWS*(th+bar) + pad*(ROWS+1)), GROUND)
        d = ImageDraw.Draw(sheet)
        for i, (im, lab) in enumerate(zip(thumbs, chunk_lab)):
            x = pad + (i % COLS) * (tw + pad)
            y = pad + (i // COLS) * (th + bar + pad)
            sheet.paste(im, (x, y))
            d.text((x + 2, y + th + 5), lab, font=font, fill=(235, 233, 226))
        out = os.path.join(outdir, f"{slug}_sheet_{n//per + 1:02d}.jpg")
        sheet.save(out, quality=88)
        print("  ", out, sheet.size)

def main(src, slug, outroot):
    # An empty slug makes the rmtree below target outroot itself. It has
    # already eaten one film's output; it does not get a second.
    if not slug or not slug.strip() or os.sep in slug:
        sys.exit(f"refusing to run: bad slug {slug!r}")
    if not os.path.isfile(src):
        sys.exit(f"no such file: {src}")
    full = os.path.join(outroot, slug, 'full')
    shutil.rmtree(os.path.join(outroot, slug), ignore_errors=True)
    os.makedirs(full)

    times, dur, cuts = pick(src)
    print(f"{slug}: {dur/60:.1f} min, {cuts} cuts detected, {len(times)} candidates")
    paths, labels = [], []
    for i, t in enumerate(times, 1):
        p = os.path.join(full, f"{i:03d}_{tc(t)}.jpg")
        subprocess.run(['ffmpeg','-v','error','-ss',f"{t:.2f}",'-i',src,
                        '-frames:v','1','-q:v','2', p], check=True)
        paths.append(p); labels.append(f"{i:03d}   {tc(t)}")
    sheets(paths, labels, os.path.join(outroot, slug), slug)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3])
