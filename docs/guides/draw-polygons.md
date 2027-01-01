---
description: Draw polygons around rock faces, edit them, and compute the dips that they contain.
---

# Draw and edit polygons

Draw polygons to delimit areas such as rock faces. You can then compute the dips inside a polygon.

## Prerequisites

- The polygon layer is visible in the table of contents.
- The map displays at least one layer.
- To compute dips, the project contains a [Coltop raster](build-a-coltop-raster.md).

## Draw a polygon

1. Select **Display > Inspector** and check the **Active familly**. The new polygon goes to this family.
2. Select **Structural Analysis > Coltop > Polygon tool** or press ++a++.
3. Click the map to add each vertex.
4. Double-click to add the last vertex and close the polygon.

## Move a vertex

1. In the table of contents, select the polygon layer. Then select **Selection > Select tool** and click the polygon.
2. Select **Structural Analysis > Coltop > Modify Polygon** or press ++m++.
3. Drag a vertex to its new position. Start exactly on the vertex.

You can't add or remove vertices. To change the shape further, delete the polygon and draw it again.

## Describe a polygon

1. Select **Display > Data Manager...**, then **Polygon**.
2. Select a polygon in the table.
3. Select **Polygons > Edit Description...**.
4. Enter the description and confirm.

## Compute the dips inside a polygon

ColtopGIS creates dips at regular intervals inside the polygon, with the values of the active Coltop raster. The dips go to the family of the polygon.

1. In the Inspector, check the **Active C2D**.
2. Select **Display > Data Manager...**, then **Polygon**.
3. Select one or more polygons in the table.
4. Select **Polygons > Compute dips...**.
5. Select **Use selection from Data manager** and confirm.
6. In **One dip every (pixels)**, enter the distance between two dips, in cells. The default value is `5`, and `1` creates a dip for each cell.
7. Check **Spacing** and **Number of dips (approx.)**, then confirm.

A progress window lets you stop the operation. At the end, a message shows the number of polygons processed and dips added.

![Data Manager with the polygon table and the Polygons menu open](../assets/screenshots/data-manager-polygons.png)

!!! warning "Check the size of the polygon first"

    A polygon of 100 m × 100 m on a raster with cells of 1 m creates about 400 dips with the default value, and about 10,000 if you enter `1`. Save the project before you compute the dips of a large area.

## Notes and limitations

- If you compute the same polygon twice, you get each dip twice.
- The dips don't follow later changes to the polygon. Delete them and compute them again.
- Cells without data are ignored.

## Related topics

- [Import polygons](import-polygons.md)
- [Organize data into families](organize-families.md)
- [Create a density map](create-a-density-map.md)
