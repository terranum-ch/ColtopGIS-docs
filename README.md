# ColtopGIS documentation

Source of the user documentation for ColtopGIS, a desktop GIS for analyzing the slope and orientation of terrain. The site is written in Markdown, built with [Zensical](https://zensical.org/), and published on GitHub Pages.

This repository is independent of the application. It contains no application code and doesn't need access to it.

> [!IMPORTANT]
> This repository is public. Never add source code, credentials, internal addresses, private links, personal data, or information about unreleased features. See [CONTRIBUTING.md](CONTRIBUTING.md#confidentiality).

## Quick start

```bash
uv sync
uv run zensical serve
```

Open <http://localhost:8000>. The page reloads when you save a file.

| Task | Command |
| --- | --- |
| Install the dependencies | `uv sync` |
| Preview the site | `uv run zensical serve` |
| Build the site | `uv run zensical build` |
| Validate before a commit | `uv run zensical build --clean --strict` |

## Directory structure

```text
.
├── .github/workflows/documentation.yml   Validation and deployment
├── docs/                                 Content of the site
│   ├── index.md                          Home page
│   ├── version.json                      Latest version, read by the application
│   ├── getting-started/                  First steps and quick start tutorial
│   ├── concepts/                         Explanations
│   ├── guides/                           One procedure per task
│   ├── reference/                        Menus, options, formats, shortcuts
│   └── assets/
│       ├── images/                       Logo, favicon, illustrations
│       ├── screenshots/                  Screenshots of the application
│       ├── stylesheets/extra.css         Colors and fonts
│       └── javascripts/                  Mermaid and its loader
├── CONTRIBUTING.md                       Editorial rules
├── DOCUMENTATION_TODO.md                 Remaining work
├── pyproject.toml                        Dependencies
├── uv.lock                               Exact versions of the dependencies
└── zensical.toml                         Configuration and navigation
```

`site/` (the built site), `.venv/`, `.cache/`, and `drafts/` (local notes) are ignored by Git.

## Prerequisites

- Git
- [uv](https://docs.astral.sh/uv/)
- Python 3.12 or later. uv installs it if needed.
- [pngquant](https://pngquant.org/), to compress PNG images. The build fails without it. On macOS, run `brew install pngquant`. On Debian and Ubuntu, run `sudo apt install pngquant`.

### Install uv

```bash
# macOS and Linux
curl -LsSf https://astral.sh/uv/install.sh | sh

# Windows (PowerShell)
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

See the [uv documentation](https://docs.astral.sh/uv/getting-started/installation/) for other methods.

### Install the dependencies

`uv sync` creates `.venv/` and installs the versions recorded in `uv.lock`.

## Work on the content

### Add a page

1. Create a Markdown file in the folder that matches its purpose. Use lowercase words separated by hyphens, for example `export-a-stereonet.md`.
2. Start with a description, a title, and a short introduction:

   ```markdown
   ---
   description: One sentence for search engines.
   ---

   # Title of the page

   What the page helps the reader do.
   ```

3. Add the page to `nav` in `zensical.toml`.
4. Link to it from the `index.md` of its section and from related pages.
5. Run `uv run zensical build --clean --strict`.

### Update the navigation

The navigation is the `nav` list in `zensical.toml`. Paths are relative to `docs/`. An `index.md` without a title becomes the landing page of its section:

```toml
{ "Reference" = [
  "reference/index.md",
  { "Preferences" = "reference/preferences.md" },
] },
```

A page that isn't in `nav` is still built and can be found by search, but it doesn't appear in the menu.

### Name files

The path of a file becomes its address, for example `guides/measure-dips/`. Addresses must stay stable because the application might open them directly in the future.

- Use lowercase letters, digits, and hyphens.
- Don't use numbers for ordering, version numbers, or dates.
- Avoid renaming a published page.

### Add screenshots and illustrations

Put screenshots in `docs/assets/screenshots/` and other images in `docs/assets/images/`. Use a relative path and describe the image:

```markdown
![Build Raster dialog with two files selected](../assets/screenshots/build-raster-dialog.png)
```

Planned screenshots are marked with a comment that starts with `TODO SCREENSHOT`. When the image exists, replace the comment with the image. List them with:

```bash
grep -rn -A 2 "TODO SCREENSHOT" docs
```

[CONTRIBUTING.md](CONTRIBUTING.md#screenshots) defines the names and formats.

### Add a Mermaid diagram

````markdown
```mermaid
flowchart LR
    A[Terrain model] --> B[Coltop raster]
```
````

Use diagrams for user workflows and data, never for the internal design of the application. The theme fully supports flowcharts and sequence, class, state, and entity-relationship diagrams. The build doesn't check their syntax, so look at each diagram in the browser.

By default, Zensical downloads Mermaid from a public CDN. This site uses a local copy instead, loaded by `mermaid-loader.js` only on pages with a diagram.

To update the copy, download `dist/mermaid.min.js` from the [`mermaid` npm package](https://www.npmjs.com/package/mermaid) and replace `docs/assets/javascripts/vendor/mermaid.min.js`. Use the major version that Zensical expects (12 for Zensical 0.1.8). The current copy is 12.4.1.

### Use Markdown extensions

The extensions are listed in `[project.markdown_extensions]` in `zensical.toml`.

| Element | Syntax |
| --- | --- |
| Note | `!!! note "Title"`, followed by a block indented by 4 spaces |
| Collapsible block | `??? question "Title"`, followed by an indented block |
| Tabs | `=== "Windows"`, followed by an indented block |
| Keys | `++ctrl+o++` |
| Definition | The term, then `:   Definition` on the next line |
| Icon | `:lucide-rocket:` |
| Cards | `<div class="grid cards" markdown>` around a list |

The [Zensical documentation](https://zensical.org/docs/) describes them all.

### Follow the editorial rules

Write in US English, address the reader as "you", and use the exact names of the interface. [CONTRIBUTING.md](CONTRIBUTING.md) contains the complete rules.

## Maintain the project

### Publish a new version of ColtopGIS

`docs/version.json` is published at <https://terranum-ch.github.io/ColtopGIS-docs/version.json>. The application can read it to find out whether a new version exists. Update it only when the installers are available:

1. In `docs/reference/changelog.md`, complete the section of the version and replace "In development" with the date.
2. In `docs/version.json`, set `version` to the complete number shown in the **About** dialog, and `release_date` to the date, such as `"2027-01-31"`. The date is `null` until the first release.
3. Push to `main`. The file can stay in the cache of GitHub Pages for about 10 minutes.

| Field | Content |
| --- | --- |
| `version` | Latest version, as `major.minor.build`. Compare the three numbers one by one, not as text. |
| `release_date` | Date of the release (ISO 8601), or `null` |
| `changelog_url` | Page that describes the changes |
| `download_url` | Page that explains how to get and install the application |

Don't rename or remove a field, or move the file: installed versions of the application depend on them. Adding a field is safe.

### Update the dependencies

```bash
uv lock --upgrade
uv sync
uv run zensical build --clean --strict
```

Check the site in the browser, then commit `uv.lock`. Zensical is at version 0.x, so `pyproject.toml` limits it to 0.1.x. Read its release notes before you raise the limit.

The workflow uses major versions of the GitHub actions, and pins `setup-uv` to a commit. Update them from time to time.

### Automatic deployment

`.github/workflows/documentation.yml` runs in these cases:

| Event | Build | Deployment |
| --- | --- | --- |
| Pull request | Yes, in strict mode | No |
| Push to `main` | Yes, in strict mode | Yes |
| Manual run from `main` | Yes, in strict mode | Yes |
| Manual run from another branch | Yes, in strict mode | No |

The build job can only read the repository. The deployment job is separate and is the only one that can publish. No personal access token is needed.

### Initial GitHub Pages configuration

Do this once, after you push the repository to GitHub:

1. Open **Settings > Pages**.
2. In **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open **Actions > Documentation** and select **Run workflow** on `main`.
4. Open the address shown by the deployment job.
5. In **Settings > Environments > github-pages**, check that only `main` can deploy.

Then set `site_url` in `zensical.toml` to that address, with a slash at the end. This adds canonical links and a sitemap, and gives the "page not found" page its style. All other links are relative, so the site works in a subdirectory without this setting.

Recommended: protect `main` and require the **Build** check on pull requests.

## Prepare for future needs

None of these features is implemented. The current structure keeps them possible.

### Versioning strategy

The site describes one version of the application, and is published at the root.

- Pages never contain a version in their address, and links are relative. The same content can therefore be published under `/latest/`, `/stable/`, or `/1.0/` without changes.
- The version is written in a few places only. Find them with `grep -rn "1\.2" docs`.
- When a second version is needed, create a branch for the older one, such as `1.2`, and build each branch to its own directory.
- Zensical 0.1 has no built-in versioning. Its documentation proposes a modified version of `mike` for the version selector. Check the state of this feature before you choose a tool.

### Multilingual support

- The site is in English (`language = "en"`). Zensical supports one language per project.
- For French, add a second configuration, such as `zensical.fr.toml`, with its own content folder. Keep the same file names, and publish it under `/fr/`.
- The language selector is configured with `project.extra.alternate`.
- Because file names stay in English, addresses differ only by the language prefix.

### Other formats and uses

| Need | What helps |
| --- | --- |
| Offline HTML | Fonts, scripts, and images are all local. Build with `use_directory_urls = false`. |
| PDF | Each page has one H1 and an order in `nav`. Tabs and collapsible blocks need attention because a PDF shows them differently. |
| Help opened from the application | File names are stable. Use an explicit identifier for a heading that the application opens: `## Title { #stable-id }`. |

## License

No license is defined yet. The owner of ColtopGIS decides on the license of the documentation. Mermaid is distributed under the [MIT license](docs/assets/javascripts/vendor/mermaid-license.txt).
