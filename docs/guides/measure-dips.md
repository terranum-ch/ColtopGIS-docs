---
description: Record the dip and dip direction of points on the map.
---

# Measure dips

Use the dip tool to record the orientation of the terrain at a point. Each click creates a dip with four values: dip, dip direction, altitude, and family.

## Prerequisites

- The project contains a [Coltop raster](build-a-coltop-raster.md).
- The dip layer is visible in the table of contents.

If one of these conditions isn't met, the dip tool isn't available.

## Choose the family and the raster

1. Select **Display > Inspector** or press ++ctrl+i++.
2. Check the **Active familly**. New dips go to this family.
3. Check the **Active C2D**. New dips take their values from this raster.
4. To replace one of them, click **Change...**.

## Add dips

1. Select **Structural Analysis > Coltop > Dip tool** or press ++d++.
2. Click the map at each point that you want to measure.

A symbol appears at each point. If the stereonet window is open, it also shows the new dips.

<!-- TODO SCREENSHOT:
Map with several dips measured on a Coltop raster, in two families.
Expected filename: assets/screenshots/measured-dips.png
-->

## See the values

- To label the dips, right-click the dip layer in the table of contents and select **Label**.
- To list all the values, select **Display > Data Manager...**, then **Dip**.

## Practical example

To characterize a rock face:

1. Create a family for the face. See [Organize data into families](organize-families.md).
2. Select this family in the Inspector.
3. Click 20 to 30 points spread over the area of uniform color.
4. [Add the mean of the family](add-stereonet-data.md#add-the-mean-of-a-family) to the stereonet.

To use all the cells of the face instead of a sample, [draw a polygon and compute its dips](draw-polygons.md#compute-the-dips-inside-a-polygon).

## Notes and limitations

- A dip keeps the values that it had when you created it. It doesn't change if you select another raster.
- To correct a dip, delete it and create a new one.
- There is no undo command.

## Related topics

- [Select and delete features](select-and-delete-features.md)
- [Import dips](import-dips.md)
- [Display a stereonet](display-a-stereonet.md)
