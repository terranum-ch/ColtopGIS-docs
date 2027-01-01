---
description: Open the stereonet, choose its content, and change its projection.
---

# Display a stereonet

The stereonet shows the orientation of all the dips in your project. Use it to find groups of similar orientations. If you are new to this diagram, read [Stereonets](../concepts/stereonets.md) first.

## Open the stereonet

Select **Display > Stereonet**, or click **Stereonet** on the toolbar.

The stereonet opens in its own window. It shows the color background, a circle with a mark every 10°, and the poles of the dips in each family.

![Stereonet Window](../assets/screenshots/stereonet-window.png)

## Read the values

Move the pointer over the diagram. The status bar of the window shows the projection, the hemisphere, and the orientation under the pointer.

## Choose what the stereonet displays

1. In the stereonet window, select **Stereonet > Table of content...**.
2. Select the layers to display, and clear the others.
3. To change the drawing order, move a layer up or down.
4. Confirm.

A stereonet contains these types of layers:

| Layer | Content |
| --- | --- |
| **Background color** | The Coltop color scheme |
| **Background contour** | The outer circle, the marks, and the north |
| **Topographic Direction** | An arrow outside the circle, for example to show the general direction of the slope |
| Families | The dips of each family |
| User data | [Points, planes, and means](add-stereonet-data.md) that you add |
| Density | [Density maps](create-a-density-map.md) that you create |

## Change the look of a layer

1. In the main window, select **Display > Data Manager...**.
2. Under **Stereonet**, select **Generic data**.
3. Double-click a layer.
4. Change the options, then confirm.

| Layer | What you can change |
| --- | --- |
| **Background contour** | Color |
| **Topographic Direction** | Color, and direction from 0° to 359° |
| Families | Size of the points, and display as **Pole to plane** or **Plane** |

The background color follows the [project settings](../reference/project-settings.md). The color of a family comes from the [family itself](organize-families.md#edit-a-family).

## Change the projection and the units

1. In the stereonet window, select **Stereonet > Settings...**.
2. Change the options, then confirm.

| Option | Values | Default |
| --- | --- | --- |
| **Projection** | **Schmidt (Equal area)** or **Wulff (Equal angle)** | **Schmidt (Equal area)** |
| **Units** | **Dip / Dip direction** or **Trend / Plunge** | **Dip / Dip direction** |
| **Display active selection** | Shows the selected dips in the selection color | Selected |
| **Highlight selected data** | Draws the selected dips larger | Selected |

To switch between the lower and the upper hemisphere, use the [project settings](../reference/project-settings.md).

## Compare the map and the stereonet

1. Keep the stereonet window open next to the map.
2. Select dips on the map.

The stereonet highlights the same dips.

## Select dips on the stereonet

In the stereonet window:

- Click a point to select its dip.
- Drag a rectangle to select several dips.
- Hold ++shift++ to add dips to the current selection.
- Click an empty area to clear the selection.

The same dips are selected on the map and in the Data Manager.

## Related topics

- [Add points, planes, and means](add-stereonet-data.md)
- [Create a density map](create-a-density-map.md)
- [Export a stereonet](export-a-stereonet.md)
