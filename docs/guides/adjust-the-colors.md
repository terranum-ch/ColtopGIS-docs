---
description: Rotate, invert, and stretch the Coltop colors to highlight the slopes that interest you.
---

# Adjust the colors

Change the color settings to make some orientations easier to see. The settings apply to all the Coltop rasters of the project and to the background of the stereonet.

## Open the settings

Select **Project > Settings...**, or click **Settings** on the toolbar.

To compare several values, click **Apply** to see the effect without closing the dialog. Click **OK** to finish.

<!-- TODO SCREENSHOT:
Settings dialog with the hemisphere, color wheel rotation, and color stretch options.
Expected filename: assets/screenshots/project-settings.png
-->

## Highlight a range of dips

By default, the strength of the color increases from 0° to 90°. If all your slopes are between 30° and 60°, use the full range of colors for them:

1. In **Color Stretch**, set **Max** to `60`.
2. Set **Min** to `30`.
3. Click **Apply**.

Slopes outside this range become white. **Min** must be smaller than **Max**.

## Separate two similar hues

1. Move the **Color Wheel Rotation** slider.
2. Click **Apply**.
3. Repeat until the two directions have clearly different colors.

To reverse the order of the hues around the compass, select **Invert color order**.

## Return to the default colors

| Setting | Default |
| --- | --- |
| **Hemisphere** | **Lower** |
| **Color Wheel Rotation** | `0` |
| **Invert color order** | Cleared |
| **Color Stretch: Max** | `90` |
| **Color Stretch: Min** | `0` |

## Notes and limitations

- The settings change the colors only. The dips that you measured keep their values.
- To compare two maps, use the same settings for both. Note the settings next to any figure that you publish.

## Related topics

- [The Coltop color scheme](../concepts/coltop-color-scheme.md)
- [Export a colored raster](export-a-colored-raster.md)
- [Project settings](../reference/project-settings.md)
