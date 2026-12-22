"""Reproduce the campus height grid. Run with Python 3 and Pillow (libtiff enabled)."""
import argparse
import hashlib
import json
import math
from pathlib import Path
from urllib.request import urlretrieve

from PIL import Image

TILE = "Copernicus_DSM_COG_10_N22_00_E114_00_DEM"
URL = f"https://copernicus-dem-30m.s3.amazonaws.com/{TILE}/{TILE}.tif"
CHECKSUM = "b950ab75642d6684fe08c82b6aa3bb087c1d35acd229ef0e6e6586e1b0868fa3"
LICENSE = "https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf"
ATTRIBUTION = ("produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence "
               "and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.")
DISCLAIMER = "依法或受委托负责哥白尼计划的各机构，对 Copernicus WorldDEM-30 的任何使用均不承担责任。"
WEST, EAST, SOUTH, NORTH = 114.17, 114.23, 22.665, 22.725


def metric_scale(degrees_latitude):
    """Lengths of one degree on WGS 84 near the center of this small area."""
    phi = math.radians(degrees_latitude)
    a = 6378137.0
    f = 1 / 298.257223563
    e2 = f * (2 - f)
    w = math.sqrt(1 - e2 * math.sin(phi)**2)
    return (round(math.radians(a * math.cos(phi) / w), 3),
            round(math.radians(a * (1 - e2) / w**3), 3))


def extract(tile):
    if not tile.exists():
        urlretrieve(URL, tile)
    if hashlib.sha256(tile.read_bytes()).hexdigest() != CHECKSUM:
        raise ValueError("Source tile has changed. Check the DEM version, tags and bounds.")
    with Image.open(tile) as image:
        # GeoTIFF PixelIsPoint. The first grid sample is exactly at the tie point.
        dx, dy, _ = image.tag_v2[33550]
        _, _, _, lon, lat, _ = image.tag_v2[33922]
        left = round((WEST - lon) / dx)
        top = round((lat - NORTH) / dy)
        right = round((EAST - lon) / dx)
        bottom = round((lat - SOUTH) / dy)
        crop = image.crop((left, top, right + 1, bottom + 1))
    heights = [round(z, 1) for z in crop.getdata()]
    if crop.size != (217, 217) or not all(0 < z < 500 for z in heights):
        raise ValueError("Unexpected shape or elevation range.")
    mx, my = metric_scale((NORTH + SOUTH) / 2)
    return dict(west=WEST, east=EAST, north=NORTH, south=SOUTH,
                rows=crop.height, cols=crop.width, metersPerLon=mx, metersPerLat=my,
                crs="WGS84", verticalDatum="EGM2008", units="m",
                source=URL, license=LICENSE, attribution=ATTRIBUTION, disclaimer=DISCLAIMER,
                heights=heights)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--tile", type=Path, default=Path("N22E114.tif"))
    parser.add_argument("--out", type=Path, default=Path("terrain.json"))
    args = parser.parse_args()
    data = extract(args.tile)
    args.out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf8")
    print(args.out, data["cols"], data["rows"], min(data["heights"]), max(data["heights"]))
