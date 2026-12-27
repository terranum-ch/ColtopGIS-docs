---
description: Show where poles concentrate on a stereonet.
---

# Create a density map

When a stereonet contains thousands of points, they hide one another. A density map counts the poles in each part of the diagram and shows where they concentrate.

## Prerequisites

- The project contains dips.
- The stereonet uses the [projection](display-a-stereonet.md#change-the-projection-and-the-units) that you want. A density map works only with the projection used to create it.

## Create the map

1. Select **Display > Data Manager...**.
2. Under **Stereonet**, select **Density**.
3. Select **Stereonet > Add Density...**.
4. Select a family, or **All families**.
5. Set the options, then finish the wizard.
6. Open the stereonet to see the result.

| Option | Description |
| --- | --- |
| **Name** | Name shown in the lists. It is required. |
| **Colour** | Main color of the map. Cells with more poles have a stronger color. |
| **Quality** | Number of cells across the diagram. **Coarse** gives large cells, and **Smooth** gives small ones. |

<!-- TODO SCREENSHOT:
Stereonet with a density map computed on all the families.
Expected filename: assets/screenshots/stereonet-density.png
-->

### Choose the quality

- With few dips, stay close to **Coarse**. With small cells, most of them would contain one pole or none.
- With many dips, move toward **Smooth** to see more detail.

You can't change the quality later. Create several maps to compare them.

## Read the result

Cells without any pole are transparent. The table in the Data Manager shows the number of dips, the highest number of poles in a cell, and the projection.

To make the map easier to read, [hide the background color and the families](display-a-stereonet.md#choose-what-the-stereonet-displays).

## Edit or remove a density map

- To change the name or the color, double-click the map in the list, or select **Stereonet > Edit...**.
- To remove it, select **Stereonet > Remove**. ColtopGIS doesn't ask for confirmation.

## Notes and limitations

- A density map doesn't update itself. If you add or delete dips, create it again.
- If you change the projection of the stereonet, ColtopGIS hides the density maps made with the other projection and shows a warning.
- Density maps are missing from [vector exports](export-a-stereonet.md). Export the stereonet as a bitmap.

## Related topics

- [Stereonets](../concepts/stereonets.md)
- [Display a stereonet](display-a-stereonet.md)
- [Export a stereonet](export-a-stereonet.md)
