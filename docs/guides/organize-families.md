---
description: Create families, assign dips and polygons to them, and choose which ones to display.
---

# Organize data into families

A family groups dips and polygons that belong together, such as the measurements of one set of joints. Each family has a name, a description, and a color. A new project contains one family, named **Default**.

## Open the list of families

1. Select **Display > Data Manager...** or press ++ctrl+d++.
2. Select **Families**.

![Data Manager with the list of families](../assets/screenshots/data-manager-families.png)

## Create a family

1. Select **Family > Add...**.
2. Fill in the dialog, then confirm.

| Option | Description |
| --- | --- |
| **Name** | Name shown in the lists and on the stereonet |
| **Description** | Optional text |
| **Color** | Color of the dips and polygons of the family |
| **Displayed in the GIS** | Shows the dips of the family on the map |

ColtopGIS also adds a layer for the family to the stereonet.

## Use a family for new data

1. Select **Display > Inspector**.
2. Next to **Active familly**, click **Change...**.
3. Select the family, then confirm.

New dips and polygons go to this family. When you import data, ColtopGIS proposes this family, and you can choose another one.

## Move existing data to another family

1. In the Data Manager, select **Dip** or **Polygon**.
2. Select the rows to change.
3. Select **Dip > Change Family...** or **Polygons > Change Family...**.
4. Choose which selection to use:
    - **Use selection from Data manager** changes the rows selected in the table.
    - **Use selection from Viewer** changes the features selected on the map. For polygons, the option is named **Use selection from GIS Viewer**.
5. Select the new family, then confirm.

If you move a polygon to another family, the dips that you computed from it stay in their family.

## Edit a family

1. Double-click the family in the list, or select it and select **Family > Edit...**.
2. Change the options, then confirm.

The map and the stereonet use the new color immediately.

### Hide a family on the map

Edit the family and clear **Displayed in the GIS**. The dips are hidden on the map, but they stay in the project. To hide the family on the stereonet, see [Choose what the stereonet displays](display-a-stereonet.md#choose-what-the-stereonet-displays).

## Remove a family

!!! danger "The dips of the family are deleted"

    When you remove a family, ColtopGIS deletes all its dips and its layer on the stereonet, without asking for confirmation. You can't undo this action.

1. [Move the dips and polygons](#move-existing-data-to-another-family) that you want to keep to another family.
2. Save the project.
3. Select the family in the list.
4. Select **Family > Remove...**.

A project must always contain at least one family, so you can't remove the last one.

<!-- TODO: Verify what happens to polygons that still belong to a removed family. -->

## Related topics

- [Style layers](style-layers.md)
- [Measure dips](measure-dips.md)
- [Display a stereonet](display-a-stereonet.md)
