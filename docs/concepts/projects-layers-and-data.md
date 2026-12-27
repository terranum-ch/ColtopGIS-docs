---
description: What a ColtopGIS project contains, what it only links to, and how to share it.
---

# Projects, layers, and data

A ColtopGIS project brings together your maps and your measurements. This page explains what the project file contains and what stays outside it.

## What a project contains

```mermaid
flowchart LR
    subgraph P[Project file]
        A[Dips]
        B[Polygons]
        C[Families]
        D[Settings and styles]
        E[List of linked layers]
    end
    E -.->|location of| F[Terrain models]
    E -.->|location of| G[Coltop rasters]
    E -.->|location of| H[Shapefiles]
```

| Item | Where it is stored |
| --- | --- |
| Dips and polygons that you draw or import | In the project |
| Families | In the project |
| Color, hemisphere, and stereonet settings | In the project |
| Means, densities, and other stereonet data | In the project |
| Terrain models, Coltop rasters, images, and shapefiles | In their own files, next to the project or elsewhere |
| [Preferences](../reference/preferences.md) | On your computer, for all projects |

## Linked layers

When you link a layer, ColtopGIS records the location of the file and doesn't copy it. This has three consequences:

- The project file stays small.
- If you change a file with another application, the project uses the changed file.
- If you move, rename, or delete a file, the project can't find it anymore.

By default, ColtopGIS saves **relative paths**, which means locations relative to the project file. You can then move the project and its data together, as long as they keep the same arrangement.

## Dips, polygons, and families

Each project has one dip layer and one polygon layer. They are always present, even when they are empty.

- A **dip** is a point with a dip, a dip direction, an altitude, and a family.
- A **polygon** is an area with a description and a family.
- A **family** has a name, a description, and a color. A new project contains one family, named **Default**.

## When changes are saved

ColtopGIS writes your changes to the project file only when you save the project. Until then, an asterisk (`*`) appears in the title bar.

Files that you create with an export command or with **Build Raster...** are written immediately. They don't depend on the project.

## Share a project

To give a project to somebody else, send the `.c2p` file and all the linked files.

1. Put the project file and its data in one folder before you link the layers.
2. Keep the **Save relative path** preference selected.
3. Save the project, then send the complete folder.

## Related topics

- [Create, open, and save projects](../guides/manage-projects.md)
- [Link and unlink layers](../guides/link-layers.md)
- [Organize data into families](../guides/organize-families.md)
