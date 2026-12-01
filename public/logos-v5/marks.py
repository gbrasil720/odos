# Extract clean symbol masks from generated sheets: supersample, median (kills speckle), blur+threshold (smooth edges).
import sys
import numpy as np
from PIL import Image, ImageFilter
out = sys.argv[1]
V4 = 'public/logos-v4/symbols-sheet.png'; V5 = 'public/logos-v5/squadra-odos-sheet.png'
# (sheet, col, row)
SRC = {'lp-gestao': (V4, 0, 0), 'artha': (V4, 1, 0), 'squadra': (V5, 0, 0), 'merks': (V4, 3, 0),
       'odos': (V5, 1, 0), 'pin': (V4, 1, 1), 'promotor': (V4, 2, 1)}
S = 4
for n, (sheet, c, r) in SRC.items():
    im = Image.open(sheet).convert('RGB')
    cw, ch = (im.width / 2, im.height) if sheet == V5 else (im.width / 4, im.height / 2)
    box = (int(c * cw), int(r * ch), int((c + 1) * cw), int((r + 1) * ch))
    if sheet == V5: box = (0, 0, 760, im.height) if n == 'squadra' else (780, 0, im.width, im.height)
    cell = np.array(im.crop(box)).astype(int)
    R, G, B = cell[..., 0], cell[..., 1], cell[..., 2]
    m = ((R > 170) & (G > 110) & (B < 120) & (R - B > 110)).astype(np.uint8) * 255
    mk = Image.fromarray(m, 'L').resize((m.shape[1] * S, m.shape[0] * S), Image.NEAREST)
    mk = mk.filter(ImageFilter.MedianFilter(13)).filter(ImageFilter.MedianFilter(13))
    mk = mk.filter(ImageFilter.GaussianBlur(5))
    a = np.array(mk).astype(float)
    a = np.clip((a - 128) * 4 + 128, 0, 255).astype(np.uint8)  # sharpen edge, keep ~2px AA
    mk = Image.fromarray(a, 'L')
    bb = mk.getbbox(); mk = mk.crop(bb)
    rgba = Image.new('RGBA', mk.size, (255, 196, 0, 0)); rgba.putalpha(mk)
    rgba.save(f'{out}/{n}-sym.png')
    area = (np.array(mk) > 127).mean() * mk.width * mk.height
    print(n, mk.size, int(area))
