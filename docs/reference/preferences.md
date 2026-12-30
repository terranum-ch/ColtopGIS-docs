---
description: The options of ColtopGIS that apply to all projects on your computer.
---

# Preferences

The preferences apply to all the projects that you open on your computer. For the options that belong to one project, see [Project settings](project-settings.md).

To open the preferences:

- On Windows and Linux, select **Display > Preferences**.
- On macOS, open the **ColtopGIS** menu and select **Preferences** or **Settings**, depending on your version of macOS.

## General

![Preferences dialog with the General tab selected](../assets/screenshots/preferences-general.png)

| Option | Default | Description |
| --- | --- | --- |
| **Units** | Meters | Choice between meters and degrees, minutes, and seconds |
| **Background color** | White | Color of the map where there is no data |
| **Selection color** | Red | Color of the selected features |
| **Save relative path** | On | Saves the location of the layers relative to the project file, so that you can [move the project with its data](../concepts/projects-layers-and-data.md#linked-layers) |
| **Build overviews** | On | Creates reduced copies of large rasters when you link them, to speed up the display |

<!-- TODO: Verify the effect of the Units option. It has no visible effect in the current version. -->

## Updates

The options of the **Updates** tab prepare the search for new versions. ColtopGIS 1.2 doesn't search for new versions, so they have no effect.

| Option | Default | Description |
| --- | --- | --- |
| **Check for updates at startup** | On | Looks for a new version when ColtopGIS starts |
| **Proxy informations** | Empty | Address and port of the proxy server of your network, for example `myproxy.com:8080` |

## Telemetry

| Option | Default | Description |
| --- | --- | --- |
| **Send anonymous usage statistics** | On | Sends anonymous information about the use of the application |
| **Send crash reports anonymously** | On | Sends a report if the application stops unexpectedly |

!!! warning "Privacy"

    The information that ColtopGIS sends is anonymous. It doesn't contain your name, your email address, or any data from your projects. It is only used to improve the application.

To stop sending this information, clear both options and click **OK**.

## Related topics

- [Project settings](project-settings.md)
- [Link and unlink layers](../guides/link-layers.md)
