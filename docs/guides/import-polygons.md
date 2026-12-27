---
description: Add the polygons of a shapefile to the polygon layer of a project.
---

# Import polygons

Import the polygons of a shapefile to use them in your analysis, for example to compute the dips that they contain.

## Import or link

| Do this | When you want to |
| --- | --- |
| Import the polygons | Compute dips, assign families, or edit vertices |
| [Link the shapefile](link-layers.md) | Only display the polygons |

## Import the file

1. Select **Display > Inspector** and check the **Active familly**. All the imported polygons go to this family.
2. Select **Data > Import Polygons...**.
3. Select a polygon shapefile (`.shp`), then open it.

## Expected results

ColtopGIS copies the polygons to the polygon layer of the project. The description of each polygon contains the name of the source file.

## Notes and limitations

- Only the shapes are imported. The attributes of the shapefile are not.
- The shapefile must use the same coordinate system as your map.
- The imported polygons are independent of the shapefile. Later changes to the file don't affect the project.

## Related topics

- [Draw and edit polygons](draw-polygons.md)
- [Organize data into families](organize-families.md)
