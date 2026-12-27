# Documentation: remaining work

This file lists what is left to check, illustrate, or write. Remove an item when it is done. This file is public: don't add confidential information.

## Pages that need a manual review

Follow each page in the application, on each operating system if possible.

| Priority | Page | What to check |
| --- | --- | --- |
| High | `getting-started/installation.md` | Every installation step |
| High | `getting-started/quick-start.md` | The complete tutorial, with a real terrain model |
| High | `tutorials/analyze-a-rock-slope.md` | The complete tutorial |
| High | `tutorials/compare-field-measurements.md` | The complete tutorial, including the example CSV file |
| Medium | `concepts/coltop-color-scheme.md` | The table of hues with the default settings |
| Medium | `guides/style-layers.md` | The context menus and dialogs |
| Medium | `guides/create-profiles.md` | Drawing the line, and the exported file |
| Medium | `reference/keyboard-shortcuts.md` | Each shortcut on Windows, macOS, and Linux |
| Low | `help/faq.md` | The answers, with the people who support users |

## Information that requires confirmation

Each item has a `TODO: Verify` comment in the page. List them with `grep -rn "TODO: Verify" docs`.

### Before the first publication

- [ ] Official download page and type of package for each operating system (`getting-started/installation.md`)
- [ ] Windows installation steps (`getting-started/installation.md`)
- [ ] macOS package, signature, and notarization (`getting-started/installation.md`)
- [ ] Linux package and installation (`getting-started/installation.md`)
- [ ] Minimum system versions and processor architectures (`getting-started/system-requirements.md`)
- [ ] Memory and screen resolution (`getting-started/system-requirements.md`)
- [ ] Support contact (`help/index.md`)
- [ ] Release date and list of changes (`help/release-notes.md`)
- [ ] Web pages opened by **User Manual** and **Website** (`reference/menus-and-toolbars.md`)

### Behavior of the application

- [ ] Layers that use different coordinate systems (`getting-started/application-overview.md`)
- [ ] Saving of groups, and drawing order (`guides/style-layers.md`)
- [ ] Polygons that belong to a removed family (`guides/organize-families.md`)
- [ ] Separators and encodings of CSV files (`guides/import-dips.md`)
- [ ] Coordinate system of exported shapefiles (`guides/export-dips-and-polygons.md`)
- [ ] Background of exported SVG files (`guides/export-a-stereonet.md`)
- [ ] File extension of the exported spreadsheet (`guides/create-profiles.md`)
- [ ] Label of the exit command (`guides/manage-projects.md`)
- [ ] Definition and range of the unimodal score (`concepts/stereonets.md`)
- [ ] Effect of the **Units** preference (`reference/preferences.md`)
- [ ] XML file for Web Map Services (`reference/supported-formats.md`)
- [ ] Storage of overviews (`help/faq.md`)

## Missing screenshots

Save the files in `docs/assets/screenshots/`, then replace the comment in the page.

### Priority 1: first contact with the application

- [ ] `main-window-annotated.png`: `getting-started/user-interface.md`
- [ ] `coltop-raster-map.png`: `getting-started/quick-start.md`
- [ ] `build-raster-dialog.png`: `getting-started/quick-start.md`, `guides/build-a-coltop-raster.md`
- [ ] `stereonet-first-cluster.png`: `getting-started/quick-start.md`
- [ ] `main-window-empty.png`: `getting-started/installation.md`

### Priority 2: main features

- [ ] `measured-dips.png`: `guides/measure-dips.md`
- [ ] `stereonet-window.png`: `guides/display-a-stereonet.md`
- [ ] `project-settings.png`: `guides/adjust-the-colors.md`
- [ ] `data-manager-dips.png`: `reference/data-manager.md`
- [ ] `inspector.png`: `getting-started/user-interface.md`
- [ ] `profile-window.png`: `guides/create-profiles.md`
- [ ] `import-dips-columns.png`: `guides/import-dips.md`

### Priority 3: details

- [ ] `data-manager-families.png`: `guides/organize-families.md`
- [ ] `data-manager-polygons.png`: `guides/draw-polygons.md`
- [ ] `stereonet-means.png`: `guides/add-stereonet-data.md`
- [ ] `stereonet-density.png`: `guides/create-a-density-map.md`
- [ ] `stereonet-export.png`: `guides/export-a-stereonet.md`
- [ ] `dips-symbology.png`: `guides/style-layers.md`
- [ ] `main-toolbar.png`: `reference/menus-and-toolbars.md`
- [ ] `preferences-general.png`: `reference/preferences.md`
- [ ] `tutorial-rock-slope-stereonet.png`: `tutorials/analyze-a-rock-slope.md`
- [ ] `tutorial-field-comparison.png`: `tutorials/compare-field-measurements.md`

## Features that need more explanation

- Interpretation of the unimodal score
- Web Map Services: how to create the XML file, and an example
- Groups of layers in the table of contents
- **Trend / Plunge** units of the stereonet, with an example
- **Topographic Direction** layer: when to use it

## Future tutorials

- Compare two terrain models of the same slope with profiles
- Prepare a terrain model for ColtopGIS with another GIS application
- Highlight a range of orientations for a susceptibility map
- Create a figure for a publication, with a map and a stereonet

## Project decisions

- [ ] License of the documentation, to be chosen by the software owner
- [ ] Final address of the site, then `site_url` in `zensical.toml`
- [ ] Official logo: the current logo and favicon were drawn for this site
