---
description: Create, open, save, and back up ColtopGIS projects.
---

# Create, open, and save projects

A project is a file with the extension `.c2p`. It contains your dips, polygons, families, and settings, and the list of linked layers.

## Create a project

ColtopGIS opens a new, empty project when it starts. To create another one, select **Project > New** or press ++ctrl+n++.

If the current project has unsaved changes, ColtopGIS asks whether you want to save them first.

## Open a project

1. Select **Project > Open...** or press ++ctrl+alt+o++.
2. Select a `.c2p` file, then open it.

To open a project that you used recently, select **Project > Recent**, then the name of the project.

On macOS, you can also double-click a `.c2p` file in the Finder.

!!! warning "Older projects"

    When you open a project from an earlier version, ColtopGIS can upgrade its structure. The upgrade changes the file directly, so the file must not be read-only. Keep a copy if you still need to open the project with the earlier version.

## Save a project

1. Select **Project > Save** or press ++ctrl+s++.
2. If the project has no name yet, choose a folder and enter a name.

Save often. ColtopGIS writes your changes to the project file only when you save, and an asterisk (`*`) in the title bar reminds you of unsaved changes.

!!! note "After you delete features"

    Deleting dips doesn't always make the asterisk appear. Save the project after you delete dips, even if the title bar doesn't show it.

## Save a copy under another name

1. Select **Project > Save as...** or press ++ctrl+shift+s++.
2. Choose a folder and enter a new name.

You continue to work in the new project. The previous file keeps its last saved state.

## Close ColtopGIS

- On Windows and Linux, select **Project > Exit**.
- On macOS, open the **ColtopGIS** menu and select **Quit**.

<!-- TODO: Verify the exact label of the exit command on each operating system. -->

If the project has unsaved changes, choose one of these options:

| Choice | Result |
| --- | --- |
| **Yes** | Saves the project, then closes it |
| **No** | Closes the project and loses the changes |
| **Cancel** | Returns to the project |

## Related topics

- [Projects, layers, and data](../concepts/projects-layers-and-data.md)
- [Link and unlink layers](link-layers.md)
- [Project settings](../reference/project-settings.md)
