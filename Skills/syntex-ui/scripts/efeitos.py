"""Consulta local do catálogo SYNTEX. Requer Python 3.9 ou posterior."""
import argparse
import json
from pathlib import Path
import re
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"


def normalize(value):
    text = unicodedata.normalize("NFKD", value.casefold())
    text = "".join(c for c in text if not unicodedata.combining(c))
    return " ".join(re.findall("[a-z0-9]+", text))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    commands.add_parser("buscar").add_argument("texto", nargs="*", default=[])
    commands.add_parser("ver").add_argument("nome")
    copy = commands.add_parser("copiar")
    copy.add_argument("nome")
    copy.add_argument("destino", type=Path)
    args = parser.parse_args()
    effects = json.loads((ASSETS / "catalogo.json").read_text(encoding="utf-8"))
    if args.action == "buscar":
        terms = normalize(" ".join(args.texto)).split()
        matches = 0
        for item in effects:
            text = normalize(" ".join(item.values()))
            if all(term in text for term in terms):
                print(f"{item['id']} · {item['category']} — {item['description']}")
                matches += 1
        if not matches:
            parser.error("Nenhum resultado. Tente outra palavra ou use buscar sem termos.")
        return

    matches = [e for e in effects if normalize(args.nome) in
               (normalize(e["id"]), normalize(e["name"]))]
    if len(matches) != 1:
        parser.error("Use o identificador exato listado por buscar.")
    item = matches[0]
    slug = item["id"]
    if not re.fullmatch(r"[A-Za-z0-9-]+", slug):
        parser.error("Identificador inválido.")
    source = ASSETS / (slug + ".js")
    if args.action == "ver":
        print(item["description"], item["folder"], source, sep="\n")
        print(source.read_text(encoding="utf-8"))
        return

    dest = args.destino / source.name
    data = source.read_bytes()
    args.destino.mkdir(parents=True, exist_ok=True)
    try:
        with dest.open("xb") as output:
            output.write(data)
    except FileExistsError:
        if dest.is_symlink() or not dest.is_file() or dest.read_bytes() != data:
            parser.error(f"Destino protegido. Nenhuma alteração em {dest}")
    print(dest.resolve())


if __name__ == "__main__":
    main()
