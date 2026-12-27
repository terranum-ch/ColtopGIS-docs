---
description: The tables of the Data Manager and the commands available for each one.
---

# Data Manager

The Data Manager shows the content of the project in tables. Use it to check values, work on many features at once, and edit families and stereonet data.

## Open the Data Manager

Select **Display > Data Manager...** or press ++ctrl+d++.

The left side lists the types of data. Select one to display its table. The menus and the toolbar change with the table.

<!-- TODO SCREENSHOT:
Data Manager with the table of dips.
Expected filename: assets/screenshots/data-manager-dips.png
-->

## Content

| Item | Content |
| --- | --- |
| **Main > GIS layers** | Path and file name of each layer |
| **Coltop > Dip** | All the dips |
| **Coltop > Polygon** | All the polygons |
| **Coltop > Families** | All the families |
| **Stereonet > Generic data** | Background, topographic direction, and families shown on the stereonet |
| **Stereonet > User data** | Points, planes, and means that you added |
| **Stereonet > Density** | Density maps |

The **Main > History** item has no content in ColtopGIS 1.2.

To sort a table of dips, families, or stereonet data, click the header of a column. Click it again to reverse the order.

## Dip

Columns: **Dip**, **Dip Direction**, **Altitude**, **Family**, **X**, and **Y**.

| Command | Description |
| --- | --- |
| **Dip > Select Dips** | Selects the rows of the table on the map |
| **Dip > Change Family...** | [Moves dips](../guides/organize-families.md#move-existing-data-to-another-family) to another family |
| **Dip > Copy to clipboard** | [Copies dips](../guides/export-dips-and-polygons.md#copy-dips-to-a-spreadsheet) for a spreadsheet |
| **Dip > Export dips...** | [Creates a shapefile](../guides/export-dips-and-polygons.md#export-dips-to-a-shapefile) |

Double-click a row to add it to the map selection or to remove it.

## Polygon

Columns: **Id**, **Family**, and **Description**.

| Command | Description |
| --- | --- |
| **Polygons > Select** | Selects the rows of the table on the map |
| **Polygons > Change Family...** | Moves polygons to another family |
| **Polygons > Edit Description...** | Changes the description of a polygon |
| **Polygons > Compute dips...** | [Creates the dips](../guides/draw-polygons.md#compute-the-dips-inside-a-polygon) inside the polygons |
| **Polygons > Export...** | Saves all the polygons to a shapefile |

## Families

Columns: **Name**, **Description**, **Color**, and **Visible**.

| Command | Description |
| --- | --- |
| **Family > Add...** | [Creates a family](../guides/organize-families.md#create-a-family) |
| **Family > Remove...** | [Removes the family and its dips](../guides/organize-families.md#remove-a-family), without confirmation |
| **Family > Edit...** | Changes the selected family |

## Stereonet

=== "Generic data"

    Columns: **Name**, **Color**, **Display type**, and **Size**.

    | Command | Description |
    | --- | --- |
    | **Stereonet > Edit** | [Changes the look](../guides/display-a-stereonet.md#change-the-look-of-a-layer) of the selected layer |

=== "User data"

    Columns: **Name**, **Color**, **Dip**, **Dip-Dir**, and **Display type**.

    | Command | Description |
    | --- | --- |
    | **Stereonet > Add Point...** | [Adds a point or a plane](../guides/add-stereonet-data.md#add-a-point-or-a-plane) |
    | **Stereonet > Add Mean...** | [Adds the mean of a family](../guides/add-stereonet-data.md#add-the-mean-of-a-family) |
    | **Stereonet > Remove** | Removes the selected item, without confirmation |

    Double-click an item to edit it.

=== "Density"

    Columns: **Name**, **Color**, **Dip number**, **Max value**, **Granularity**, and **Stereonet**.

    | Command | Description |
    | --- | --- |
    | **Stereonet > Add Density...** | [Creates a density map](../guides/create-a-density-map.md) |
    | **Stereonet > Edit...** | Changes the name or the color |
    | **Stereonet > Remove** | Removes the selected map, without confirmation |

## Close the Data Manager

Select **Data Manager > Close** or press ++ctrl+w++.

## Related topics

- [Organize data into families](../guides/organize-families.md)
- [Export dips and polygons](../guides/export-dips-and-polygons.md)
