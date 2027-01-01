---
description: How to install, start, update, and remove ColtopGIS on Windows, macOS, and Linux.
---

# Installation

This page explains how to install ColtopGIS and check that it works.

## Before you begin

Get the package for your operating system from your ColtopGIS provider.

| System | Requirement | Package |
| --- | --- | --- |
| Windows | 64-bit (x64) | `ColtopGIS-<version>-windows-x64-setup.exe` |
| macOS | macOS 13 or later, Apple silicon | `ColtopGIS-<version>-macos-arm64.dmg` |
| Linux | Ubuntu 24.04 or later, 64-bit (x86_64) | `ColtopGIS-<version>-linux-x86_64.deb` |

<!-- TODO: Add the official download page. -->

!!! warning "The application is not signed"

    Windows and macOS show a warning because ColtopGIS has no digital signature from a registered developer. Continue only if you got the package from your ColtopGIS provider.

## Install the application

=== "Windows"

    1. Double-click the setup file.
    2. If Windows shows a warning, click **More info**, then **Run anyway**.
    3. Follow the steps of the wizard. You don't need administrator rights.
    4. Start ColtopGIS from the **Start** menu.

    <!-- TODO: Verify each step of the Windows installer for the current version. -->

=== "macOS"

    1. Open the `.dmg` file.
    2. Move **ColtopGIS** to your **Applications** folder.
    3. Open **ColtopGIS** from the **Applications** folder. The first time, macOS blocks it.
    4. [Allow macOS to open ColtopGIS](#open-the-application-on-macos).

=== "Linux"

    The package is a `.deb` file for Ubuntu 24.04 or later.

    1. Open a terminal in the folder that contains the package.
    2. Install the package. Replace `<version>` with the version that you downloaded:

        ```bash
        sudo apt install ./ColtopGIS-<version>-linux-x86_64.deb
        ```

    3. Start ColtopGIS from the list of applications.

## Open the application on macOS

Because ColtopGIS isn't signed, macOS blocks it the first time. Use one of these methods. You need to do this again after each update.

### Use the system settings

1. Open ColtopGIS once, then close the warning.
2. Open **System Settings > Privacy & Security**.
3. Scroll down to the message about ColtopGIS, then click **Open Anyway**.
4. Confirm with your password or Touch ID.

### Use the command line

Remove the mark that macOS adds to downloaded files. Do this before you open the `.dmg` file:

```bash
xattr -rc /path/to/ColtopGIS-<version>-macos-arm64.dmg
```

Then open the `.dmg` file and install ColtopGIS as usual.

If ColtopGIS is already in your **Applications** folder, use this command instead:

```bash
xattr -dr com.apple.quarantine /Applications/ColtopGIS.app
```

## Check the installation

1. Start ColtopGIS. The main window opens with a new, empty project.
2. Open the **About** dialog:
    - On Windows and Linux, select **Help > About**.
    - On macOS, open the **ColtopGIS** menu and select **About**.
3. Read the version number.

![Main window without data, next to the About window that shows the version number](../assets/screenshots/main-window-empty.png)

## Update the application

1. [Save your project](../guides/manage-projects.md#save-a-project) and close ColtopGIS.
2. Make a copy of your important projects.
3. Install the new version.

!!! warning "Older projects are upgraded when you open them"

    ColtopGIS can change the structure of an older project when you open it. An earlier version of the application might not be able to read the upgraded project. Keep a copy if you still need the earlier version.

The [changelog](../reference/changelog.md) lists what is new in each version. Ask your ColtopGIS provider for the new package.

## Related topics

- [Quick start tutorial](quick-start.md)
- [User interface overview](user-interface.md)
