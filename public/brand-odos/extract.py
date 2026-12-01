# Cut symbols out of a generated sheet (N equal columns, 1 row) and clean them:
# 4x supersample, median filter (speckle), blur + threshold (smooth edge), flat #FFC400.
# usage: python3 extract.py <sheet.png> <outdir> name1 name2 ...   ("-" skips a cell)
import sys
import numpy as np
from PIL import Image, ImageFilter
sheet, out, names = sys.argv[1], sys.argv[2], sys.argv[3:]
im = Image.open(sheet).convert('RGB'); cw = im.width / len(names); S = 4
for i, n in enumerate(names):
    if n == '-': continue
    c = np.array(im.crop((int(i * cw), 0, int((i + 1) * cw), im.height))).astype(int)
    R, G, B = c[..., 0], c[..., 1], c[..., 2]
    m = ((R > 170) & (G > 110) & (B < 120) & (R - B > 110)).astype(np.uint8) * 255
    mk = Image.fromarray(m).resize((m.shape[1] * S, m.shape[0] * S), Image.NEAREST)
    mk = mk.filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(4))
    a = np.clip((np.array(mk).astype(float) - 128) * 4 + 128, 0, 255).astype(np.uint8)
    mk = Image.fromarray(a); mk = mk.crop(mk.getbbox())
    rgba = Image.new('RGBA', mk.size, (255, 196, 0, 0)); rgba.putalpha(mk)
    rgba.save(f'{out}/{n}.png'); print(n, mk.size)
