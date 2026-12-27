---
description: The hemisphere and color options saved with each ColtopGIS project.
---

# Project settings

The project settings control how ColtopGIS turns orientations into colors. They are saved with the project and apply to all its Coltop rasters and to the stereonet.

To open them, select **Project > Settings...**, or click **Settings** on the toolbar.

## Options

| Option | Values | Default | Description |
| --- | --- | --- | --- |
| **Hemisphere** | **Lower** or **Upper** | **Lower** | Half of the sphere shown on the stereonet |
| **Color Wheel Rotation** | 0° to 360° | 0° | Turns the hues around the compass |
| **Invert color order** | On or off | Off | Reverses the order of the hues |
| **Color Stretch: Max** | 0° to 90° | 90° | Dip that gets the strongest color. Steeper slopes are white. |
| **Color Stretch: Min** | 0° to 90° | 0° | Dip where the color starts. Gentler slopes are white. |

**Min** must be smaller than **Max**. Otherwise, ColtopGIS shows the message **Color stretching error: Min should be smaller than Max!**

## Buttons

| Button | Effect |
| --- | --- |
| **OK** | Applies the changes and closes the dialog |
| **Apply** | Applies the changes and keeps the dialog open |
| **Cancel** | Closes the dialog |
| **Help** | Opens the manual in your web browser |

## Settings of the stereonet

The projection, the units, and the display of the selection are also saved with the project. You change them in the stereonet window. See [Change the projection and the units](../guides/display-a-stereonet.md#change-the-projection-and-the-units).

## Related topics

- [Adjust the colors](../guides/adjust-the-colors.md)
- [The Coltop color scheme](../concepts/coltop-color-scheme.md)
- [Preferences](preferences.md)
