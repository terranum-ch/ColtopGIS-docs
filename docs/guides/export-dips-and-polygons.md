---
description: Save dips and polygons as shapefiles, or copy dips to a spreadsheet.
---

# Export dips and polygons

Export your data to use it in another application. You can create shapefiles, or copy the table of dips to a spreadsheet.

## Export dips to a shapefile

1. Select **Display > Data Manager...**, then **Dip**.
2. To export only some of the dips, select their rows.
3. Select **Dip > Export dips...**.
4. Choose which dips to export:
    - **Use selection from Viewer**: the dips selected on the map
    - **Use selection from Data manager**: the rows selected in the table
    - **All Dips**
5. Choose a folder, enter a name, and save.

The result is a point shapefile with these fields:

| Field | Content |
| --- | --- |
| `Dip` | Dip, in degrees |
| `Dip-Dir` | Dip direction, in degrees |
| `Altitude` | Altitude |
| `Family` | Name of the family |

## Copy dips to a spreadsheet

1. In the Data Manager, select **Dip**.
2. Select **Dip > Copy to clipboard**.
3. Choose which dips to copy.
4. Paste into your spreadsheet.

The data includes a header row, and each value goes to its own column.

## Export polygons to a shapefile

1. Select **Display > Data Manager...**, then **Polygon**.
2. Select **Polygons > Export...**.
3. Choose a folder, enter a name, and save.

This command always exports all the polygons. The fields are:

| Field | Content |
| --- | --- |
| `DESC` | Description of the polygon |
| `FAMILY` | Name of the family |

## Notes and limitations

A shapefile consists of several files with the same name and different extensions. Keep them together when you copy or send a shapefile.

<!-- TODO: Verify whether the exported shapefiles contain the coordinate system of the map. -->

## Related topics

- [Data Manager](../reference/data-manager.md)
- [Supported formats](../reference/supported-formats.md)
