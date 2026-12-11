"""
Remove o fundo branco da foto do hero e salva um PNG com transparência.

Como funciona: o fundo é a região quase branca ligada às bordas da imagem
(a blusa clara não encosta nas bordas e é bem mais escura que o branco puro).
Na faixa de transição, a opacidade é calculada pelo quanto o pixel se afasta
do branco, e a cor é "desmisturada" do branco para não deixar halo claro.
Depois recorta da cabeça até o quadril.

Uso (precisa de numpy, pillow e scipy):
  python3 scripts/recorte-hero.py "fotos-originais/foto-do-hero.png"
Saída: fotos-originais/av-hero-recorte.png  (depois rode: npm run images)
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
if len(sys.argv) < 2:
    sys.exit('Uso: python3 scripts/recorte-hero.py "fotos-originais/foto-do-hero.png"')
src = Path(sys.argv[1])
out = ROOT / "fotos-originais" / "av-hero-recorte.png"

BG_MIN = 249  # canal mínimo a partir do qual o pixel é considerado fundo branco
BAND = 4  # largura (px) da faixa de transição suave
SOFT = 70  # quanto mais alto, mais suave a borda
HALO = 60  # distância máxima (px) do halo claro em volta do cabelo
HALO_MIN = 175  # brilho mínimo para contar como halo
CROP_BOTTOM = 0.80  # corta abaixo do quadril (fração da altura original)

rgb = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
h, w, _ = rgb.shape
mn = rgb.min(axis=2)

# Fundo = componentes quase brancos que tocam a borda
labels, _ = ndimage.label(mn >= BG_MIN)
border = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
bg = np.isin(labels, border[border > 0])

# Halo claro que já vinha na foto (em volta do cabelo): pixels claros e sem cor,
# ligados ao fundo, até HALO px de distância. Ficam semitransparentes.
sat = rgb.max(axis=2) - mn
near = ndimage.binary_dilation(bg, iterations=HALO)
halo = ndimage.binary_propagation(bg, mask=near & (mn >= HALO_MIN) & (sat < 40)) & ~bg

alpha = np.ones((h, w), np.float32)
alpha[bg] = 0
alpha[halo] = np.clip((235 - mn[halo]) / 110, 0, 1) ** 1.6
band = ndimage.binary_dilation(bg | halo, iterations=BAND) & ~bg & ~halo
alpha[band] = np.minimum(alpha[band], np.clip((255 - mn[band]) / SOFT, 0, 1) + 0.25)
alpha = ndimage.gaussian_filter(alpha, 0.6)
alpha[bg & ~ndimage.binary_dilation(~bg, iterations=1)] = 0

# Desmistura o branco nas bordas: c = (c - 255·(1-a)) / a
a = alpha[..., None]
safe = np.where(a > 0.02, a, 1)
rgb = np.where(a > 0.02, np.clip((rgb - 255 * (1 - a)) / safe, 0, 255), rgb)

rgba = np.dstack([rgb, alpha * 255]).astype(np.uint8)
img = Image.fromarray(rgba)

# Recorte: da cabeça até o quadril, com a largura justa da figura
ys, xs = np.nonzero(alpha > 0.05)
top = max(0, ys.min() - 20)
bottom = int(h * CROP_BOTTOM)
left, right = max(0, xs.min() - 20), min(w, xs.max() + 20)
img = img.crop((left, top, right, bottom))
img.save(out, optimize=True)
print("ok", out.name, img.size)
