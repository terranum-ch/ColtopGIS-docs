---
description: Solutions to common problems with ColtopGIS.
---

# Troubleshooting

Find your problem in the list and try the solutions in order. The log window (**Display > Log window...**) often gives more detail.

## Projects

### A layer is missing when I open a project

The project links to files and doesn't contain them. The file was probably moved, renamed, or deleted, or it is on a disk that isn't connected.

1. Return the file to its previous location, then open the project again.
2. If this isn't possible, link the file again with **Data > Link data...**.

To avoid the problem, keep the project and its data in one folder. See [Share a project](../concepts/projects-layers-and-data.md#share-a-project).

### An older project doesn't open

ColtopGIS upgrades older projects when it opens them, so it must be able to write to the file.

1. Check that the file isn't read-only.
2. Copy the project to a folder where you have permission to write, then open the copy.

## Coltop rasters

### The Build button isn't available

Set both **DTM File** and **Coltop File** in the dialog.

### ColtopGIS rejects my terrain model

The message gives the reason. The most frequent one is a terrain model in degrees. Convert it to a projected coordinate system with another GIS application. See [Messages about the terrain model](../guides/build-a-coltop-raster.md#messages-about-the-terrain-model).

### The whole map is white or very pale

- The terrain may be almost flat. Read the dips in the status bar.
- The color stretch may exclude the slopes. Check **Min** and **Max** in the [project settings](../reference/project-settings.md).
- The elevations and the cell size may use different units, for example feet and meters. Use a terrain model with a single unit.

### The dips are much too high or too low

Check that the elevations use the same unit as the coordinates.

### The colors are grainy

The terrain model contains noise. Build the raster again with the **Soft (Horn)** algorithm.

### "No Coltop Raster available!" appears

The command needs an active Coltop raster.

1. [Link a `.c2d` file](../guides/link-layers.md), or [build one](../guides/build-a-coltop-raster.md).
2. Select it in the [Inspector](../getting-started/user-interface.md#inspector).

## Dips and polygons

### The dip tool isn't available

- Check that the Inspector shows an **Active C2D**.
- Check that the dip layer is visible in the table of contents.

### The polygon tool isn't available

Check that the polygon layer is visible and that the map displays at least one layer.

### I don't see my dips on the map

- Check that the dip layer is visible and at the top of the table of contents.
- Check that **Displayed in the GIS** is selected for the [family](../guides/organize-families.md#hide-a-family-on-the-map).
- If you imported the dips, check that you selected **Import geometries** and that the coordinates match the map.

### I deleted features by mistake

There is no undo command. If you haven't saved the project since, open it again and choose **No** when ColtopGIS asks whether to save the changes.

### A letter shortcut doesn't work

Click the map, then press the key again.

## Stereonets

### The stereonet shows "No Data"

No layer is visible. In the stereonet window, select **Stereonet > Table of content...** and select the layers to display.

### A density map disappeared

The projection of the stereonet changed. A density map works only with the projection used to create it. Return to the previous projection and show the map again, or [create a new one](../guides/create-a-density-map.md).

### The colors are missing from an exported stereonet

SVG files don't contain the color background or the density maps. Export the stereonet as a **Bitmap**.

## Profiles

### The profile isn't displayed

1. In the table of contents, select the layer that contains the line.
2. Select exactly one line on the map.
3. Check that the line has only two points.
4. Check that the line crosses the raster.

See [Create terrain profiles](../guides/create-profiles.md#messages) for the messages.

## Related topics

- [Frequently asked questions](faq.md)
- [Before you report a problem](index.md#before-you-report-a-problem)
