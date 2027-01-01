---
description: Every command in the menus and toolbars of the ColtopGIS main window.
---

# Menus and toolbars

This page lists the commands of the main window. For the other windows, see [Data Manager](data-manager.md) and [Display a stereonet](../guides/display-a-stereonet.md).

On macOS, press ++cmd++ instead of ++ctrl++.

## Project

| Command | Shortcut | Description |
| --- | --- | --- |
| **New** | ++ctrl+n++ | Creates an empty project |
| **Open...** | ++ctrl+alt+o++ | Opens a project |
| **Recent** | | Lists the projects that you used recently |
| **Save** | ++ctrl+s++ | Saves the project |
| **Save as...** | ++ctrl+shift+s++ | Saves the project under another name |
| **Settings...** | | Opens the [project settings](project-settings.md) |
| **Exit** | | Closes ColtopGIS. On macOS, **Quit** is in the **ColtopGIS** menu. |

## Data

| Command | Shortcut | Description |
| --- | --- | --- |
| **Link data...** | ++ctrl+o++ | [Adds files](../guides/link-layers.md) to the project |
| **Unlink data...** | ++ctrl+w++ | Removes layers from the project, without deleting the files |
| **Merge DEM...** | | [Combines terrain models](../guides/merge-terrain-models.md) into one file |
| **Reproject raster...** | | [Converts a raster](../guides/reproject-a-raster.md) to another coordinate system |
| **Create Hillshade...** | | [Creates a shaded relief](../guides/create-a-hillshade.md) from a terrain model |
| **Import Points...** | | [Imports dips](../guides/import-dips.md) from a CSV file or a shapefile |
| **Import Polygons...** | | [Imports polygons](../guides/import-polygons.md) from a shapefile |

## Selection

| Command | Shortcut | Description |
| --- | --- | --- |
| **Select tool** | ++v++ | [Selects features](../guides/select-and-delete-features.md) on the map |
| **Clear selection** | | Clears the selection. Available when features are selected. |

## View

| Command | Shortcut | Description |
| --- | --- | --- |
| **Zoom tool** | ++z++ | Zooms in. Hold ++ctrl++ to zoom out. |
| **Pan tool** | ++h++ | Moves the map |
| **Zoom to Fit** | ++ctrl+0++ | Shows all the layers |
| **Zoom to layer** | ++ctrl+1++ | Shows the layer selected in the table of contents |

## Structural Analysis

### Coltop

| Command | Shortcut | Description |
| --- | --- | --- |
| **Dip tool** | ++d++ | [Records a dip](../guides/measure-dips.md) where you click |
| **Polygon tool** | ++a++ | [Draws a polygon](../guides/draw-polygons.md) |
| **Modify Polygon** | ++m++ | Moves the vertices of the selected polygon |
| **Delete feature** | ++delete++ (++backspace++ on macOS) | [Deletes the selected features](../guides/select-and-delete-features.md#delete-dips-or-polygons) without confirmation |
| **Build Raster...** | | [Creates a Coltop raster](../guides/build-a-coltop-raster.md) from a terrain model |
| **Export to colored raster...** | | [Saves the map](../guides/export-a-colored-raster.md) as a color image |

### Profile

| Command | Shortcut | Description |
| --- | --- | --- |
| **Create polyline...** | | [Draws the line](../guides/create-profiles.md) of a profile |
| **View...** | ++ctrl+v++ | Shows the profile of the selected line. You can [export it](../guides/create-profiles.md#step-3-export-the-profile) from the profile window. |

## Display

| Command | Shortcut | Description |
| --- | --- | --- |
| **Data Manager...** | ++ctrl+d++ | Opens the [Data Manager](data-manager.md) |
| **Log window...** | ++ctrl+l++ | Opens the messages of the application |
| **Preferences** | | Opens the [preferences](preferences.md). On macOS, this command is in the **ColtopGIS** menu. |
| **Inspector** | ++ctrl+i++ | Shows or hides the [Inspector](../getting-started/user-interface.md#inspector) |
| **Stereonet** | | Shows or hides the [stereonet](../guides/display-a-stereonet.md) |

## Help

| Command | Description |
| --- | --- |
| **About** | Shows the version. On macOS, this command is in the **ColtopGIS** menu. |
| **User Manual** | Opens this documentation in your web browser |
| **Website** | Opens the [Terranum website](https://www.terranum.ch/) in your web browser |
| **Check for updates** | Looks for a new version of ColtopGIS |

## Toolbar


The toolbar of the main window contains these buttons:

| Button | Icon | Same as |
| --- | --- | --- |
| Select | ![Select button](../assets/images/toolbar/select.svg){ .toolbar-icon } | **Selection > Select tool** |
| Zoom to fit | ![Zoom to fit button](../assets/images/toolbar/zoom-to-fit.svg){ .toolbar-icon } | **View > Zoom to Fit** |
| Zoom | ![Zoom button](../assets/images/toolbar/zoom.svg){ .toolbar-icon } | **View > Zoom tool** |
| Pan | ![Pan button](../assets/images/toolbar/pan.svg){ .toolbar-icon } | **View > Pan tool** |
| Data Manager | ![Data Manager button](../assets/images/toolbar/data-manager.svg){ .toolbar-icon } | **Display > Data Manager...** |
| Dip tool | ![Dip tool button](../assets/images/toolbar/dip-tool.svg){ .toolbar-icon } | **Structural Analysis > Coltop > Dip tool** |
| Polygon tool | ![Polygon tool button](../assets/images/toolbar/polygon-tool.svg){ .toolbar-icon } | **Structural Analysis > Coltop > Polygon tool** |
| Inspector | ![Inspector button](../assets/images/toolbar/inspector.svg){ .toolbar-icon } | **Display > Inspector** |
| Stereonet | ![Stereonet button](../assets/images/toolbar/stereonet.svg){ .toolbar-icon } | **Display > Stereonet** |
| Settings | ![Settings button](../assets/images/toolbar/settings.svg){ .toolbar-icon } | **Project > Settings...** |
| View profile | ![View profile button](../assets/images/toolbar/view-profile.svg){ .toolbar-icon } | **Structural Analysis > Profile > View...** |



## Related topics

- [Keyboard shortcuts](keyboard-shortcuts.md)
- [User interface overview](../getting-started/user-interface.md)
