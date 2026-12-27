---
description: How to read poles, planes, projections, and density maps on a stereonet.
---

# Stereonets

A stereonet is a circular diagram that shows orientations in space, without their position on the map. It helps you see whether your measurements form groups. This page explains the elements that you find on it.

## The diagram

Imagine a plane that passes through the center of a sphere. A stereonet is a flat drawing of one half of that sphere:

- The **outer circle** stands for the horizontal, with north at the top.
- The **center** stands for the vertical.

## Planes and poles

ColtopGIS can draw each measurement in two ways:

Plane
:   The line along which the plane cuts the sphere. It appears as a curve, called a great circle.

Pole to plane
:   The point where a line perpendicular to the plane cuts the sphere. It appears as a single point, which makes large sets of data easier to read.

The pole of a flat surface is at the center of the diagram. The steeper the surface, the closer its pole is to the outer circle.

## Lower and upper hemisphere

The diagram shows either the lower or the upper half of the sphere. In the lower hemisphere, the pole of a surface lies on the side opposite to its dip direction. For example, the pole of a slope that faces north is in the south part of the diagram.

ColtopGIS uses the lower hemisphere by default. You choose the hemisphere in the [project settings](../reference/project-settings.md).

## Schmidt and Wulff projections

| Projection | Property | Use it to |
| --- | --- | --- |
| **Schmidt (Equal area)** | Preserves areas | Compare the concentration of points. This is the default. |
| **Wulff (Equal angle)** | Preserves angles | Measure angles on the diagram |

Always write the projection and the hemisphere next to a stereonet that you publish.

## Families, means, and density

- A **family** groups measurements that you consider similar. Each family has its own layer on the stereonet.
- The **mean** gives the average orientation of a family. The **unimodal score** comes with it, as an indication of how well the measurements group around a single direction.
    <!-- TODO: Verify the definition and the range of the unimodal score with the product team. -->
- A **density map** divides the diagram into cells and counts the poles in each one. Use it when there are too many points to distinguish.

## Related topics

- [Display a stereonet](../guides/display-a-stereonet.md)
- [Add points, planes, and means](../guides/add-stereonet-data.md)
- [Create a density map](../guides/create-a-density-map.md)
