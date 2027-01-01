---
description: Change the order, transparency, colors, and symbols of the layers.
---

# Style layers

Change the way layers look from the table of contents. The available options depend on the type of layer.

## Show, hide, and reorder layers

- To show or hide a layer, select or clear its check box.
- To change the drawing order, drag the layer up or down. The layer at the top of the list is drawn over the others.

The icon next to the name shows the type of layer, such as points, polygons, an image, a terrain model, or a Coltop raster.

## Organize layers in groups

1. Right-click in the table of contents and select **Add Group**.
2. Drag the layers into the group.

Groups are saved with the project. To change a group, right-click it:

| Command | Effect |
| --- | --- |
| **Rename Group** | Changes the name of the group |
| **Remove Group (keep layers)** | Removes the group, but not its layers |
| **Set Transparency...** | Changes the transparency of all the layers in the group |

To hide all the layers of a group, clear its check box. The check boxes of the layers don't change, so each layer returns to its previous state when you show the group again.

To take a layer out of a group, drag it to the empty area of the table of contents.

## Make a layer transparent

1. Right-click the layer and select **Set Transparency...**.
2. Enter a percentage from 0 to 100. `0` is fully opaque, and `100` is invisible.
3. Confirm.

Transparency is useful to display a Coltop raster over an image of the terrain.

## Style a shapefile

Right-click the layer, then select one of these commands:

| Command | Applies to | Effect |
| --- | --- | --- |
| **Set Pen color...** | Points, lines, and polygons | Changes the color of the symbol or outline |
| **Set Pen width...** | Points, lines, and polygons | Changes the width, from 1 to 50 pixels |
| **Brush > Set Brush color...** | Polygons | Changes the fill color |
| **Brush > Solid Brush** | Polygons | Fills the polygons |
| **Brush > Transparent Brush** | Polygons | Shows the outline only |
| **Brush > Diagonal Brush** | Polygons | Fills the polygons with diagonal lines |

## Style the dips

1. Right-click the dip layer and select **Dips Symbology...**.
2. Change the options, then click **Save**.

| Option | Description |
| --- | --- |
| **Use family color** | Gives each dip the color of its family |
| **Use default color** | Gives all the dips the color selected in **Default color** |
| **Stroke width** | Width of the lines, from 1 to 100 |
| **Symbol size** | Size of the symbols, from 1 to 1000 |
| **Display outline** | Adds an outline to the symbols, which makes them easier to see on a colored map |

![Dips symbology dialog, next to a map with dips colored by family](../assets/screenshots/dips-symbology.png)

### Label the dips

Right-click the dip layer and select **Label**. The map shows the dip of each point in degrees. Select **Label** again to remove the labels.

## Style the polygons of the project

1. Right-click the polygon layer and select **Polygon Symbology...**.
2. Change the options, then click **Save**.

| Option | Description |
| --- | --- |
| **Use family brush** | Gives each polygon the color of its family |
| **Use default brush** | Gives all the polygons the color selected in **Color** |
| **Style** | Fill pattern: **Solid**, **Transparent**, or **Diagonal** |

## Style a Coltop raster

The colors of a Coltop raster depend on the project settings. See [Adjust the colors](adjust-the-colors.md).

## Related topics

- [Organize data into families](organize-families.md)
- [Adjust the colors](adjust-the-colors.md)
