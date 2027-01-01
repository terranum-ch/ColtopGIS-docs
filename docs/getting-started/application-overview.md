---
description: What ColtopGIS does, who it is for, and how its main features fit together.
---

# Application overview

ColtopGIS displays and analyzes the slope and orientation of terrain. This page explains what you can do with it and how its main features work together.

## What ColtopGIS is for

A terrain model stores one elevation per cell. From these elevations, ColtopGIS computes how steep each cell is and which way it faces, then shows both values with a single color. Cells that face the same way share the same color, so the planes that shape a rock slope stand out.

ColtopGIS suits work in fields such as:

- structural geology and rock mechanics
- engineering geology
- natural hazard studies

## What you can do

Prepare terrain models
:   [Merge tiles](../guides/merge-terrain-models.md), [reproject rasters](../guides/reproject-a-raster.md) to another coordinate system, and [create hillshades](../guides/create-a-hillshade.md).

Map orientations
:   [Build a Coltop raster](../guides/build-a-coltop-raster.md) from a terrain model, then [tune the colors](../guides/adjust-the-colors.md) to bring out the slopes that interest you.

Measure dips
:   [Click the map](../guides/measure-dips.md) to record the dip, dip direction, and altitude of a point. You can also [compute every dip inside a polygon](../guides/draw-polygons.md#compute-the-dips-inside-a-polygon).

Classify data
:   [Sort dips and polygons into families](../guides/organize-families.md), each with its own name and color.

Analyze orientations
:   [Display a stereonet](../guides/display-a-stereonet.md), compute the [mean orientation](../guides/add-stereonet-data.md#add-the-mean-of-a-family) of a family, and create [density maps](../guides/create-a-density-map.md).

Draw terrain profiles
:   [Compare the elevation of several rasters](../guides/create-profiles.md) along a line.

Exchange data
:   [Import field measurements](../guides/import-dips.md) and [polygons](../guides/import-polygons.md). Export dips, polygons, colored maps, stereonets, and profiles.

## How the main objects relate

```mermaid
flowchart TD
    P[Project] --> L[Linked layers]
    P --> D[Dips]
    P --> G[Polygons]
    P --> F[Families]
    L --> C[Coltop raster]
    C -->|gives the values of| D
    F -->|classify| D
    F -->|classify| G
    D -->|plotted on| S[Stereonet]
```

- A **project** is one file with the extension `.c2p`. It contains your dips, polygons, families, and settings.
- **Linked layers** are your GIS files, such as terrain models and shapefiles. They stay where they are on your disk, and the project remembers their location.
- A **Coltop raster** is a file with the extension `.c2d`. It contains the elevation, dip, and dip direction of each cell.

For more detail, see [Projects, layers, and data](../concepts/projects-layers-and-data.md).

## Notes and limitations

- All the layers of a project must use the same coordinate system. ColtopGIS shows a warning if they differ, and doesn't align them. You can [reproject a raster](../guides/reproject-a-raster.md) to a new file.
- A terrain model must use projected coordinates, for example in meters, and not degrees.
- The interface is available in English only.

## Related topics

- [Quick start tutorial](quick-start.md)
- [User interface overview](user-interface.md)
- [Slope and orientation](../concepts/slope-and-orientation.md)
