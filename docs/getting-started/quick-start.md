---
description: Create your first orientation map, measure dips, and plot them on a stereonet.
---

# Quick start tutorial

In this tutorial, you turn a terrain model into an orientation map, measure a few dips, and see them on a stereonet. You use the default options throughout.

## Prerequisites

- ColtopGIS is [installed](installation.md).
- You have a terrain model that shows some relief, such as a rock face or a valley side. This tutorial calls it `terrain.tif`.

!!! tip "Start with a small file"

    A terrain model of a few million cells is large enough to learn with, and it is quick to process.

The terrain model must use projected coordinates. If its coordinates are in degrees, [reproject it](../guides/reproject-a-raster.md) first. If it consists of several tiles, [merge them](../guides/merge-terrain-models.md).

## Overview of the workflow

Most projects follow the same path:

```mermaid
flowchart LR
    A[Terrain model] --> B[Coltop raster]
    B --> C[Color map]
    C --> D[Dips and polygons]
    D --> E[Families]
    E --> F[Stereonet]
    F --> G[Figures and data files]
```

1. [Build a Coltop raster](../guides/build-a-coltop-raster.md) from your terrain model.
2. [Adjust the colors](../guides/adjust-the-colors.md) to bring out the orientations you are looking for.
3. [Measure dips](../guides/measure-dips.md) or [draw polygons](../guides/draw-polygons.md) on the map.
4. [Organize the results into families](../guides/organize-families.md).
5. [Display the families on a stereonet](../guides/display-a-stereonet.md), then export your results.

## Step 1: Create and save a project

1. Start ColtopGIS. A new project opens.
2. Select **Project > Save as...**.
3. Enter the name `my-first-project`, then save.

The title bar shows the name of the project. The project file has the extension `.c2p`.

## Step 2: Build the Coltop raster

1. Select **Structural Analysis > Coltop > Build Raster...**.
2. In **Input DEM**, next to **Open**, select `terrain.tif`.
3. Leave the algorithm set to **Sharp (Zevenbergen)**.
4. Leave **Add file to display** selected.
5. In **Coltop File**, choose a folder and enter the name `terrain-coltop`.
6. Click **Build**.

ColtopGIS computes the raster and adds `terrain-coltop.c2d` to the map.

<!-- TODO SCREENSHOT:
Build Raster dialog with terrain.tif selected in Input DEM and terrain-coltop.c2d in Output.
Expected filename: assets/screenshots/build-raster-dialog.png (replaces the previous version)
-->

## Step 3: Read the map

1. Select **View > Zoom to Fit** to see the whole raster.
2. Move the pointer over the map. The status bar shows the dip, dip direction, and altitude under the pointer.
3. Compare the values with the colors:
    - White areas are flat.
    - Pale colors are gentle slopes.
    - Strong colors are steep slopes.
    - The hue changes with the direction that the slope faces.

[The Coltop color scheme](../concepts/coltop-color-scheme.md) explains how to read the colors.

![Coltop raster of a mountain in the main window, where each color shows the orientation of a slope](../assets/screenshots/coltop-raster-map.png)

## Step 4: Measure dips

1. In the table of contents, make sure that the dip layer is selected for display.
2. Select **Structural Analysis > Coltop > Dip tool**.
3. Click about ten points on an area of uniform color.

Each click adds a dip symbol to the map. ColtopGIS records the dip, dip direction, and altitude of the raster at that point.

## Step 5: Display the stereonet

1. Select **Display > Stereonet**. The stereonet window opens.
2. Look at the points. Each one is the pole of a dip that you measured.

Because you clicked an area of uniform color, the poles form a cluster. If you measure dips on another color, you get a second cluster.

![Stereonet window with the measured dips plotted as points on the Coltop color wheel](../assets/screenshots/stereonet-first-cluster.png)

## Step 6: Save your work

Select **Project > Save**.

## Expected results

You now have:

- a project, `my-first-project.c2p`, that contains your dips
- a Coltop raster, `terrain-coltop.c2d`, that you can reuse in other projects

## Next steps

- [Organize your dips into families](../guides/organize-families.md) to separate the clusters.
- [Adjust the colors](../guides/adjust-the-colors.md) to highlight one range of slopes.
