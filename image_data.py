from pathlib import Path
from dataclasses import dataclass

@dataclass(frozen=True)
class ImageData():
    hash: str
    relative_filepath: Path
    name: str
    date_created: str
    description: str
    alt_text: str
    skip: bool
    height: float

    def get_shortened_hash(self):
        return self.hash[0:5]

    def render_to_tsv(self):
        return f"{self.hash[0:5]}\t{self.relative_filepath.as_posix()}\t{self.name}\t{self.date_created}\t{self.description}\t{self.alt_text}\t{self.height}\t{"y" if self.skip else ""}"

    def render_to_js(self):
        return f'"{self.hash[0:5]}": {{relative_filepath: "{self.relative_filepath.as_posix()}", title: "{self.name}", date_created: "{self.date_created}", description: "{self.description}", alt_text: "{self.alt_text}", skip: {"true" if self.skip else "false"}, height: {self.height}}}'