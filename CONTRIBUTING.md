# Contributing to the documentation

These rules keep the documentation consistent. For installation and commands, see [README.md](README.md).

## Principles

- Write for people who use the application, not for its developers.
- Describe only what you have checked in the application.
- Organize pages by task. A reader looks for "measure dips", not for the name of a component.
- Keep each piece of information in one place, and link to it.

## Choose the type of page

| Type | Folder | Question that it answers |
| --- | --- | --- |
| Getting started | `getting-started/` | How do I begin? |
| Tutorial | `tutorials/` | How do I complete an analysis from start to finish? |
| How-to guide | `guides/` | How do I do this task? |
| Concept | `concepts/` | What does this mean? |
| Reference | `reference/` | What does this option do? |

## Writing style

- Use US English and short sentences.
- Address the reader as "you", in the present tense and the active voice.
- Begin each step of a procedure with a verb.
- Put the condition or the place before the action: "In the Data Manager, select **Dip**."
- Explain a technical term the first time, or link to the [glossary](docs/help/glossary.md).
- Don't use marketing language, jokes, or decorative emojis.

### Headings

- One H1 per page, then H2 and H3 in order.
- Use sentence case: "Export a stereonet".
- Start a procedure with a verb, and use a noun for a concept.
- Don't change the headings of a published page without checking the links to them.

### Terminology

Use the exact names of the interface, even when they contain a spelling mistake, such as **Active familly**. In normal text, use the correct spelling.

| Use | Don't use |
| --- | --- |
| Coltop raster | C2D file, orientation raster |
| terrain model, DTM (in interface names) | DEM |
| cell | pixel (except for images) |
| dip direction | azimuth, aspect |
| family | set, group (for the feature) |
| table of contents | layer panel, legend |
| link a layer | import or load a layer |
| select | click on (for a menu or an option) |

## Markdown formatting

| Element | Format |
| --- | --- |
| Menu, button, option | `**Build**` |
| Menu path | `**File > Open**` |
| File name, extension, value | `` `terrain.tif` `` |
| Shortcut | `++ctrl+o++` |

- Use numbered lists for procedures and bullets for lists without an order.
- Use a table for options, with their default value.
- Indent the content of notes and tabs by 4 spaces.
- Use notes sparingly: `tip` for advice, `warning` for a risk, and `danger` for a loss of data.

### Structure of a guide

Use the sections that are useful, in this order: prerequisites, steps, options, example, expected results, notes and limitations, related topics.

## Screenshots

- Save the image as PNG in `docs/assets/screenshots/`.
- Name it after the window and its state, in lowercase with hyphens: `preferences-general.png`.
- Capture only the window, at the default size, with the light theme.
- Keep the width under 1600 pixels and compress the file.
- Use fictional data. Check the title bar, paths, coordinates, and recent files.
- Write an alternative text that describes the content.

If you can't take the screenshot yet, leave a comment:

```markdown
<!-- TODO SCREENSHOT:
Preferences dialog with the General tab selected.
Expected filename: assets/screenshots/preferences-general.png
-->
```

Never link to an image that doesn't exist.

## Internal links

- Link to the Markdown file with a relative path: `[Measure dips](../guides/measure-dips.md)`.
- To link to a heading, add its identifier: `measure-dips.md#add-dips`.
- Don't use the address of the published site.
- Use the title of the page or a description as the text of the link, never "here".

## Document a new feature

1. Check that the feature is available in a released version, and that the owner approves its publication.
2. Try the feature. Write down the names, default values, limits, and messages.
3. Add or update the guide.
4. Update the reference pages: menus, shortcuts, formats, and options.
5. Add new terms to the glossary, and the change to the release notes.
6. Update `nav` in `zensical.toml` and the `index.md` of the section.

## Update existing pages

- Search for every mention of the option or menu that changed: `grep -rn "Build Raster" docs`.
- Remove information that no longer applies.
- If you can't check something, add `<!-- TODO: Verify ... -->`. These comments aren't displayed on the site, but they are public in this repository.
- Remove finished items from [DOCUMENTATION_TODO.md](DOCUMENTATION_TODO.md).

## Confidentiality

This repository and its history are public. Before each commit, check that you don't add:

- source code of the application, or a description of its internal design
- passwords, keys, or tokens
- paths of your computer, server names, or network addresses
- names, email addresses, or customer data
- links to private repositories or issue numbers
- features that aren't released

This applies to comments, images, and configuration files too.

## Validate your changes

1. Run `uv run zensical build --clean --strict`. It must end with "No issues found".
2. Run `uv run zensical serve` and check your pages with the light and dark themes, and in a narrow window.
3. Check that the diagrams are displayed.
4. Open a pull request. The workflow builds the site without publishing it.
