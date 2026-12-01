# Trim a transparent symbol PNG and center it on a tight square canvas, saved as webp.
# usage: python3 square_mark.py <src.png> <out.webp> [size]
import sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
size = int(sys.argv[3]) if len(sys.argv) > 3 else 320
im = Image.open(src).convert('RGBA'); im = im.crop(im.getbbox())
side = max(im.size); sq = Image.new('RGBA', (side, side), (0, 0, 0, 0))
sq.alpha_composite(im, ((side - im.width) // 2, (side - im.height) // 2))
sq.resize((size, size), Image.LANCZOS).save(out, 'WEBP', lossless=True)
