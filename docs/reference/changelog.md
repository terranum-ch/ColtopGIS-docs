---
description: New features and changes in each version of ColtopGIS.
---

# Changelog

This page summarizes what changed in each version. To find your version, open the [About dialog](../getting-started/installation.md#check-the-installation) or look at the status bar. For the Beta versions, see [History](history.md).

## Version 1.2

In development.

### New

- [Merge terrain models](../guides/merge-terrain-models.md), [reproject rasters](../guides/reproject-a-raster.md), and [create hillshades](../guides/create-a-hillshade.md) from the **Data** menu.
- Select a terrain model of the project directly when you [build a Coltop raster](../guides/build-a-coltop-raster.md).
- [Organize layers in groups](../guides/style-layers.md#organize-layers-in-groups), saved with the project.
- Show the [properties of a layer](../guides/link-layers.md#check-the-properties-of-a-layer), and get a warning when coordinate systems differ.
- [Select dips on the stereonet](../guides/display-a-stereonet.md#select-dips-on-the-stereonet).
- Choose the family when you import points and polygons, and the spacing when you [compute dips from polygons](../guides/draw-polygons.md#compute-the-dips-inside-a-polygon).
- Web Map Service layers are saved with the project.
- Send anonymous statistics and crash reports, which you can [turn off](preferences.md#telemetry).
- Installers for Windows, macOS, and Linux. Windows no longer requires administrator rights.

### Improved

- Coltop rasters are compressed, and faster to build and export.
- The table of dips opens faster, and changing a family is faster.
- Profiles are [exported to `.xlsx` files](../guides/create-profiles.md#step-3-export-the-profile) directly from the profile window.
- Planes on the stereonet use the exact Schmidt projection.

### Fixed

- Planes are displayed again on the stereonet.
- The map, the stereonet, and the Data Manager stay synchronized.
- Deleting dips marks the project as modified.

## Version 1.1

Not officially released. Developed between March 2015 and December 2026.

- New icons in all the toolbars.
- The **Window** menu is now named **Display**.
- The application no longer expires.
- Display problems fixed in the preferences and in the stereonet dialogs.
