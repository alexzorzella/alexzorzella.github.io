import os
import csv
import glob

from pathlib import Path

from hashlib import sha256

import datetime
from datetime import datetime

from image_data import ImageData

def tsv_to_image_data(tsv_path: Path) -> dict[str, ImageData]:
    result: dict[str, ImageData] = {}

    file_exists = tsv_path.is_file()

    if file_exists:
        tsv_lines = tsv_path.read_text(encoding='utf-8').splitlines()
        tsv_reader = csv.reader(tsv_lines, delimiter="\t")

        for data in list(tsv_reader)[1:]:
            hash: str = data[0] if len(data) >= 1 else ""
            relative_filepath: Path = Path(data[1]) if len(data) >= 2 else Path("")
            name: str = data[2] if len(data) >= 3 else ""
            date_created: str = data[3] if len(data) >= 4 else ""
            description: str = data[4] if len(data) >= 5 else ""
            alt_text: str = data[5] if len(data) >= 6 else ""
            height: float = float(data[6]) if len(data) >= 7 and data[6] != '' else 1.0
            skip: bool = data[7].lower() == "n" if len(data) >= 8 else False

            image_data: ImageData = ImageData(hash=hash, relative_filepath=relative_filepath, name=name, date_created=date_created, description=description, alt_text=alt_text, skip=skip, height=height)

            result[hash] = image_data

    return result

def deprecated_tsv_to_image_data(image_parent_path: Path, tsv_path: Path) -> dict[str, ImageData]:
    result: dict[str, ImageData] = {}

    files = list(filter(os.path.isfile, glob.glob(str(image_parent_path.absolute()) + r"/**/*.png", recursive=True)))

    file_map: dict[str, Path] = {}

    for file in files:
        filepath = Path(file)
        file_map[filepath.stem] = filepath

    file_exists = tsv_path.is_file()

    if file_exists:
        tsv_lines = tsv_path.read_text(encoding='utf-8').splitlines()
        tsv_reader = csv.reader(tsv_lines, delimiter="\t")

        for data in list(tsv_reader)[1:]:
            id: str = data[0] if len(data) >= 1 else ""

            if id not in file_map:
                continue

            filepath = file_map[id]
            relative_filepath = filepath.relative_to(Path(__file__).parent)

            hash = 0

            with open(filepath, "rb") as image_file:
                hash = sha256(image_file.read()).hexdigest()

            name: str = data[1] if len(data) >= 2 else ""
            approx_date: str = data[2] if len(data) >= 3 else "2026/01/01"
            commentary: str = data[3] if len(data) >= 4 else ""

            image_data: ImageData = ImageData(hash=hash, relative_filepath=relative_filepath, name=name, date_created=approx_date, description=commentary, alt_text="", skip=False, height=1.0)

            result[image_data.get_shortened_hash()] = image_data

    return result

def append_image_data_to_tsv(tsv_path: Path, image_data: dict[str, ImageData]):
    file_exists = tsv_path.is_file()

    if not file_exists:
        with open(tsv_path, "w", encoding="utf-8") as f:
            f.write(f"id\tpath\tname\tapproximate_date_created\tcommentary\talt_text\theight\tskip\n")

    with open(tsv_path, "a", encoding="utf-8") as f:
        for _, image_datum in image_data.items():
            f.write(f"{image_datum.render_to_tsv()}\n")

def rglob_cards_into_tsv(source: Path, tsv_path: Path):
    path = str(source.absolute())
    files = list(filter(os.path.isfile, glob.glob(path + r"/**/*.png", recursive=True)))

    files.sort(key=os.path.getctime)
    files.reverse()

    image_data_entries: dict[str, ImageData] = tsv_to_image_data(tsv_path)

    new_entries: dict[str, ImageData] = {}

    for file in files:
        filepath = Path(file)
        relative_filepath = filepath.relative_to(Path(__file__).parent)

        hash = "0"

        with open(filepath, "rb") as image_file:
            hash = sha256(image_file.read()).hexdigest()

        shortened_hash = hash[0:5]

        if shortened_hash in image_data_entries.keys():
            continue

        date_created = datetime.fromtimestamp(os.path.getctime(file)).strftime("%Y/%m/%d")
        height: float = -1.0

        filename = filepath.stem
        name = filename.replace('_', ' ').title().replace("Of", "of").replace("The", "the")

        # do_put_comma = input(f"Does '{name}' get a comma after the first word? (y/n): ").lower() == "y"
        #
        # if do_put_comma:
        #     predicted_name = predicted_name.replace(' ', ", ", 1)

        image_data = ImageData(hash=hash, relative_filepath=relative_filepath, name=name, date_created=date_created, description="", alt_text="", skip=False, height=height)

        new_entries[image_data.get_shortened_hash()] = image_data

    append_image_data_to_tsv(tsv_path, new_entries)

def update_deprecated_tsv(image_folder: Path, deprecated_tsv_path: Path, new_tsv_path: Path):
    image_data = deprecated_tsv_to_image_data(image_folder, deprecated_tsv_path)
    append_image_data_to_tsv(new_tsv_path, image_data)

def update_deprecated_art_tsv():
    update_deprecated_tsv(
        image_folder=Path("./public/art"),
        deprecated_tsv_path=Path("./public/artinfo_deprecated.tsv"),
        new_tsv_path=Path("./public/artinfo.tsv")
    )

if __name__ == "__main__":
    update_deprecated_art_tsv()