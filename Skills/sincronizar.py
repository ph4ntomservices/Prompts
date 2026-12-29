"""Gere a cópia portátil com Python 3.9+. Use --check para conferir sem gravar."""
import argparse
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
SKILL = HERE / "syntex-ui"
ASSETS = SKILL / "assets"
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--check", action="store_true")
check = parser.parse_args().check
files = {}
index = ["# Catálogo SYNTEX", "", "Abra o código pelo nome do efeito. A última coluna indica a pasta no repositório Prompts.", "",
         "| JavaScript | Categoria | Uso | Origem |", "|---|---|---|---|"]
catalog = []
for entry in json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))["effects"]:
    if not entry.get("js"):
        continue
    slug = entry["id"]
    target = ASSETS / (slug + ".js")
    source = (ROOT / entry["js"]).resolve()
    if (not re.fullmatch("[A-Za-z0-9-]+", slug) or target in files
            or not source.is_relative_to(ROOT / "Codigos") or source.name != target.name):
        raise ValueError(slug)
    files[target] = source.read_bytes()
    catalog.append({k: entry[k] for k in ("id", "name", "description", "category", "folder")})
    index.append(f"| [{slug}](../assets/{slug}.js) | {entry['category']} | {entry['description']} | `{entry['folder']}` |")
files[ASSETS / "catalogo.json"] = (json.dumps(catalog, ensure_ascii=False, indent=2) + "\n").encode()
files[SKILL / "references/catalogo.md"] = ("\n".join(index) + "\n").encode()
for path, content in files.items():
    if check:
        if not path.exists() or path.read_bytes() != content:
            raise SystemExit(f"Desatualizado: {path}")
    else:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(content)
extra = set(ASSETS.glob("*.js")) - files.keys()
if extra:
    raise SystemExit(f"Revise arquivos fora do catálogo: {extra}")
print(f"{len(catalog)} efeitos sincronizados.")
