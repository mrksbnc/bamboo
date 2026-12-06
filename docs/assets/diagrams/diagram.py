import html
import json
import pathlib

ASSETS = pathlib.Path(__file__).resolve().parent.parent
ICONS = json.loads((pathlib.Path(__file__).resolve().parent / "icons.json").read_text())

FONT = "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"

BG = "#0d1117"
TEXT = "#e6edf3"
MUTED = "#8b949e"
LINE = "#6e7681"
ACCENT = "#58a6ff"
RED = "#f85149"
GREEN = "#3fb950"
AMBER = "#d29922"
PURPLE = "#bc8cff"
TILE = "#1c2128"
TILE_STROKE = "#30363d"
LABEL_BG = "#0d1117"
COMPONENTS = {
    "app": ("mdi:laptop", ACCENT),
    "developer": ("mdi:account", ACCENT),
    "vue": ("logos:vue", TEXT),
    "component": ("mdi:puzzle", ACCENT),
    "composable": ("mdi:function-variant", PURPLE),
    "plugin": ("mdi:cogs", ACCENT),
    "core": ("mdi:cube-outline", PURPLE),
    "definitions": ("mdi:code-json", PURPLE),
    "manifest": ("mdi:file-code", PURPLE),
    "styles": ("mdi:palette", PURPLE),
    "icons": ("mdi:check-decagram", AMBER),
    "registry": ("mdi:database", AMBER),
    "build": ("mdi:package-variant", AMBER),
    "bundle": ("mdi:package-variant-closed", GREEN),
    "docs": ("mdi:file-document", GREEN),
    "pages": ("mdi:web", GREEN),
    "source": ("mdi:source-branch", ACCENT),
    "ci": ("logos:github-actions", TEXT),
    "release": ("mdi:rocket-launch", AMBER),
    "github": ("mdi:github", TEXT),
    "npm": ("logos:npm-icon", TEXT),
    "test": ("mdi:test-tube", GREEN),
    "container": ("mdi:server", GREEN),
}

ZONES = {
    0: ("#11161d", "#30363d"),
    1: ("#141b24", "#2f6feb"),
    2: ("#18212d", "#388bfd"),
    3: ("#1c2735", "#58a6ff"),
}


class Diagram:
    def __init__(self, name, width, height, title=None, subtitle=None):
        self.name, self.width, self.height = name, width, height
        self.parts = [f'<rect width="{width}" height="{height}" rx="14" fill="{BG}"/>']
        self.parts.append(
            "<defs>"
            f'<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{LINE}"/></marker>'
            f'<marker id="arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{ACCENT}"/></marker>'
            "</defs>"
        )
        if title:
            self.text(32, 44, title, 20, 700, "start")
        if subtitle:
            self.text(32, 68, subtitle, 13, 400, "start", MUTED)

    def text(self, x, y, value, size=13, weight=400, anchor="middle", color=TEXT):
        self.parts.append(
            f'<text x="{x:.1f}" y="{y:.1f}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{color}" text-anchor="{anchor}">{html.escape(value)}</text>'
        )

    def icon(self, name, x, y, size, color=TEXT):
        pack, key = name.split(":")
        data = ICONS[pack]
        icon = data["icons"][key]
        width = icon.get("width", data.get("width", 24))
        height = icon.get("height", data.get("height", 24))
        self.parts.append(
            f'<svg x="{x:.1f}" y="{y:.1f}" width="{size}" height="{size}" viewBox="0 0 {width} {height}" style="color:{color}">{icon["body"]}</svg>'
        )

    def rect(self, x, y, w, h, fill, stroke, radius=10, dashed=False, width=1.2):
        dash = ' stroke-dasharray="6 5"' if dashed else ""
        self.parts.append(
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}" stroke="{stroke}" stroke-width="{width}"{dash}/>'
        )

    def zone(self, x, y, w, h, title, icon=None, level=1, dashed=True):
        fill, stroke = ZONES[level]
        self.rect(x, y, w, h, fill, stroke, 12, dashed)
        tx = x + 16
        if icon:
            self.icon(icon, x + 14, y + 12, 18, ACCENT if icon.startswith("mdi:") else TEXT)
            tx = x + 40
        self.text(tx, y + 26, title, 14, 600, "start")

    def node(self, cx, cy, icon, label, detail=None, color=TEXT, tile=56):
        self.rect(cx - tile / 2, cy - tile / 2, tile, tile, TILE, TILE_STROKE, 12)
        size = tile * 0.6
        self.icon(icon, cx - size / 2, cy - size / 2, size, color)
        self.text(cx, cy + tile / 2 + 20, label, 13, 600)
        if detail:
            self.text(cx, cy + tile / 2 + 37, detail, 12, 400, color=MUTED)

    def component(self, cx, cy, key, label, detail=None, tile=56):
        icon, color = COMPONENTS[key]
        self.node(cx, cy, icon, label, detail, color, tile)

    def pill(self, x, y, w, h, label, stroke=ACCENT):
        self.rect(x, y, w, h, TILE, stroke, h / 2)
        self.text(x + w / 2, y + h / 2 + 4.5, label, 12, 600)

    def badge(self, cx, cy, number, color=ACCENT):
        self.parts.append(f'<circle cx="{cx}" cy="{cy}" r="11" fill="{color}"/>')
        self.text(cx, cy + 4.5, str(number), 12, 700, color=BG)

    def label(self, x, y, value):
        width = 6.9 * len(value) + 14
        self.rect(x - width / 2, y - 11, width, 22, LABEL_BG, TILE_STROKE, 6)
        self.text(x, y + 4.5, value, 12, 500, color=MUTED)

    def arrow(self, points, label=None, at=None, dashed=False, accent=False, both=False):
        path = " ".join(f"{x},{y}" for x, y in points)
        color = ACCENT if accent else LINE
        marker = "arrow-accent" if accent else "arrow"
        dash = ' stroke-dasharray="5 4"' if dashed else ""
        start = f' marker-start="url(#{marker})"' if both else ""
        self.parts.append(
            f'<polyline points="{path}" fill="none" stroke="{color}" stroke-width="1.6" stroke-linejoin="round"{dash}{start} marker-end="url(#{marker})"/>'
        )
        if label:
            if at is None:
                (x1, y1), (x2, y2) = points[(len(points) - 1) // 2], points[(len(points) - 1) // 2 + 1]
                at = ((x1 + x2) / 2, (y1 + y2) / 2)
            self.label(at[0], at[1], label)

    def save(self):
        svg = (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.width}" height="{self.height}" '
            f'viewBox="0 0 {self.width} {self.height}" role="img" aria-label="{html.escape(self.name)}">'
            + "".join(self.parts)
            + "</svg>\n"
        )
        out = ASSETS / f"{self.name}.svg"
        out.write_text(svg)
        print("wrote", out.relative_to(ASSETS.parent.parent))


class Sequence:
    COLUMN = 210
    STEP = 46

    def __init__(self, name, title, participants, steps, subtitle=None):
        self.name, self.title, self.subtitle = name, title, subtitle
        self.participants, self.steps = participants, steps

    def save(self):
        count = len(self.participants)
        last = self.participants[-1][0]
        overflow = max(
            (7 * len(step[2]) + 40 for step in self.steps if step[0] in ("self", "note") and step[1] == last),
            default=0,
        )
        width = int(80 + count * self.COLUMN + max(0, overflow - self.COLUMN / 2 + 40))
        rows = sum(
            {"group": 0.7, "else": 0.7, "end": 0.4}.get(step[0], 1) for step in self.steps
        )
        top = 96 if self.subtitle else 80
        height = int(top + 110 + rows * self.STEP + 36)
        d = Diagram(self.name, width, height, self.title, self.subtitle)
        xs = {pid: 40 + self.COLUMN / 2 + i * self.COLUMN for i, (pid, _, _) in enumerate(self.participants)}
        head = top + 10
        bottom = height - 40
        for pid, label, key in self.participants:
            x = xs[pid]
            icon, color = COMPONENTS[key]
            d.parts.append(
                f'<line x1="{x}" y1="{head + 78}" x2="{x}" y2="{bottom}" stroke="{TILE_STROKE}" stroke-width="1.4" stroke-dasharray="4 5"/>'
            )
            d.rect(x - 78, head, 156, 78, TILE, TILE_STROKE, 12)
            d.icon(icon, x - 15, head + 10, 30, color)
            d.text(x, head + 62, label, 13, 600)
        y = head + 78 + 40
        number = 0
        frames = []
        for step in self.steps:
            kind = step[0]
            if kind == "group":
                frames.append((step[1], y - 22))
                y += self.STEP * 0.7
                continue
            if kind == "else":
                inset = 8 * (len(frames) - 1)
                d.parts.append(
                    f'<line x1="{48 + inset}" y1="{y - 22}" x2="{40 + count * self.COLUMN - 8 - inset}" y2="{y - 22}" stroke="{PURPLE}" stroke-width="1.1" stroke-dasharray="6 5"/>'
                )
                tag = f"[{step[1]}]"
                d.rect(52 + inset, y - 19, 8 + 7 * len(tag), 20, BG, BG, 4)
                d.text(56 + inset, y - 5, tag, 12, 600, "start", PURPLE)
                y += self.STEP * 0.7
                continue
            if kind == "end":
                label, y0 = frames.pop()
                x0, x1 = 40 + 8, 40 + count * self.COLUMN - 8
                inset = 8 * len(frames)
                d.rect(x0 + inset, y0, x1 - x0 - 2 * inset, y - y0 - 16, "none", PURPLE, 8, True, 1.1)
                tag = 10 + 7 * len(label)
                d.rect(x0 + inset, y0, tag, 22, PURPLE, PURPLE, 6)
                d.text(x0 + inset + tag / 2, y0 + 15.5, label, 12, 700, color=BG)
                y += self.STEP * 0.4
                continue
            if kind == "note":
                x = xs[step[1]]
                width_note = 8 + 6.8 * len(step[2])
                d.rect(x + 14, y - 14, width_note, 26, "#1f2a1f", "#2ea043", 6)
                d.text(x + 14 + width_note / 2, y + 4, step[2], 12, 500, color="#7ee787")
                y += self.STEP
                continue
            number += 1
            if kind == "self":
                x = xs[step[1]]
                d.arrow([(x, y - 8), (x + 46, y - 8), (x + 46, y + 10), (x + 4, y + 10)])
                d.badge(x - 16, y, number)
                d.rect(x + 52, y - 10, 7 * len(step[2]) + 8, 20, BG, BG, 4)
                d.text(x + 56, y + 5, step[2], 12, 500, "start", TEXT)
                y += self.STEP
                continue
            source, target, label = xs[step[1]], xs[step[2]], step[3]
            direction = 1 if target > source else -1
            d.arrow([(source, y), (target - 4 * direction, y)], dashed=kind == "reply", accent=kind == "msg")
            box = 6.8 * len(label) + 12
            mid = (source + target) / 2
            mid = max(mid, source + 28 + box / 2) if direction > 0 else min(mid, source - 28 - box / 2)
            d.rect(mid - box / 2, y - 24, box, 20, BG, BG, 4)
            d.text(mid, y - 9, label, 12, 500, color=TEXT if kind == "msg" else MUTED)
            d.badge(source + 14 * direction, y, number)
            y += self.STEP
        d.save()
