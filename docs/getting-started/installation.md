---
description: How to install, start, update, and remove ColtopGIS on Windows, macOS, and Linux.
---

# Installation

This page explains how to install ColtopGIS and check that it works.

## Before you begin

- Read the [system requirements](system-requirements.md).
- Get the package for your operating system from your ColtopGIS provider.

<!-- TODO: Verify the official download page and the type of package distributed for each operating system. -->

## Install the application

=== "Windows"

    1. Double-click the setup file.
    2. Read the license agreement and accept it to continue.
    3. Follow the steps of the wizard.
    4. Start ColtopGIS from the **Start** menu.

    <!-- TODO: Verify each step of the Windows installer for the current version. -->

=== "macOS"

    1. Open the file that you downloaded.
    2. Move **ColtopGIS** to your **Applications** folder.
    3. Open **ColtopGIS** from the **Applications** folder.

    <!-- TODO: Verify the macOS package format, and whether the application is signed and notarized. -->

=== "Linux"

    Follow the instructions supplied with your package.

    <!-- TODO: Verify the Linux package format and its installation procedure. -->

## Check the installation

1. Start ColtopGIS. The main window opens with a new, empty project.
2. Open the **About** dialog:
    - On Windows and Linux, select **Help > About**.
    - On macOS, open the **ColtopGIS** menu and select **About**.
3. Read the version number.

<!-- TODO SCREENSHOT:
Main window just after startup, with an empty project.
Expected filename: assets/screenshots/main-window-empty.png
-->

## Update the application

1. [Save your project](../guides/manage-projects.md#save-a-project) and close ColtopGIS.
2. Make a copy of your important projects.
3. Install the new version.

!!! warning "Older projects are upgraded when you open them"

    ColtopGIS can change the structure of an older project when you open it. An earlier version of the application might not be able to read the upgraded project. Keep a copy if you still need the earlier version.

The **Help > Check for updates** command doesn't look for new versions in ColtopGIS 1.2. Ask your ColtopGIS provider about new versions.

## Related topics

- [Quick start tutorial](quick-start.md)
- [User interface overview](user-interface.md)
- [Troubleshooting](../help/troubleshooting.md)
