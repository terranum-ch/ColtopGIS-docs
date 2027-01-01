---
description: The file formats that ColtopGIS can read and create.
---

# Supported formats

This page lists the files that you can use with ColtopGIS and those that it creates.

## Overview

```mermaid
flowchart LR
    A[Terrain models] --> P((ColtopGIS))
    B[Images and web maps] --> P
    C[Shapefiles] --> P
    D[CSV files] --> P
    P --> E[Coltop rasters]
    P --> F[GeoTIFF rasters and images]
    P --> G[Shapefiles]
    P --> H[Stereonet images]
    P --> I[Profile spreadsheets]
```

## Layers that you can link

| Format | Extension | Type | Can be used to build a Coltop raster |
| --- | --- | --- | --- |
| Coltop raster | `.c2d` | Raster | No, it is the result |
| TIFF and GeoTIFF | `.tif`, `.tiff` | Raster | Yes |
| JPEG | `.jpg`, `.jpeg` | Raster | Yes, but not recommended |
| Esri binary grid | `.adf` | Raster | Yes |
| Esri ASCII grid | `.asc` | Raster | Yes |
| Surfer 7 binary grid | `.grd` | Raster | Yes |
| Web Map Service description | `.xml` | Raster | No |
| Shapefile | `.shp` | Vector | No |

A terrain model must also meet the [conditions](../guides/build-a-coltop-raster.md#prerequisites) for building a Coltop raster.

<!-- TODO: Verify the structure of the XML file for Web Map Services, and add an example. -->

## Data that you can import

| Data | Format | Guide |
| --- | --- | --- |
| Dips | CSV (`.csv`), point shapefile (`.shp`) | [Import dips](../guides/import-dips.md) |
| Polygons | Polygon shapefile (`.shp`) | [Import polygons](../guides/import-polygons.md) |

## Files that you can create

| Data | Format | Guide |
| --- | --- | --- |
| Project | ColtopGIS project (`.c2p`) | [Create, open, and save projects](../guides/manage-projects.md) |
| Orientation raster | Coltop raster (`.c2d`) | [Build a Coltop raster](../guides/build-a-coltop-raster.md) |
| Colored map | GeoTIFF (`.tif`) | [Export a colored raster](../guides/export-a-colored-raster.md) |
| Dips | Point shapefile (`.shp`), clipboard | [Export dips and polygons](../guides/export-dips-and-polygons.md) |
| Polygons | Polygon shapefile (`.shp`) | [Export dips and polygons](../guides/export-dips-and-polygons.md) |
| Profile line | Line shapefile (`.shp`) | [Create terrain profiles](../guides/create-profiles.md) |
| Merged terrain model | GeoTIFF (`.tif`) | [Merge terrain models](../guides/merge-terrain-models.md) |
| Reprojected raster | GeoTIFF (`.tif`) | [Reproject a raster](../guides/reproject-a-raster.md) |
| Hillshade | GeoTIFF (`.tif`) | [Create a hillshade](../guides/create-a-hillshade.md) |
| Profile | Excel spreadsheet (`.xlsx`) | [Create terrain profiles](../guides/create-profiles.md) |
| Stereonet | PNG, JPEG, SVG | [Export a stereonet](../guides/export-a-stereonet.md) |

## Files made of several parts

- A **shapefile** consists of at least the files `.shp`, `.shx`, and `.dbf`. Keep them in the same folder.
- An **Esri binary grid** is a folder. Link the `.adf` file that contains the values, and keep the whole folder.

## Related topics

- [Projects, layers, and data](../concepts/projects-layers-and-data.md)
- [Link and unlink layers](../guides/link-layers.md)
