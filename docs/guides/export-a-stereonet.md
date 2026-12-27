---
description: Save a stereonet as a PNG, JPEG, or SVG file.
---

# Export a stereonet

Save the stereonet as an image for a report, a poster, or a web page.

## Export the stereonet

1. Select **Display > Stereonet**.
2. [Choose the layers](display-a-stereonet.md#choose-what-the-stereonet-displays) to include.
3. In the stereonet window, select **Stereonet > Export...** or press ++ctrl+shift+e++.
4. Select **Bitmap** or **Vector**.
5. For a bitmap, select a size.
6. Choose a folder, enter a name, and save.

<!-- TODO SCREENSHOT:
Stereonet export wizard on the page that selects the size of the bitmap.
Expected filename: assets/screenshots/stereonet-export.png
-->

## Choose a format

| Format | Background | Use it for |
| --- | --- | --- |
| PNG (`.png`) | Transparent | Reports, slides, and web pages |
| JPEG (`.jpg`) | White | Applications that don't support PNG |
| SVG (`.svg`) | Transparent | Editing in a drawing application, and printing at any size |

<!-- TODO: Verify the background of the exported SVG file. -->

## Choose a size

| Size | Dimensions |
| --- | --- |
| **Small - Web** | 500 × 500 pixels |
| **Medium - Paper** (default) | 1000 × 1000 pixels |
| **High - Poster** | 3000 × 3000 pixels |

## Notes and limitations

- An SVG file doesn't contain the color background or the density maps. If you need them, export a bitmap.
- The image doesn't state the projection or the hemisphere. Add them to the caption of your figure.

## Related topics

- [Display a stereonet](display-a-stereonet.md)
- [Create a density map](create-a-density-map.md)
