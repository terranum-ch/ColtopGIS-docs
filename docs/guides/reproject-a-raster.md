---
description: Convert a terrain model or an image to another coordinate system.
---

# Reproject a raster

ColtopGIS doesn't reproject layers when it displays them: all the layers of a project must use the same coordinate system. Reproject a terrain model or an image to align it with your other layers, or to convert coordinates in degrees to meters before you [build a Coltop raster](build-a-coltop-raster.md).

## Prerequisites

- The raster has a position.
- You know its coordinate system, if the file doesn't contain it.
- The raster isn't a Coltop raster (`.c2d`). Reproject the terrain model instead, then build the Coltop raster again.

## Reproject the file

1. Select **Data > Reproject raster...**.
2. In **Input**, select the file. The **Info** line shows its size, number of bands, data type, and pixel size.
3. Check **Input proj**. ColtopGIS selects **From file** when the file contains a coordinate system. Otherwise, select the correct one.
4. In **Output proj**, select the new coordinate system.
5. Change the other options if needed.
6. In **Output**, choose a folder and enter a name.
7. Click **Reproject**.

The result is a compressed GeoTIFF (`.tif`). The original file doesn't change.

<!-- TODO SCREENSHOT:
Reproject raster dialog with a terrain model selected and EPSG:2056 as the output projection.
Expected filename: assets/screenshots/reproject-raster.png
-->

## Options

| Option | Default | Description |
| --- | --- | --- |
| **Input proj** | **From file** | Coordinate system of the input file |
| **Output proj** | **EPSG:2056** | Coordinate system of the result |
| **Automatic resolution** | On | Computes a pixel size close to that of the input file |
| **Pixel size** | Computed | Size of the cells, in the unit shown in **Units**. Clear **Automatic resolution** to change it. |
| **Method** | **Cubic** | How the new values are computed |
| **Add to display** | On | Links the result to the project |

### Choose a coordinate system

The lists contain common systems. For any other projected or geographic system, select **Other EPSG code...** and enter its code, for example `2056`. You can find the codes on [epsg.io](https://epsg.io/).

| Code | Coordinate system |
| --- | --- |
| `EPSG:2056` | Switzerland, CH1903+ / LV95 |
| `EPSG:21781` | Switzerland, CH1903 / LV03 (former system) |
| `EPSG:2154` | France, RGF93 / Lambert-93 |
| `EPSG:3035` | Europe, ETRS89 / LAEA |
| `EPSG:25832` | Europe, ETRS89 / UTM zone 32N |
| `EPSG:32631`, `EPSG:32632`, `EPSG:32633` | WGS 84 / UTM zones 31N, 32N, and 33N |
| `EPSG:3857` | Web maps, WGS 84 / Pseudo-Mercator |
| `EPSG:4326` | WGS 84, in degrees |

!!! warning "Choose a suitable system for slopes"

    To build a Coltop raster, use a national or UTM system in meters. `EPSG:4326` is in degrees, so ColtopGIS refuses it. `EPSG:3857` stretches distances away from the equator, which makes the dips too small.

### Choose a method

| Method | Use it for |
| --- | --- |
| **Cubic** | Terrain models and aerial images |
| **Bilinear** | A slightly smoother result |
| **Average** | A result with much larger cells than the input file |
| **Nearest** | Classified maps, because it keeps the original values |

If the file has a color table, ColtopGIS always uses **Nearest**.

## Notes and limitations

- Only the horizontal coordinates change. Elevations aren't converted to another height system.
- Areas outside the original raster have no data in a terrain model, and are transparent in an image.
- Each reprojection recomputes the values and smooths the terrain slightly. Start from the original file instead of reprojecting a result again.
- ColtopGIS asks for confirmation if the result exceeds 4 GB before compression, or if the output file exists.

## Messages

| Message | What to do |
| --- | --- |
| **Not defined in the file, select it** | Select the coordinate system in **Input proj**. The supplier of the data can tell you which one to use. |
| **The file isn't georeferenced.** | Use a file that contains its position. |
| **Coltop files can't be reprojected** | Reproject the terrain model, then build the Coltop raster again. |

## Related topics

- [Merge terrain models](merge-terrain-models.md)
- [Build a Coltop raster](build-a-coltop-raster.md)
- [Link and unlink layers](link-layers.md)
