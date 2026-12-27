---
description: Add your own points and planes to a stereonet, and compute the mean orientation of a family.
---

# Add points, planes, and means

Add your own data to the stereonet to compare it with your measurements. You can add an orientation that you know, or the mean of a family.

## Open the list of user data

1. Select **Display > Data Manager...**.
2. Under **Stereonet**, select **User data**.

## Add a point or a plane

1. Select **Stereonet > Add Point...**.
2. Fill in the dialog, then confirm.

| Option | Description |
| --- | --- |
| **Name** | Name shown in the lists |
| **Dip** | From 0 to 89.99 degrees |
| **Dip direction** | From 0 to 359.99 degrees |
| **Display** | **Pole to plane** draws a point, and **Plane** draws a great circle |
| Color | Color of the point or plane |

For example, add the orientation of a road cut as a plane to compare it with the families of joints.

## Add the mean of a family

1. Select **Stereonet > Add Mean...**.
2. Select a family, then continue.
3. Enter a name, and choose the display and the color.
4. Finish the wizard.

<!-- TODO SCREENSHOT:
Stereonet with two families and the mean of each family.
Expected filename: assets/screenshots/stereonet-means.png
-->

### Read the statistics

1. Double-click the mean in the list.
2. Open the **Informations** tab.

The tab shows:

- the mean dip and dip direction
- the unimodal score
- the family
- the number of dips used

!!! note "A mean doesn't update itself"

    ColtopGIS computes the mean when you add it. If you change the dips of the family, remove the mean and add it again.

## Edit or remove an item

- To change the name, display, or color, double-click the item.
- To remove an item, select it, then select **Stereonet > Remove**. ColtopGIS doesn't ask for confirmation.

## Notes and limitations

A mean describes a single group of orientations. If a family contains several groups, the mean falls between them and has no geological meaning. Check the shape of the cluster on the stereonet first.

## Related topics

- [Organize data into families](organize-families.md)
- [Display a stereonet](display-a-stereonet.md)
