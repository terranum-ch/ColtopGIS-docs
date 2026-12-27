---
description: Short answers to common questions about ColtopGIS.
---

# Frequently asked questions

## General

??? question "Which operating systems does ColtopGIS support?"

    Windows, macOS, and Linux. See [System requirements](../getting-started/system-requirements.md).

??? question "Is ColtopGIS available in other languages?"

    No. The interface and this documentation are in English.

??? question "Do I need an internet connection?"

    No, except to display web map services and to open the links of the **Help** menu.

## Data

??? question "Can I use a terrain model in longitude and latitude?"

    No. ColtopGIS needs projected coordinates to compute slopes. Convert the terrain model with another GIS application first.

??? question "Does ColtopGIS change my terrain model?"

    ColtopGIS writes the orientations to a new `.c2d` file and never changes the elevations. When **Build overviews** is selected in the [preferences](../reference/preferences.md#general), it can store reduced copies with the raster to speed up the display.

    <!-- TODO: Verify whether overviews are stored inside the raster or in a separate file for each format. -->

??? question "Can I open a Coltop raster in another application?"

    [Export it as a colored raster](../guides/export-a-colored-raster.md) to use the colors in another GIS application.

??? question "Why is my project file so small?"

    The project contains only your dips, polygons, and settings. It [links to the other files](../concepts/projects-layers-and-data.md#linked-layers). Send them along when you share the project.

??? question "Can I undo a change?"

    No. Save the project before an important change. To cancel your changes, open the project again without saving it.

## Analysis

??? question "Should I use the Sharp or the Soft algorithm?"

    Start with **Sharp (Zevenbergen)**, which keeps more detail. If noise hides the shapes, use **Soft (Horn)**. See [Sharp and soft algorithms](../concepts/slope-and-orientation.md#sharp-and-soft-algorithms).

??? question "Do the color settings change my measurements?"

    No. They change only the display.

??? question "Does ColtopGIS use strike or dip direction?"

    Dip direction. See [Import dips](../guides/import-dips.md#notes-and-limitations) to convert a strike.

??? question "Why doesn't my mean or density map include my new dips?"

    ColtopGIS computes them once, when you create them. Remove them and create them again.

## Related topics

- [Troubleshooting](troubleshooting.md)
- [Glossary](glossary.md)
