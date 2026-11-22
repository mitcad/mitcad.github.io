<!-- SPDX-License-Identifier: MIT -->
# MitCad website

The source of [mitcad.org](https://mitcad.org/): a static page served by
GitHub Pages from the `main` branch of `mitcad/mitcad.github.io`.

- Plain HTML, CSS and a little JavaScript; no build step, no packages.
- `site.js` fills the download cards from the GitHub releases of
  `mitcad/Mitcad`; without it the cards link to the releases page.
- `CNAME` holds the custom domain; `.nojekyll` turns off Jekyll.
- Preview: serve the folder with any static file server and open it in a
  browser.

## The program's name

The program is **MitCad**, with a capital M and a capital C, in every
text a person reads on the site: the page, its title and description, the
logo's name, image texts and alternative texts, comments and this README.
*Mitcad*, *MitCAD* and *MITCAD* are not its name. It is the owner's rule
(22.11.2026), the same as the app's (`docs/ui-conventions.md`, "The
program's name") and MitCad Cloud's (`design/principles.md`).

- The lower-case `mitcad` is an identifier, not the name, and stays as it
  is: the domain `mitcad.org`, paths, repository names and the `.mitcad`
  suffix. The app's GitHub repository keeps its own spelling in links
  (`github.com/mitcad/Mitcad`).

Licensed under the [MIT licence](LICENSE).
