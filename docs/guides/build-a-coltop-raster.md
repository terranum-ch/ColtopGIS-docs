---
description: Create an orientation map from a digital terrain model.
---

# Build a Coltop raster

A Coltop raster is a file with the extension `.c2d`. It contains the elevation, dip, and dip direction of each cell of a terrain model. You need one to display orientations in color and to measure dips.

## Prerequisites

You need a terrain model that has:

- one band of elevation values, without a color table
- a position and a cell size
- projected coordinates, not degrees
- north at the top, without rotation
- at least 3 × 3 cells

The file can be a GeoTIFF, a JPEG, an Esri binary grid, an Esri ASCII grid, or a Surfer 7 grid. Use a format made for elevations, such as GeoTIFF: a JPEG image loses precision.

## Build the raster

1. Select **Structural Analysis > Coltop > Build Raster...**.
2. In **DTM File**, select the terrain model.
3. In **Coltop File**, choose where to save the result. ColtopGIS adds the extension `.c2d`.
4. Select an algorithm.
5. Click **Build**. The button is available when both files are set.

<!-- TODO SCREENSHOT:
Build Raster dialog with the DTM and Coltop files selected.
Expected filename: assets/screenshots/build-raster-dialog.png
-->

!!! warning "Existing files are replaced"

    If the output file exists, ColtopGIS replaces it. The output file can't be the terrain model itself.

## Options

| Option | Default | Description |
| --- | --- | --- |
| **DTM File** | None | Terrain model to analyze |
| **Coltop File** | None | Coltop raster to create |
| **Sharp (Zevenbergen)** | Selected | Keeps more detail |
| **Soft (Horn)** | Not selected | Smooths small variations |
| **Add file to display** | Selected | Links the new raster to the project |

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
| The coordinates are in degrees | Convert it to a projected coordinate system with another GIS application. |
| The file contains no valid elevation | Check that you selected the correct file. |

## Related topics

- [Adjust the colors](adjust-the-colors.md)
- [Measure dips](measure-dips.md)
- [Supported formats](../reference/supported-formats.md)
