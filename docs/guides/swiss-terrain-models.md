---
description: How to combine several terrain model tiles from the swiss federal office of topography into one GeoTIFF file.
---

# Swiss terrain models

In Switzerland, the swiss federal office of topography (swisstopo) provides terrain models as tiles. You can merge the tiles to build a single Coltop raster for the whole area.

You can freely download the tiles from the [swisstopo website](https://ogd.swisstopo.admin.ch/ch.swisstopo.swissalti3d?lang=en). 

After choosing :

- the pixel resolution (0.5m or 2m).
- the area

A link appears to the tiles. If there are too many of them, you are provided with a csv file that lists the tiles.

To bulk download the tiles, you can use the following command in a terminal:

=== "OSX and Linux"

    ```bash
    grep -oE 'https://[^";,[:space:]]+' FILENAME.csv | xargs -n 1 curl -fLO
    ```

=== "Windows PowerShell"

    ```powershell
    New-Item -ItemType Directory -Force -Path DEM | Out-Null
    
    Get-Content .\FILENAME.csv | ForEach-Object {
        if ($_ -match 'https://[^";,\s]+') {
            curl.exe -fL -C - --retry 3 --output-dir DEM -O $Matches[0]
        }
    }
    ```

Once downloaded, select all the tiles in your file manager, copy them, and paste them into ColtopGIS. See [Merge terrain models](merge-terrain-models.md).

Select an output filename and start the merge with **OK**. The result is a compressed GeoTIFF (`.tif`) that you can use to build a Coltop raster.
