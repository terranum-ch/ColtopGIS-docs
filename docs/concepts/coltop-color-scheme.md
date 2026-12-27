---
description: How ColtopGIS shows the steepness and direction of a slope with a single color.
---

# The Coltop color scheme

The Coltop color scheme gives one color to each orientation in space. Two slopes with the same color have the same dip and the same dip direction. This page explains how to read the colors.

## One color, two values

Each color combines two properties:

- The **hue**, such as red, green, or blue, shows the dip direction.
- The **saturation**, or strength of the color, shows the dip. Flat areas are white, and the color becomes stronger as the slope becomes steeper.

With the default settings, the hues follow the compass:

| Dip direction | Hue | Sample |
| --- | --- | --- |
| 0° (north) | Red | <span class="color-sample" style="background: #ff0000"></span> |
| 60° | Yellow | <span class="color-sample" style="background: #ffff00"></span> |
| 120° | Green | <span class="color-sample" style="background: #00ff00"></span> |
| 180° (south) | Cyan | <span class="color-sample" style="background: #00ffff"></span> |
| 240° | Blue | <span class="color-sample" style="background: #0000ff"></span> |
| 300° | Magenta | <span class="color-sample" style="background: #ff00ff"></span> |

The colors change gradually between these directions. The samples show the hue of a very steep slope. A gentle slope that faces the same way has the same hue, but paler.

## Read a map

- A large area of **uniform color** is a plane, for example a rock face or a bedding surface.
- **Repeated patches** of the same color often belong to the same set of planes.
- A **sharp change** of color marks an edge, such as a ridge or the foot of a cliff.
- A **gradual change** of color marks a curved surface.

## The same colors on the stereonet

The background of the [stereonet](stereonets.md) uses the same color scheme. A pole on the stereonet has the color of the matching slope on the map, so you can move from one to the other by color.

If you change the color settings of the project, the map and the stereonet change together.

## Change the colors

Four settings change how colors relate to orientations:

| Setting | Effect |
| --- | --- |
| **Color Wheel Rotation** | Turns the color wheel, so that another direction gets a given hue |
| **Invert color order** | Reverses the order of the hues around the compass |
| **Color Stretch** | Uses the full range of saturation for a chosen range of dips |
| **Hemisphere** | Switches between the lower and the upper hemisphere |

These settings change the display only. They never change the measured values. See [Adjust the colors](../guides/adjust-the-colors.md).

!!! note "Color vision"

    Some people can't distinguish all the hues of the color wheel. Rotate the color wheel to increase the contrast between two directions, and check the values in the status bar.

## Related topics

- [Slope and orientation](slope-and-orientation.md)
- [Adjust the colors](../guides/adjust-the-colors.md)
- [Project settings](../reference/project-settings.md)
