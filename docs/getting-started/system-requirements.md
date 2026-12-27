---
description: Operating systems, disk space, and data required to use ColtopGIS.
---

# System requirements

This page lists what you need to run ColtopGIS and to follow this documentation.

## Operating systems

ColtopGIS is a desktop application for Windows, macOS, and Linux.

<!-- TODO: Verify the minimum version of Windows and macOS, the supported Linux distributions, and the processor architectures of the distributed packages. -->
<!-- TODO: Verify the minimum and recommended memory and screen resolution. -->

Ask your ColtopGIS provider which versions of these systems your package supports.

## Disk space

Plan for disk space next to your data:

- A Coltop raster stores three values per cell: elevation, dip, and dip direction. It takes up space in addition to the terrain model.
- ColtopGIS creates overviews, which are reduced copies that speed up the display, when you link a large raster for the first time. You can [turn this option off](../reference/preferences.md#general).

You also need permission to write in the folder that contains your project.

## Data

To create an orientation map, you need a terrain model that meets these conditions:

- one band of elevation values
- a position on the map and a cell size
- projected coordinates, not longitude and latitude
- north at the top, without rotation

See [Supported formats](../reference/supported-formats.md) for the list of file types.

## Internet connection

You don't need an internet connection to create, analyze, or export data. You need one to display web map services and to open the links of the **Help** menu.

## Related topics

- [Installation](installation.md)
- [Supported formats](../reference/supported-formats.md)
