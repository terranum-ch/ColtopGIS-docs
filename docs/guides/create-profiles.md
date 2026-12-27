---
description: Draw a line on the map, view the terrain profile, and export it to a spreadsheet.
---

# Create terrain profiles

A profile shows the elevation along a line. You can show several rasters on the same graph, for example two terrain models of the same slope at different dates.

## Prerequisites

The project contains at least one raster with elevations, such as a terrain model or a Coltop raster.

## Step 1: Draw the line

1. Select **Structural Analysis > Profile > Create polyline...**.
2. Click the start of the profile.
3. Double-click the end of the profile, without moving the mouse between the two clicks.
4. When ColtopGIS asks whether to save the line to a shapefile, choose **Yes** to reuse it later, or **No** for a temporary line.

!!! important "Use two points only"

    Profiles work only with a straight line made of two points. If you add points between the start and the end, ColtopGIS can't compute the profile.

You can also use a line from a shapefile that you linked. Select its layer in the table of contents, then select the line with the [select tool](select-and-delete-features.md).

## Step 2: View the profile

1. In the table of contents, select the layer that contains the line.
2. Make sure that exactly one line is selected on the map.
3. Select **Structural Analysis > Profile > View...** or press ++ctrl+v++.
4. Select one or more rasters, then confirm.

The profile window shows one colored line for each raster, with a legend. Use the **Actions** menu to zoom and move around the graph.

<!-- TODO SCREENSHOT:
Profile window with two rasters and the legend.
Expected filename: assets/screenshots/profile-window.png
-->

## Step 3: Export the profile

1. Keep the line selected, and its layer selected in the table of contents.
2. Select **Structural Analysis > Profile > Export...**.
3. In **Source**, select the rasters to export.
4. In **Output**, choose a folder and enter a name.
5. Confirm.

ColtopGIS creates an Excel file with one sheet for each raster:

| Column | Content |
| --- | --- |
| `DISTANCE` | Distance from the start of the line |
| `X`, `Y` | Coordinates of the point |
| `Z` | Elevation. The cell is empty where the raster has no data. |

The distance between two points depends on the cell size of the raster.

<!-- TODO: Verify the file extension of the exported spreadsheet. -->

## Messages

| Message | What to do |
| --- | --- |
| **No layer Selected! Select a layer!** | Select the line layer in the table of contents. |
| **Incorrect layer type selected! Select a vector layer** | Select a line layer, not a raster. |
| **Select one feature to create profile on it!** | Select exactly one line on the map. |
| **Incorrect geometry: profile is only working with line layers!** | Use a layer that contains lines. |

## Related topics

- [Link and unlink layers](link-layers.md)
- [Supported formats](../reference/supported-formats.md)
