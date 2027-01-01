---
description: Combine several terrain model tiles into one GeoTIFF file.
---

# Merge terrain models

Terrain models are often delivered as tiles. Merge the tiles to build a single Coltop raster for the whole area.

## Prerequisites

All the files must:

- have one band, without a color table
- have a position, with north at the top and no rotation
- have the same cell size and coordinate system as the first file. If the coordinate systems differ, [reproject the files](reproject-a-raster.md) first.

## Merge the files

1. In your file manager, select the files and copy them.
2. In ColtopGIS, select **Data > Merge DEM...**.
3. Click **Paste from clipboard**. The files appear in the list. To start again, click **Clear**.
4. In the output field, choose a folder and enter a name.
5. Confirm. When ColtopGIS asks whether to add the result to the display, choose **Yes** or **No**.

The result is a compressed GeoTIFF (`.tif`).

![Merge terrain models](../assets/screenshots/merge_mnt.png)

## Notes and limitations

- Pasting from the clipboard is the only way to add files.
- Where files overlap, the last file in the list has priority.
- Areas that no file covers have no data.
- If the grids aren't aligned, ColtopGIS asks whether to continue. Cells can shift by up to half a cell.
- With a single file, the command converts it to a GeoTIFF.

## Related topics

- [Build a Coltop raster](build-a-coltop-raster.md)
- [Reproject a raster](reproject-a-raster.md)
- Example merging [Swiss terrain models](swiss-terrain-models.md)
