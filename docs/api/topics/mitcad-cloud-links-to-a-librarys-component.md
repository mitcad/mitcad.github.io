# MitCad Cloud: links to a library's component

The buttons of a component's page in the Community library on the web hand the component to MitCad with

`mitcad://library/insert?library=<id>&version=<v>&component=<id>[&row=<name>][&copy=1]`,

read by the links' parser (MitCad Cloud: links, the same refusals): `library` 2 to 64 of `a-z`, `0-9` and `-`; `version` one to four numbers of at most nine digits, also after a `v`, with a label after `-` (`2.0.0-rc1`); `component` 1 to 64 letters, digits, `.`, `_` and `-`, starting with a letter or digit; `row` the name of a row of its size table, 1 to 120 characters without control characters, form-encoded as the web page writes it (`M5+%C3%97+16` is `M5 × 16`; letters, digits and `-._*~` stand for themselves); `copy` only as `1`. The codes of a refused value: `library`, `version`, `component`, `row`, `copy`. Percent-encoding anywhere but in `row` is refused (`encoded`), and so are a hand-over id and every other parameter (`unknown`). Such a link may be 2000 bytes long, for the encoded row.

`link_parse` answers `link` with `form` `library/insert`, `library`, `version`, `component`, `row` (decoded, or null) and `copy`. `link_target` reads the library's page and the version's manifest, without a sign-in and without fetching a file of the library, and answers `target`: `kind` `library_component`, `title` (the component's name), `author` (the publisher's), `library` (`key`, `name`, `versions` as `library_info` lists them), `component` (as an item of `library_components`, at the link's version), `version`, `row` and `copy`. It is `not_found` with `detail.code` `library_missing`, `version_missing` (not there, in review, rejected or hidden) or `component_missing` (not in that version). The row is not checked: the size table is in the component's design, which is fetched only by `community_library_fetch`.

In the application the link opens Insert from Library on that component, which fetches only when the user chooses Download there; its Insert opens Place Component, which starts on the link's `row` and inserts at Place (app/COMMANDS.md "Insert links of the Community library").
