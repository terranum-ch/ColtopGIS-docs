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
| **View...** | ++ctrl+v++ | Shows the profile of the selected line |
| **Export...** | | Saves the profile to a spreadsheet |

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
| **User Manual** | Opens the manual in your web browser |
| **Website** | Opens the ColtopGIS website in your web browser |
| **Check for updates** | Has no effect in ColtopGIS 1.2 |

<!-- TODO: Verify the web pages that the User Manual and Website commands open. -->

## Toolbar

The toolbar of the main window contains these buttons:

| Button | Same as |
| --- | --- |
| Select | **Selection > Select tool** |
| Zoom to fit | **View > Zoom to Fit** |
| Zoom | **View > Zoom tool** |
| Pan | **View > Pan tool** |
| Data Manager | **Display > Data Manager...** |
| Dip tool | **Structural Analysis > Coltop > Dip tool** |
| Polygon tool | **Structural Analysis > Coltop > Polygon tool** |
| Inspector | **Display > Inspector** |
| Stereonet | **Display > Stereonet** |
| Settings | **Project > Settings...** |
| View profile | **Structural Analysis > Profile > View...** |

<!-- TODO SCREENSHOT:
Toolbar of the main window, with a number on each button.
Expected filename: assets/screenshots/main-toolbar.png
-->

## Related topics

- [Keyboard shortcuts](keyboard-shortcuts.md)
- [User interface overview](../getting-started/user-interface.md)
