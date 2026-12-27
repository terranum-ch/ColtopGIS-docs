---
description: Import field measurements from a CSV file or a shapefile.
---

# Import dips

Import points from a CSV file or a shapefile to add field measurements to your project. ColtopGIS can read the dip and dip direction from the file, or compute them from a Coltop raster.

## Prerequisites

Your file is one of the following:

- a CSV file (`.csv`) with a header row that names the columns
- a point shapefile (`.shp`)

Coordinates must be in the same coordinate system as your map. Dip and dip direction must be in degrees.

### Example of a CSV file

```csv title="field-measurements.csv"
x,y,dip,dir,altitude
500120.5,150310.2,42.0,118.5,812.4
500134.1,150298.7,39.5,121.0,808.9
500151.8,150322.6,71.0,245.5,815.2
```

If the names of the columns contain `x`, `y`, `dip`, `dir`, or `altitude`, the wizard selects them for you.

<!-- TODO: Verify the separators and character encodings accepted for CSV files. -->

## Import the file

1. Select **Display > Inspector** and check the **Active familly**. All the imported dips go to this family.
2. Select **Data > Import Points...**.
3. Select the file, then open it.
4. Follow the pages of the wizard. The pages depend on your choices.

### Position

Select **Import geometries** to give each dip a position on the map. For a CSV file, choose the **X** and **Y** columns on the next page.

If you don't import the geometries, the dips appear in the tables and on the stereonet, but not on the map.

### Data

| Option | Use it when |
| --- | --- |
| **Import dip / dip direction data** | The file contains measurements. |
| **Compute dip / dip direction based on position** | The file contains positions only. ColtopGIS reads the values from the active Coltop raster. |

The second option requires **Import geometries** and an active Coltop raster.

### Data columns

If you import the measurements, select the columns for **Dip** and **Dip-direction**. To import elevations too, select **Import Altitude** and choose the column.

Click **Finish** to start the import.

<!-- TODO SCREENSHOT:
Import wizard on the page that selects the dip and dip direction columns.
Expected filename: assets/screenshots/import-dips-columns.png
-->

## Expected results

A message shows the number of imported dips. The new dips have the color of the active family.

If you computed the values from a raster, ColtopGIS ignores the points outside it and tells you how many there were.

## Notes and limitations

- Imported files use a dip direction, not a strike. If your measurements use the strike with the right-hand rule, add 90° to get the dip direction, then subtract 360° if the result is 360° or more.
- To keep field data separate from map data, create a family for the import.

## Related topics

- [Organize data into families](organize-families.md)
- [Display a stereonet](display-a-stereonet.md)
- [Compare field measurements with a DTM](../tutorials/compare-field-measurements.md)
