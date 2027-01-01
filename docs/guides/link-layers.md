---
description: Add GIS files to a project, or remove them from it.
---

# Link and unlink layers

Link a file to display it in your project. ColtopGIS doesn't copy the file: the project remembers where it is.

## Link layers

1. Select **Data > Link data...** or press ++ctrl+o++.
2. Select one or more files. To see only one type of file, change the filter of the dialog.
3. Open the files.

Each file becomes a layer in the table of contents.

You can also drag files from your file manager to the table of contents.

For the list of file types, see [Supported formats](../reference/supported-formats.md).

### Overviews

When you link a large raster for the first time, ColtopGIS can build overviews, which are reduced copies that make the display faster. This can take some time. To turn it off, clear **Build overviews** in the [preferences](../reference/preferences.md#general).

### Active Coltop raster

The first Coltop raster (`.c2d`) that you link becomes the active one. It provides the values for new dips and for the status bar. To choose another one:

1. Select **Display > Inspector**.
2. Next to **Active C2D**, click **Change...**.
3. Select a raster, then confirm.

## Unlink layers

1. Select **Data > Unlink data...** or press ++ctrl+w++.
2. Select the layers to remove.
3. Confirm.

The files stay on your disk. The dip and polygon layers of the project are not in the list because you can't remove them.

## Check the location of a layer

1. Select **Display > Data Manager...**.
2. Select **GIS layers**.

The table shows the path and file name of each layer.

## Check the properties of a layer

In the table of contents, right-click the layer and select **Properties...**. The window shows the file, format, coordinate system, and extent. It also shows the size, data type, and pixel size of a raster, or the number of features and the attributes of a shapefile.

## Notes and limitations

- All the layers must use the same coordinate system. ColtopGIS shows a warning if a new layer uses a different one. You can [reproject a raster](reproject-a-raster.md), but not a shapefile.
- If you move a file after you link it, the project can't find it. Return the file to its previous location, or link it again.

## Related topics

- [Projects, layers, and data](../concepts/projects-layers-and-data.md)
- [Style layers](style-layers.md)
- [Navigate the map](navigate-the-map.md)
