---
description: Select dips, polygons, and other features on the map or in a table, and delete them.
---

# Select and delete features

Select features to highlight them, change their family, export them, or delete them.

## Select on the map

1. In the table of contents, select the layer that contains the features.
2. Select **Selection > Select tool** or press ++v++.
3. Click a feature, or drag a rectangle around several features.

The selected features change color, and the status bar shows how many are selected. A new selection replaces the previous one.

The select tool works on one layer at a time. If nothing is selected, check that the correct layer is selected in the table of contents.

To clear the selection, select **Selection > Clear selection**.

## Select in the Data Manager

1. Select **Display > Data Manager...**, then **Dip** or **Polygon**.
2. Select rows in the table.
3. Select **Dip > Select Dips** or **Polygons > Select**.

The features are now selected on the map. For dips, you can also double-click a row to add it to the map selection or to remove it. A check mark identifies the selected rows.

If the stereonet is open, it highlights the selected dips. You can also [select dips on the stereonet](display-a-stereonet.md#select-dips-on-the-stereonet). See [Stereonet settings](display-a-stereonet.md#change-the-projection-and-the-units).

## Delete dips or polygons

1. Select the features on the map.
2. Select **Structural Analysis > Coltop > Delete feature**, or press ++delete++ (++backspace++ on macOS).

!!! danger "You can't undo a deletion"

    ColtopGIS deletes the features immediately, without asking for confirmation. Save the project before a large deletion. To get the features back, open the project again without saving it.

If both dips and polygons are selected, ColtopGIS deletes the dips only. Use the command again to delete the polygons.

## Change the color of the selection

Change **Selection color** in the [preferences](../reference/preferences.md#general).

## Related topics

- [Data Manager](../reference/data-manager.md)
- [Organize data into families](organize-families.md)
- [Export dips and polygons](export-dips-and-polygons.md)
