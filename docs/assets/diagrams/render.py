import pathlib
import runpy
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

for script in sorted(HERE.glob("*.py")):
    if script.name not in {"render.py", "diagram.py", "vendor_icons.py"}:
        runpy.run_path(str(script), run_name="__main__")
