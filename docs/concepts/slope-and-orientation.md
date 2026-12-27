---
description: What dip and dip direction mean, and how ColtopGIS computes them from a terrain model.
---

# Slope and orientation

ColtopGIS describes the orientation of a surface with two angles: dip and dip direction. This page defines them and explains where the values come from.

## Dip and dip direction

Dip
:   The steepness of a surface, measured in degrees from the horizontal. A flat surface has a dip of 0°, and a vertical cliff has a dip of 90°.

Dip direction
:   The compass direction in which the surface slopes down. It is measured in degrees, clockwise from north: 0° is north, 90° is east, 180° is south, and 270° is west.

Geologists often write both values together. For example, `35/120` is a surface that slopes down at 35° toward 120°, which is roughly southeast.

A flat surface has a dip of 0° but no dip direction.

## From a terrain model to orientations

A terrain model is a grid of elevations. For each cell, ColtopGIS compares the elevation of the neighboring cells and works out the plane that they form.

```mermaid
flowchart LR
    A[Elevation of the<br>neighboring cells] --> B[Local plane]
    B --> C[Dip]
    B --> D[Dip direction]
    C --> E[Coltop raster]
    D --> E
```

The result is a [Coltop raster](../guides/build-a-coltop-raster.md), which stores the elevation, dip, and dip direction of each cell.

### Sharp and soft algorithms

You can choose between two well-known methods:

| Algorithm | Neighbors used | Effect |
| --- | --- | --- |
| **Sharp (Zevenbergen)** | The 4 cells that share an edge with the cell | Keeps more detail, including the noise of the terrain model |
| **Soft (Horn)** | All 8 surrounding cells | Smooths small variations |

### Cells without a value

Some cells have no dip or dip direction:

- cells on the border of the raster
- cells next to an area without elevation data
- flat cells, which have a dip but no dip direction

## Limits of a terrain model

- **Cell size**: you can't measure a face that is smaller than a few cells.
- **Overhangs**: a terrain model has one elevation per cell, so it can't represent overhangs.
- **Vertical faces**: a cliff covers few cells on a map, so its dip is less reliable.
- **Units**: elevations and cell size must use the same unit. Otherwise, all the dips are wrong.

## Related topics

- [The Coltop color scheme](coltop-color-scheme.md)
- [Stereonets](stereonets.md)
- [Build a Coltop raster](../guides/build-a-coltop-raster.md)
