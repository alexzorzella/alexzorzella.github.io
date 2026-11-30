from datetime import datetime
from urllib.parse import quote
from dataclasses import dataclass, field
from pathlib import Path

from assetwiththumbnail import AssetWithThumbnail
from webtools import create_element

@dataclass(frozen=True)
class ImageData:
    hash: str
    name: str
    creation_date: datetime
    description: str
    alt_text: str
    skip: bool
    height: float

    # id: str
    # name: str
    # date_created: str
    # relative_filepath: Path

    def get_shortened_hash(self):
        return self.hash[0:5]

    def get_relative_filepath(self):
        return self.front.asset_path.relative_to(Path(__file__))

    front: AssetWithThumbnail
    back: AssetWithThumbnail | None = None

    li_class: str | None = None
    linked_page: Path | None = None

    article_paragraphs: list[str] = field(default_factory=list)

    def get_front_asset(self):
        return self.front.asset_path.as_posix()

    def get_front_thumbnail(self):
        return self.front.thumbnail_path.as_posix() if self.front.thumbnail_path is not None else self.get_front_asset()

    def get_back_asset(self):
        return self.back.asset_path.as_posix()

    def get_back_thumbnail(self):
        return self.back.thumbnail_path.as_posix() if self.back.thumbnail_path is not None else self.get_back_asset()

    def get_front_commentary(self):
        return self.front.commentary or ""

    def get_back_commentary(self):
        return self.get_front_commentary()

    def render_to_tsv(self):
        return f"{self.hash[0:5]}\t{self.get_relative_filepath()}\t{self.name}\t{self.creation_date}\t{self.description}\t{self.alt_text}\t{self.height}\t{"y" if self.skip else ""}"

    def render_to_js(self):
        return f'"{self.hash[0:5]}": {{relative_filepath: "{self.get_relative_filepath()}", name: "{self.name}", date_created: "{self.creation_date}", description: "{self.description}", alt_text: "{self.alt_text}", skip: {"true" if self.skip else "false"}, height: {self.height}}}'

    def render_to_html(self, link_to_raw_asset: bool = False, raw_image: bool = False):
        data_search = self.hash
        asset_path = self.front.asset_path.as_posix()

        front_image_path = self.front.get_visual() if not raw_image else self.front.asset_path

        is_double_faced = self.back is not None

        # href = f"{self.linked_page.as_posix()}" if self.linked_page is not None and not link_to_raw_asset else f"/{asset_path}"
        # href = f"/gallery.html?q={quote(asset_path, safe="~()*!.'")}" if self.linked_page is not None and not link_to_raw_asset else f"/{asset_path}"
        href = f"/gallery.html?q={self.get_shortened_hash()}" if self.linked_page is not None and not link_to_raw_asset else f"/{asset_path}"

        if is_double_faced:
            back_image_path = self.back.get_visual()

            front_img_child = create_element("img", {"src": f"/{front_image_path}", "alt": data_search, "class": "flip__card-front"}, self_closing=True)
            back_img_child = create_element("img", {"src": f"/{back_image_path}", "alt": data_search, "class": "flip__card-back"}, self_closing=True)

            children = [create_element(
                "a",
                {"href": href},
                children=[
                    front_img_child,
                    back_img_child
                ]
            )]
        else:
            children = [create_element(
                "a",
                {"href": href},
                children=[
                    create_element("img", {"src": f"/{front_image_path}", "alt": data_search}, self_closing=True)
                ]
            )]

        attributes = {
            "data-search": data_search,
            "data-card-type": "double_faced" if is_double_faced else None,
            "title": self.front.commentary
        }

        if self.li_class is not None:
            attributes["class"] = self.li_class

        if raw_image:
            attributes["class"] = ""
            attributes["style"] = "display: flex; justify-content: center;"
            return create_element(tag_name='div', attributes=attributes, children=children)

        return create_element(tag_name='li', attributes=attributes, children=children)