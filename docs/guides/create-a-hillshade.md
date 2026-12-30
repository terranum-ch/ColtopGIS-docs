---
description: Create a shaded relief image from a terrain model.
---

# Create a hillshade

A hillshade shows the relief as if the sun lit it from one side. Use it as a background for an orientation map.

![Create a hillshade](../assets/screenshots/create-a-hillshade.png)

## Create the image

1. Select **Structural Analysis > MNT > Create Hillshade...**.
2. Select the input terrain model.
3. Set the options.
4. Choose the output file and confirm. The result is a GeoTIFF.
5. When ColtopGIS asks whether to add the result to the display, choose **Yes** or **No**.

## Options

| Option | Values | Default | Description |
| --- | --- | --- | --- |
| **Azimuth** | 0 to 360 | 315 | Direction of the light |
| **Altitude** | 1 to 90 | 45 | Height of the light above the horizon. Not available with **Igor shading**. |
| **Vertical exageration** | 1 to 10 | 1 | Multiplies the elevations to increase the relief |
| **Gradiant algorithm** | **Horn** or **ZevenbergenThorne** | **Horn** | **Horn** suits rough terrain, and **ZevenbergenThorne** suits gentle slopes. |
| **Combined shading** | On or off | Off | Combines the shading with the slope |
| **Igor shading** | On or off | Off | Uses a lighter shading that keeps the colors of the layers above it visible |

You can't use **Combined shading** and **Igor shading** together.

## Practical example

1. Create a hillshade of your terrain model and add it to the display.
2. Place it below the Coltop raster in the table of contents.
3. Set the transparency of the Coltop raster to 40%.

## Related topics

- [Style layers](style-layers.md)
