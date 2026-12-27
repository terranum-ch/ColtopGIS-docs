---
description: Import compass measurements and compare them with the orientations of a terrain model.
---

# Compare field measurements with a DTM

In this tutorial, you import measurements taken with a compass and compare them with the orientations computed from a terrain model at the same places.

## Prerequisites

- You have a project that contains a [Coltop raster](../guides/build-a-coltop-raster.md) of the area.
- You have a CSV file of measurements in the same coordinate system, called `field-measurements.csv` here.

The file has this structure:

```csv title="field-measurements.csv"
x,y,dip,dir,altitude
500120.5,150310.2,42.0,118.5,812.4
500134.1,150298.7,39.5,121.0,808.9
500151.8,150322.6,71.0,245.5,815.2
```

## Overview

You import the same points twice: once with the values measured in the field, and once with values computed from the raster.

```mermaid
flowchart LR
    A[CSV file] -->|import the values| B[Family: Field]
    A -->|compute from the position| C[Family: DTM]
    R[Coltop raster] --> C
    B --> D[Stereonet]
    C --> D
```

## Step 1: Create two families

1. Select **Display > Data Manager...**, then **Families**.
2. Select **Family > Add...** and create a family named `Field`, with a dark blue color.
3. Create a second family named `DTM`, with an orange color.

## Step 2: Import the field measurements

1. Select **Display > Inspector** and set the **Active familly** to `Field`.
2. Select **Data > Import Points...** and open `field-measurements.csv`.
3. Select **Import geometries**, and check that the columns are `x` and `y`.
4. Select **Import dip / dip direction data**, and check that the columns are `dip` and `dir`.
5. Finish the wizard.

## Step 3: Compute the values from the terrain model

1. In the Inspector, set the **Active familly** to `DTM`.
2. Check that **Active C2D** is the raster of the area.
3. Select **Data > Import Points...** and open the same file.
4. Select **Import geometries**, and check the columns.
5. Select **Compute dip / dip direction based on position**.
6. Finish the wizard.

If some points are outside the raster, a message tells you how many were ignored.

## Step 4: Compare the results

1. Select **Display > Stereonet**. The two families appear in different colors.
2. In the Data Manager, under **Stereonet**, select **User data**.
3. Add the mean of each family with **Stereonet > Add Mean...**.
4. Double-click each mean and compare the values in the **Informations** tab.

To compare the measurements point by point, select **Dip** in the Data Manager, then **Dip > Copy to clipboard**. Paste all the dips into a spreadsheet and sort them by coordinates.

<!-- TODO SCREENSHOT:
Stereonet comparing field measurements and values computed from the terrain model.
Expected filename: assets/screenshots/tutorial-field-comparison.png
-->

## Interpret the differences

| Observation | Possible cause |
| --- | --- |
| Both clusters overlap | The terrain model represents the measured surfaces well. |
| The dip is lower in the terrain model | The cells are too large and smooth the relief. |
| All dip directions differ by about 90° | The field data contains strikes instead of dip directions. |
| All dip directions differ by the same few degrees | The compass wasn't corrected for magnetic declination, or the grid north differs from true north. |
| Only a few points differ | The position in the field isn't accurate enough, or the measured surface is smaller than a cell. |

## Expected results

You know whether the terrain model is detailed enough to represent the surfaces that you measured. If it is, you can extend the analysis to areas that you can't reach on foot.

## Next steps

- [Analyze the orientations of a rock slope](analyze-a-rock-slope.md)
- [Import dips](../guides/import-dips.md)
