import json
import os
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
PACKS_DIR = pathlib.Path(os.environ.get("ICONIFY_DIR", "node_modules/@iconify-json"))

wanted = [line.strip() for line in (HERE / "icons.txt").read_text().splitlines() if line.strip()]
out = {}
for name in wanted:
    pack, key = name.split(":")
    if pack not in out:
        data = json.loads((PACKS_DIR / pack / "icons.json").read_text())
        out[pack] = {"prefix": pack, "width": data.get("width", 24), "height": data.get("height", 24), "icons": {}, "_source": data}
    source = out[pack]["_source"]
    icon = source["icons"].get(key)
    if icon is None:
        alias = source.get("aliases", {}).get(key)
        icon = source["icons"].get(alias["parent"]) if alias else None
    if icon is None:
        print("missing", name)
        continue
    out[pack]["icons"][key] = icon
for pack in out.values():
    pack.pop("_source")
(HERE / "icons.json").write_text(json.dumps(out, indent=1, sort_keys=True) + "\n")
print("vendored", sum(len(p["icons"]) for p in out.values()), "icons")
