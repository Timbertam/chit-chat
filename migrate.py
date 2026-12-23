#!/usr/bin/env python3
"""Run once inside the site folder: builds commands.js from your existing HTML pages."""
import glob, json, os, re, sys
from html.parser import HTMLParser


class Rows(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows, self.skipped = [], 0
        self.cells = None    # text of each <td> in the current row
        self.buttons = []    # (label, image) for each preview button in the row
        self.button = None   # [image, label] while inside a preview button
        self.mp3 = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "tr":
            self.cells, self.buttons, self.button, self.mp3 = [], [], None, None
        elif self.cells is None:
            return
        elif tag == "td":
            self.cells.append("")
        elif tag == "button":
            m = re.search(r"""showImage\(\s*this\s*,\s*(['"])(.*?)\1\s*\)""",
                          a.get("onmouseover") or "")
            if m:
                self.button = [m.group(2), ""]
        elif tag in ("audio", "source") and a.get("src"):
            self.mp3 = a["src"]

    def handle_data(self, data):
        if self.button:
            self.button[1] += data
        elif self.cells:
            self.cells[-1] += data

    def handle_endtag(self, tag):
        if tag == "button" and self.button:
            self.buttons.append((" ".join(self.button[1].split()), self.button[0]))
            self.button = None
        elif tag == "tr" and self.cells is not None:
            if self.buttons and len(self.cells) == 4:
                text = [" ".join(c.split()) for c in self.cells]
                row = {"cmd": text[0], "img": None, "variants": {},
                       "mp3": self.mp3 or text[2], "desc": text[3]}
                for label, img in self.buttons:
                    if label.replace(" ", "") == "[D]":
                        row["img"] = img          # default button
                    else:
                        row["variants"][label] = img  # typed as cmd + label
                self.rows.append(row)
            elif self.buttons:
                self.skipped += 1
            self.cells = None


if os.path.exists("commands.js"):
    sys.exit("commands.js already exists, so nothing was overwritten. Delete it to run again.")

db = {}
for path in sorted(glob.glob("*.html")):
    category = os.path.splitext(path)[0]
    parser = Rows()
    with open(path, encoding="utf-8") as f:
        parser.feed(f.read())
    print(f"{path}: {len(parser.rows)} entries")
    if parser.skipped:
        print(f"  WARNING: skipped {parser.skipped} rows that have preview buttons but not 4 cells")

    for row in parser.rows:
        old = db.get(row["cmd"])
        if not old:
            db[row["cmd"]] = {**row, "tags": [category], "source": path}
            continue
        for key in ("img", "variants", "mp3", "desc"):
            if old[key] != row[key]:
                print(f'  CONFLICT "{row["cmd"]}" {key}: '
                      f'{old["source"]} has {old[key]!r}, {path} has {row[key]!r}')
        if category not in old["tags"]:
            old["tags"].append(category)

with open("commands.js", "w", encoding="utf-8") as f:
    f.write("const COMMANDS = [\n")
    for entry in db.values():
        del entry["source"]
        fields = ", ".join(f"{k}: {json.dumps(v, ensure_ascii=False)}"
                           for k, v in entry.items() if v)
        f.write(f"  {{ {fields} }},\n")
    f.write("];\n")

print(f"Wrote {len(db)} unique commands to commands.js")
