---
description: Save an orientation map as a georeferenced color image.
---

# Export a colored raster

Export the active Coltop raster as a color image to use it in another GIS application or in a report. The file is a GeoTIFF that keeps its position on the map.

## Prerequisites

- The project contains at least one Coltop raster.
- The [colors](adjust-the-colors.md) are set the way you want them. The export uses the current settings.

## Export the raster

1. Select **Display > Inspector** and check that **Active C2D** shows the raster to export. If not, click **Change...**.
2. Select **Structural Analysis > Coltop > Export to colored raster...**.
3. Choose a folder and enter a name.
4. Save. A progress window lets you cancel the export.
5. When ColtopGIS asks whether to add the exported raster to the display, choose **Yes** or **No**.

## Expected results

The new `.tif` file contains the colors of the map, not the angles.

!!! note "Keep the Coltop raster"

    You can't measure dips on an exported image. Keep the `.c2d` file for further analysis.

## Related topics

- [Adjust the colors](adjust-the-colors.md)
- [Build a Coltop raster](build-a-coltop-raster.md)
- [Supported formats](../reference/supported-formats.md)
