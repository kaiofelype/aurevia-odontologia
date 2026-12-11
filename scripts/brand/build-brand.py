"""
Gera a identidade da Aurévia com o texto convertido em curvas.

- Símbolo: o "A" da Cormorant Garamond sem a barra, com um arco fino em sálvia
  no lugar dela (sorriso e natureza ao mesmo tempo).
- Wordmark: "Aurévia" (o "A" é o próprio símbolo) + "odontologia" em DM Sans,
  com espaçamento ajustado para ocupar exatamente a largura do nome.

Saídas: public/brand/*.svg e src/components/ui/logo-paths.ts.
Uso (precisa de fonttools, brotli e uharfbuzz):
  python3 scripts/brand/build-brand.py
"""
import io
import json
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
FONTS = ROOT / "node_modules" / "@fontsource-variable"
CORMORANT = FONTS / "cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2"
DMSANS = FONTS / "dm-sans/files/dm-sans-latin-wght-normal.woff2"

COLORS = {
    "grafite": "#252D29",
    "offwhite": "#F7F5EF",
    "salvia": "#A5B5A0",
    "verde": "#31483F",
}


def load(path, wght):
    font = TTFont(str(path))
    font = instantiateVariableFont(font, {"wght": wght})
    buf = io.BytesIO()
    font.flavor = None
    font.save(buf)
    data = buf.getvalue()
    return TTFont(io.BytesIO(data)), data


def shape(data, text, features=None):
    face = hb.Face(hb.Blob(data))
    font = hb.Font(face)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, features or {"kern": True, "liga": True})
    return buf.glyph_infos, buf.glyph_positions


def glyph_path(font, gname, dx, dy, scale, skip_contours=()):
    """Contorno do glifo em coordenadas SVG (y para baixo)."""
    from fontTools.pens.recordingPen import RecordingPen

    rec = RecordingPen()
    font.getGlyphSet()[gname].draw(rec)
    # Remove contornos pelo índice (ex.: a barra do "A")
    contours, cur = [], []
    for op in rec.value:
        cur.append(op)
        if op[0] in ("closePath", "endPath"):
            contours.append(cur)
            cur = []
    keep = [c for i, c in enumerate(contours) if i not in skip_contours]
    svg = SVGPathPen(None, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
    pen = TransformPen(svg, (scale, 0, 0, -scale, dx, dy))
    for c in keep:
        for op, args in c:
            getattr(pen, op)(*args)
    return svg.getCommands()


def main():
    corm, corm_data = load(CORMORANT, 420)
    dm, dm_data = load(DMSANS, 450)
    cmap = corm.getBestCmap()

    # ── Símbolo ───────────────────────────────────────────────
    # Contorno 0 do "A" na Cormorant é a barra (contorno sobreposto): removê-lo.
    a_name = cmap[ord("A")]
    BASE = 640  # linha de base no espaço do símbolo (cap height ≈ 636)
    a_path = glyph_path(corm, a_name, 4, BASE + 4, 1, skip_contours=(0,))
    a_adv = corm["hmtx"][a_name][0]
    # Arco: começa e termina nas faces internas das hastes, um pouco abaixo de onde ficava a barra.
    # Faces internas: esquerda (145,127)->(339,586); direita (536,86)->(314,555) em unidades da fonte.
    def inner_left(y):
        return 145 + (y - 127) / (586 - 127) * (339 - 145)

    def inner_right(y):
        return 536 - (y - 86) / (555 - 86) * (536 - 314)

    # As pontas entram nas hastes e o arco é desenhado por baixo das letras,
    # então a junção fica escondida e o sorriso parece nascer das hastes.
    y_ends = 300
    x0, x1 = inner_left(y_ends) - 22, inner_right(y_ends) + 26
    ctrl_y = 118
    to_svg = lambda x, y: (x + 4, BASE + 4 - y)
    p0, p1, c = to_svg(x0, y_ends), to_svg(x1, y_ends), to_svg((x0 + x1) / 2 + 6, ctrl_y)
    arc = f"M{p0[0]:.1f} {p0[1]:.1f}Q{c[0]:.1f} {c[1]:.1f} {p1[0]:.1f} {p1[1]:.1f}"
    ARC_W = 19
    sym_w, sym_h = a_adv + 8, BASE + 8 + 10

    # ── Wordmark ──────────────────────────────────────────────
    infos, poss = shape(corm_data, "urévia")
    x = a_adv - 18  # leve aproximação do "u" ao "A"
    word_paths = []
    order = corm.getGlyphOrder()
    for info, pos in zip(infos, poss):
        gname = order[info.codepoint]
        word_paths.append(glyph_path(corm, gname, 4 + x + pos.x_offset, BASE + 4 - pos.y_offset, 1))
        x += pos.x_advance
    word_w = x + 8

    # "odontologia" justificado à largura do nome
    sub_size = 128
    s = sub_size / dm["head"].unitsPerEm
    dinfos, dposs = shape(dm_data, "odontologia")
    dorder = dm.getGlyphOrder()
    natural = sum(p.x_advance for p in dposs) * s
    target = (word_w - 8) * 0.86
    gap = (target - natural) / (len(dinfos) - 1)
    sub_base = BASE + 4 + 300
    sx = 4 + ((word_w - 8) - target) / 2  # centralizado sob o nome
    sub_paths = []
    for info, pos in zip(dinfos, dposs):
        sub_paths.append(glyph_path(dm, dorder[info.codepoint], sx, sub_base, s))
        sx += pos.x_advance * s + gap
    TOP = 140  # espaço para o acento do "é"
    logo_w, logo_h = word_w, sub_base + 50 + TOP

    letters = " ".join([a_path] + word_paths)
    sub = " ".join(sub_paths)

    out = ROOT / "public" / "brand"
    out.mkdir(parents=True, exist_ok=True)

    def svg_logo(text_color, sub_color, arc_color):
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {logo_w:.0f} {logo_h:.0f}" role="img" aria-label="Aurévia odontologia">'
            f'<g transform="translate(0 {TOP})">'
            f'<path fill="none" stroke="{arc_color}" stroke-width="{ARC_W}" d="{arc}"/>'
            f'<path fill="{text_color}" d="{letters}"/>'
            f'<path fill="{sub_color}" d="{sub}"/></g></svg>\n'
        )

    def svg_symbol(fg, arc_color, bg=None, pad=0, radius=0):
        vb_w, vb_h = sym_w + pad * 2, sym_h + pad * 2
        side = max(vb_w, vb_h)
        ox, oy = (side - sym_w) / 2, (side - sym_h) / 2
        rect = f'<rect width="{side:.0f}" height="{side:.0f}" rx="{radius}" fill="{bg}"/>' if bg else ""
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {side:.0f} {side:.0f}" role="img" aria-label="Aurévia">{rect}'
            f'<g transform="translate({ox:.1f} {oy:.1f})">'
            f'<path fill="none" stroke="{arc_color}" stroke-width="{ARC_W + (8 if bg else 0)}" d="{arc}"/>'
            f'<path fill="{fg}" d="{a_path}"/></g></svg>\n'
        )

    (out / "logo-claro.svg").write_text(svg_logo(COLORS["grafite"], COLORS["verde"], COLORS["salvia"]))
    (out / "logo-escuro.svg").write_text(svg_logo(COLORS["offwhite"], COLORS["salvia"], COLORS["salvia"]))
    (out / "simbolo-claro.svg").write_text(svg_symbol(COLORS["grafite"], COLORS["salvia"]))
    (out / "simbolo-escuro.svg").write_text(svg_symbol(COLORS["offwhite"], COLORS["salvia"]))
    fav = svg_symbol(COLORS["offwhite"], COLORS["salvia"], bg=COLORS["verde"], pad=150, radius=220)
    (out / "favicon.svg").write_text(fav)
    (ROOT / "src" / "app" / "icon.svg").write_text(fav)

    ts = (
        "// Gerado por scripts/brand/build-brand.py — não edite manualmente.\n"
        f"export const LOGO = {json.dumps({'width': round(logo_w), 'height': round(logo_h), 'top': TOP, 'letters': letters, 'sub': sub, 'arc': arc, 'arcWidth': ARC_W, 'symbol': {'width': round(sym_w), 'height': round(sym_h), 'a': a_path}}, ensure_ascii=False)} as const;\n"
    )
    (ROOT / "src" / "components" / "ui" / "logo-paths.ts").write_text(ts)
    print("ok", round(logo_w), round(logo_h), round(sym_w), round(sym_h))


if __name__ == "__main__":
    main()
