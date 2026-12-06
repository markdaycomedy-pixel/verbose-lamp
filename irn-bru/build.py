"""Assemble irn-bru.html from the Sporran mosaic engine plus the Irn-Bru scenes.

Usage: python3 -I irn-bru/build.py  (run from the repo root or anywhere)
"""
import base64
import io
import pathlib

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent
SRC, ASSETS = ROOT / "src", ROOT / "assets"


def data_uri(img, fmt="WEBP", quality=82):
    buf = io.BytesIO()
    img.save(buf, fmt, quality=quality, method=6) if fmt == "WEBP" else img.save(buf, fmt, optimize=True)
    return f"data:image/{fmt.lower()};base64," + base64.b64encode(buf.getvalue()).decode()


def images():
    iron = Image.open(ASSETS / "ref-1901-iron-brew.jpg").convert("RGB").resize((488, 762), Image.LANCZOS)
    crates = Image.open(ASSETS / "ref-bottles.webp").convert("RGB")
    # crop a 600x722-aspect window centred on the front bottles
    w, h = crates.size
    cw = int(h * 600 / 722)
    x0 = int(w * 0.5 - cw * 0.5)
    crates = crates.crop((x0, 0, x0 + cw, h)).resize((600, 722), Image.LANCZOS)
    return {
        "p0": data_uri(Image.open(ASSETS / "mark-roundel.webp")),
        "p6": data_uri(Image.open(ASSETS / "mark-full.webp")),
        "sk": data_uri(Image.open(ASSETS / "mark-sketch.png"), "PNG"),
        "iron": data_uri(iron, quality=80),
        "crates": data_uri(crates, quality=78),
    }


def engine():
    t = (SRC / "sporran-template.js").read_text()

    def cut(a, b):
        i, j = t.index(a), t.index(b)
        return t[i:j]

    head = cut("/* ---------- utils", "/* ---------- scenes")
    tail = t[t.index("/* ---------- layout"):]

    # extra hats and a plume for the knights
    head = head.replace(
        " else if(h==='sporran')",
        " else if(h==='flat'){P(g,[-58,-598,58,-598,74,-612,40,-634,-40,-634,-58,-614],o.cap||'#55524f')}\n"
        " else if(h==='bowler'){E(g,0,-634,48,40,'#262326');E(g,0,-602,74,13,'#262326');line(g,[-46,-618,46,-618],6,'#55524f')}\n"
        " else if(h==='hood'){g.beginPath();g.moveTo(-62,-500);g.quadraticCurveTo(-78,-660,0,-656);g.quadraticCurveTo(78,-660,62,-500);"
        "g.quadraticCurveTo(48,-610,0,-618);g.quadraticCurveTo(-48,-610,-62,-500);g.closePath();g.fillStyle='#141214';g.fill();g.lineWidth=8;g.strokeStyle=INK;g.stroke()}\n"
        " else if(h==='helm'){E(g,0,-566,58,66,'#a8a39b');line(g,[-40,-572,40,-572],9);line(g,[0,-560,0,-520],5);"
        "P(g,[-6,-630,6,-630,40,-700,10,-690,0,-720,-10,-690,-40,-700],o.plume||'#c8202a',6)}\n"
        " else if(h==='sporran')",
    )
    head = head.replace(
        "const d2=",
        "const LPAL=['#141214','#2b2016','#55524f','#8b8680','#c9c2b4','#f4efe2','#e4dccb','#c8202a','#8a2a22','#b8452f','#d9561a',"
        "'#e8701e','#f39a3a','#f2d23a','#e6bd57','#2a8fd0','#1f4fa0','#5fb0e0','#94604a','#ddb094','#3f7a3a'].map(hex);\n"
        "PPAL.push(...['#d9561a','#e8701e','#f39a3a','#2a8fd0','#f2d23a','#c8202a'].map(hex));\nconst d2=",
    )

    # per-segment palette for colourful reference photos
    tail = tail.replace(
        "let best=PPAL[0],bd=1e9;for(const p of PPAL)",
        "const PAL=s.pal==='L'?LPAL:PPAL;let best=PAL[0],bd=1e9;for(const p of PAL)",
    ).replace("lerp(v,best[i],.55)", "lerp(v,best[i],s.mix??.55)")

    # timeline: eight stops, two tile-flip transitions
    tail = tail.replace(
        "const STOPS=[[2,10.0,12.9],[3,14.0,17.7],[4,18.8,22.7],[5,23.8,26.8],[6,27.9,30.9],[7,32.0,36.4]];\n"
        "const TR={3:14.0+1.3,4:18.8+1.35};\nconst DUR=42.5;",
        "const STOPS=[[2,10.0,14.6],[3,15.7,20.3],[4,21.4,26.0],[5,27.1,31.7],[6,32.8,37.4],[7,38.5,43.1],[8,44.2,48.8],[9,49.9,55.0]];\n"
        "const TR={4:21.4+2.4,7:38.5+2.4};\nconst DUR=63;",
    )
    assert "DUR=63" in tail
    tail = tail.replace("k.push([38.9,TOTAL/2", "k.push([57.5,TOTAL/2")

    i, j = tail.index("const TEXT=["), tail.index("];", tail.index("const TEXT=[")) + 2
    tail = tail[:i] + (SRC / "text.js").read_text().strip() + tail[j:]

    tail = tail.replace(
        "const [p0,p6,sk]=await Promise.all([loadImg(IMG.p0),loadImg(IMG.p6),loadImg(IMG.sk)]);IM.p0=p0;IM.p6=p6;IM.sk=sk;",
        "for(const k of Object.keys(IMG))IM[k]=await loadImg(IMG[k]);",
    )
    assert "Object.keys(IMG)" in tail
    return head + (SRC / "scenes.js").read_text() + "\n" + tail


def main():
    imgs = images()
    img_js = "const IMG={" + ",".join(f"{k}:'{v}'" for k, v in imgs.items()) + "};\n"
    js = engine()
    html = (SRC / "shell.html").read_text()
    html = html.replace("/*FONTS*/", (SRC / "fonts.css").read_text().strip())
    html = html.replace("/*SCRIPT*/", img_js + js)
    out = ROOT / "irn-bru.html"
    out.write_text(html)
    print(out, f"{len(html)/1024:.0f} KB")


if __name__ == "__main__":
    main()
