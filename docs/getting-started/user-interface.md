---
description: The main window of ColtopGIS and the windows that open next to it.
---

# User interface overview

ColtopGIS has one main window, which shows the map, and several smaller windows for data and analysis. This page explains what each part is for.

## Main window

![Main window with the toolbar at the top, the table of contents on the left, a Coltop map with dip symbols, and the status bar at the bottom](../assets/screenshots/main-window-annotated.png){ width=100% }

| Area | Purpose |
| --- | --- |
| Title bar | Shows the name of the project. An asterisk (`*`) means that the project has unsaved changes. |
| Menu bar | Gives access to every command. |
| Toolbar | Gives quick access to the map tools and the most used windows. |
| Table of contents | Lists the layers, on the left side of the window. |
| Map | Displays the visible layers. |
| Status bar | Shows information about the pointer and the selection. |

## Menus

| Menu | What you find in it |
| --- | --- |
| **Project** | Create, open, and save projects, and change the project settings. |
| **Data** | Link and unlink layers, merge and reproject rasters, create hillshades, and import points and polygons. |
| **Selection** | Select features and clear the selection. |
| **View** | Move around the map. |
| **Structural Analysis** | Build rasters, draw dips and polygons, and create profiles. |
| **Display** | Open the other windows and the preferences. |
| **Help** | Read about the application. |

On macOS, **Preferences** and **About** are in the **ColtopGIS** menu.

For a description of each command, see [Menus and toolbars](../reference/menus-and-toolbars.md).

## Table of contents

The table of contents lists the layers in drawing order. Use it to:

- show or hide a layer
- change the order of the layers by dragging them
- [organize the layers in groups](../guides/style-layers.md#organize-layers-in-groups)
- open the context menu of a layer, which contains its [style options](../guides/style-layers.md) and its [properties](../guides/link-layers.md#check-the-properties-of-a-layer)

Each project contains one dip layer and one polygon layer in addition to the files that you link.

You can also drag files from your file manager to the table of contents to link them.

## Status bar

| Part | Content |
| --- | --- |
| Coordinates | The position of the pointer, in map coordinates. |
| Selection | The number of selected features. |
| Terrain values | The dip, dip direction, and altitude under the pointer. The values come from the active Coltop raster. |
| Version | The version of ColtopGIS. |

## Other windows

| Window | How to open it | Purpose |
| --- | --- | --- |
| Inspector | **Display > Inspector** | Choose the active family and the active Coltop raster. |
| Stereonet | **Display > Stereonet** | Plot the dips and compare the families. |
| Data Manager | **Display > Data Manager...** | View and edit dips, polygons, families, and stereonet data in tables. |
| Log window | **Display > Log window...** | Read the messages of the application. |

### Inspector

The Inspector is a small window that stays available while you work on the map. It shows two choices that affect new data:

- **Active familly** is the family given to new dips and polygons.
- **Active C2D** is the Coltop raster that provides the dip values.

Click **Change...** next to a value to replace it. The first Coltop raster that you link becomes active automatically.

![Inspector](../assets/screenshots/inspector.png)

## Related topics

- [Navigate the map](../guides/navigate-the-map.md)
- [Data Manager](../reference/data-manager.md)
- [Keyboard shortcuts](../reference/keyboard-shortcuts.md)
