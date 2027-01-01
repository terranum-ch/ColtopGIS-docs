---
description: Create an orientation map from a digital terrain model.
---

# Build a Coltop raster

A Coltop raster is a file with the extension `.c2d`. It contains the elevation, dip, and dip direction of each cell of a terrain model. You need one to display orientations in color and to measure dips.

## Prerequisites

You need a terrain model that has:

- one band of elevation values, without a color table
- a position and a cell size
- projected coordinates, not degrees. If needed, [reproject it](reproject-a-raster.md) first.
- north at the top, without rotation
- at least 3 × 3 cells

The file can be a GeoTIFF, a JPEG, an Esri binary grid, an Esri ASCII grid, or a Surfer 7 grid. Use a format made for elevations, such as GeoTIFF: a JPEG image loses precision.

## Build the raster

1. Select **Structural Analysis > Coltop > Build Raster...**.
2. In **Input DEM**, choose the terrain model:
    - In **Select**, choose a terrain model that is already in the project.
    - In **Open**, browse to a file that isn't in the project.
3. In **Options**, select an algorithm.
4. In **Coltop File**, choose where to save the result. ColtopGIS adds the extension `.c2d`.
5. Click **Build**. The button is available when both files are set.

<!-- TODO SCREENSHOT:
Build Raster dialog with a terrain model of the project selected in Input DEM.
Expected filename: assets/screenshots/build-raster-dialog.png (replaces the previous version)
-->

!!! warning "Existing files are replaced"

    If the output file exists, ColtopGIS replaces it. The output file can't be the terrain model itself.

## Options

| Option | Default | Description |
| --- | --- | --- |
| **Select** | First terrain model of the project | Terrain model of the project to analyze. The list contains the rasters with one band, except 8-bit images. |
| **Open** | None | Terrain model file to analyze. It replaces the choice in **Select**. |
| **Algorithm** | **Sharp (Zevenbergen)** | **Sharp (Zevenbergen)** keeps more detail, and **Soft (Horn)** smooths small variations. |
| **Add file to display** | On | Links the new raster to the project |
| **Coltop File** | None | Coltop raster to create |

### Choose an algorithm

- Start with **Sharp (Zevenbergen)**.
- If the map looks grainy because of noise in the terrain model, build a second raster with **Soft (Horn)** and compare the two.

[Slope and orientation](../concepts/slope-and-orientation.md#sharp-and-soft-algorithms) explains the difference.

## Expected results

The new raster appears on the map. Flat areas are white, and the color becomes stronger as the slope becomes steeper. If the raster is the first one in the project, it becomes the active Coltop raster.

A thin border without data surrounds the raster because the cells on the edge don't have enough neighbors.

## Messages about the terrain model

ColtopGIS checks the terrain model first. If the file isn't suitable, a message explains why.

| Cause | What to do |
| --- | --- |
| The file has several bands or a color table | The file is probably an image. Use the elevation file. |
| The file has no position | Use a file that contains georeferencing information. |
| The terrain model is rotated | Convert it to a north-up raster with another GIS application. |
| The coordinates are in degrees | [Reproject it](reproject-a-raster.md) to a projected coordinate system. |
| The file contains no valid elevation | Check that you selected the correct file. |

## Related topics

- [Adjust the colors](adjust-the-colors.md)
- [Measure dips](measure-dips.md)
- [Merge terrain models](merge-terrain-models.md)
- [Supported formats](../reference/supported-formats.md)
