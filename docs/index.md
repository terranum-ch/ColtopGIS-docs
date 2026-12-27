---
title: Home
description: User documentation for ColtopGIS, a desktop GIS for analyzing the slope and orientation of terrain.
hide:
  - toc
---

# ColtopGIS documentation

ColtopGIS is a desktop geographic information system (GIS) for analyzing the shape of terrain. It turns a digital terrain model (DTM) into a color map in which every color stands for one orientation in space. On that map, you can recognize the faces of a rock slope, measure their dip, sort them into families, and plot them on a stereonet.

[Start the tutorial](getting-started/quick-start.md){ .md-button .md-button--primary }
[Discover the application](getting-started/application-overview.md){ .md-button }

![Four ColtopGIS windows: the main window with a Coltop map and dip symbols, a stereonet, a terrain profile, and the Data Manager with a table of dips](assets/screenshots/all-windows.png){ width=100% }

## Find your way

<div class="grid cards" markdown>

-   :lucide-rocket:{ .lg .middle } **Getting started**

    ---

    Install ColtopGIS, learn the interface, and create your first orientation map.

    [Get started](getting-started/index.md)

-   :lucide-list-checks:{ .lg .middle } **How-to guides**

    ---

    Follow short procedures for one task at a time: build a raster, measure dips, export a stereonet.

    [Browse the guides](guides/index.md)

-   :lucide-compass:{ .lg .middle } **Concepts**

    ---

    Understand dip, dip direction, the Coltop color scheme, and stereonets.

    [Read the concepts](concepts/index.md)

-   :lucide-book-open:{ .lg .middle } **Reference**

    ---

    Look up a menu, a setting, a file format, or a keyboard shortcut.

    [Open the reference](reference/index.md)

</div>

## From terrain model to orientation analysis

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

1. [Build a Coltop raster](guides/build-a-coltop-raster.md) from your terrain model.
2. [Adjust the colors](guides/adjust-the-colors.md) to bring out the orientations you are looking for.
3. [Measure dips](guides/measure-dips.md) or [draw polygons](guides/draw-polygons.md) on the map.
4. [Organize the results into families](guides/organize-families.md).
5. [Display the families on a stereonet](guides/display-a-stereonet.md), then export your results.
