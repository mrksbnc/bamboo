# Documentation diagrams

The diagrams in `docs/assets/*.svg` are generated. Edit the script, not the SVG.

| File              | Purpose                                                                        |
| ----------------- | ------------------------------------------------------------------------------ |
| `diagram.py`      | Dark theme, zones, icon tiles, orthogonal arrows, step badges and sequences    |
| `render.py`       | Regenerates every diagram                                                      |
| `icons.json`      | Vendored subset of the Iconify `mdi` (Apache-2.0) and `logos` (CC0) icon packs |
| `icons.txt`       | The icon names in `icons.json`                                                 |
| `vendor_icons.py` | Rebuilds `icons.json` from `icons.txt`                                         |

Every other `.py` file of this directory is one diagram, and writes `docs/assets/<name>.svg`.

## Regenerate the diagrams

```sh
python3 docs/assets/diagrams/render.py
```

The scripts need Python 3 and nothing else.

## Add a diagram

1. Add a script next to `diagram.py`. It builds a `Diagram` and calls `save()`:

   ```python
   from diagram import Diagram

   d = Diagram("layers", 1200, 500, "@mrksbnc/bamboo-vue", "The layers of the library")
   d.zone(32, 96, 400, 374, "@mrksbnc/bamboo-vue", "logos:vue", level=0)
   d.component(232, 210, "component", "Components", "66 bo-* directories")
   d.save()
   ```

2. Run `python3 docs/assets/diagrams/render.py`.
3. Open the SVG and check that no arrow crosses another arrow, a label or a title.
4. Commit the script and the SVG together.

## Draw a sequence

`Sequence(name, title, participants, steps).save()` writes `docs/assets/<name>.svg`. A participant is `(id, label, component)`, where the component is a key of `COMPONENTS` in `diagram.py`. A step names the participants by their ID:

| Step                                | Draws                                            |
| ----------------------------------- | ------------------------------------------------ |
| `("msg", source, target, label)`    | A request, as a solid arrow                      |
| `("reply", source, target, label)`  | A response, as a dashed arrow                    |
| `("self", participant, label)`      | A call of a participant to itself                |
| `("note", participant, text)`       | A note next to a lifeline                        |
| `("group", label)`, then `("end",)` | An alt or opt frame around the steps in between  |
| `("else", label)`                   | The divider between the branches of an alt frame |

## Add an icon

1. Add the Iconify name, for example `mdi:database`, to `icons.txt`.
2. Install the icon packs outside the repository:
   `npm install --prefix /tmp/iconify @iconify-json/mdi @iconify-json/logos`.
3. Run `ICONIFY_DIR=/tmp/iconify/node_modules/@iconify-json python3 docs/assets/diagrams/vendor_icons.py`.
