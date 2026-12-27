---
description: Identify the main sets of planes of a rock slope and compute their mean orientation.
---

# Analyze the orientations of a rock slope

In this tutorial, you identify the main sets of planes that shape a rock slope. You then compute the mean orientation of each set and create a figure for a report.

## Prerequisites

- You have completed the [Quick start tutorial](../getting-started/quick-start.md).
- You have a terrain model of a rock slope, called `cliff.tif` here. Its cells are much smaller than the rock faces that you want to study.

## Overview

```mermaid
flowchart LR
    A[Build the raster] --> B[Adjust the colors]
    B --> C[Create families]
    C --> D[Draw polygons]
    D --> E[Compute dips]
    E --> F[Check the stereonet]
    F --> G[Compute means]
    F -->|clusters overlap| D
```

## Step 1: Prepare the project

1. Create a folder for the project and copy `cliff.tif` to it.
2. In ColtopGIS, select **Project > Save as...** and save the project as `cliff-analysis` in the same folder.
3. Select **Structural Analysis > Coltop > Build Raster...**.
4. Set **DTM File** to `cliff.tif` and **Coltop File** to `cliff-sharp`, then click **Build**.

If the colors look grainy, build a second raster with **Soft (Horn)** and use that one. The [algorithms](../concepts/slope-and-orientation.md#sharp-and-soft-algorithms) have different levels of smoothing.

## Step 2: Bring out the steep faces

Gentle slopes and scree are not useful here, so give the full range of colors to the steep faces.

1. Select **Project > Settings...**.
2. In **Color Stretch**, set **Min** to `40`.
3. Click **Apply**. Slopes of less than 40° become white.
4. If two faces have similar colors, move the **Color Wheel Rotation** slider and click **Apply** again.
5. Click **OK**.

## Step 3: Identify the sets

Look for areas of uniform color that repeat over the slope. Each color is a possible set of planes. Move the pointer over each one and write down the approximate values from the status bar.

For example:

| Set | Approximate dip | Approximate dip direction |
| --- | --- | --- |
| A | 65° | 130° |
| B | 80° | 220° |

## Step 4: Create a family for each set

1. Select **Display > Data Manager...**, then **Families**.
2. Select **Family > Add...**.
3. Enter the name `Set A`, choose a dark color that stands out from the map, and confirm.
4. Repeat for `Set B`.

## Step 5: Draw polygons on the faces

1. Select **Display > Inspector**.
2. Next to **Active familly**, click **Change...** and select `Set A`.
3. Select **Structural Analysis > Coltop > Polygon tool**.
4. Draw a polygon inside a face of set A. Click to add each vertex, and double-click to finish.
5. Draw a polygon on two or three other faces of the same set.
6. Change the active family to `Set B` and draw polygons on its faces.

!!! tip "Stay away from the edges"

    Leave a margin of a few cells between the polygon and the edge of the face. The dips along an edge are a mix of two surfaces.

## Step 6: Compute the dips

1. Select **Project > Save**.
2. In the Data Manager, select **Polygon**.
3. Select all the polygons in the table.
4. Select **Polygons > Compute dips...**.
5. Select **Use selection from Data manager** and confirm.

A message shows the number of dips added.

## Step 7: Check the families on the stereonet

1. Select **Display > Stereonet**.
2. Look at the poles of each family:
    - A compact cluster confirms that the faces belong to one set.
    - Two clusters in the same color mean that the family contains two sets.
    - Isolated points often come from edges or vegetation.
3. To find where a group of poles is on the map, sort the **Dip** table in the Data Manager by dip direction. Select the rows, then select **Dip > Select Dips**.
4. Move or delete the dips that don't belong to the family.

<!-- TODO SCREENSHOT:
Stereonet with the poles of two families computed from polygons.
Expected filename: assets/screenshots/tutorial-rock-slope-stereonet.png
-->

## Step 8: Compute the mean orientations

1. In the Data Manager, under **Stereonet**, select **User data**.
2. Select **Stereonet > Add Mean...**.
3. Select `Set A`, enter the name `Mean A`, and display it as a **Plane**.
4. Repeat for `Set B`.
5. Double-click each mean and open the **Informations** tab to read the mean dip and dip direction.

## Step 9: Create the figures

1. In the stereonet window, select **Stereonet > Export...** and save a bitmap of the size **Medium - Paper**.
2. In the main window, select **Structural Analysis > Coltop > Export to colored raster...** to save the map.
3. Save the project.

## Expected results

You have two families of dips, the mean orientation of each set, a stereonet, and a colored map. In your report, state:

- the cell size of the terrain model and the algorithm
- the color settings
- the projection and the hemisphere of the stereonet

## Next steps

- [Create a density map](../guides/create-a-density-map.md) if there are too many poles to distinguish.
- [Export the dips](../guides/export-dips-and-polygons.md) for further analysis in another application.
- [Compare field measurements with a DTM](compare-field-measurements.md).
