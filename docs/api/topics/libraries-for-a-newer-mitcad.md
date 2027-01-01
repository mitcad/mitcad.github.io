# Libraries for a newer MitCad

A library's version may need a newer MitCad than the running one: its manifest names the oldest MitCad that can use it in `min_mitcad` (docs/libraries.md, "Versions for a newer MitCad"). Such a version is listed, but neither downloaded from MitCad Cloud nor inserted, and the newest version that this MitCad can use is taken in its place. The answers say so in two fields, each null when there is nothing to say:

```json
{"needs_mitcad": {"library": "Example bolts", "mitcad": "0.97.0",
                  "text": "Example bolts needs MitCad 0.97.0 or newer."},
 "newer_needs_mitcad": null}
```

- **`needs_mitcad`**: the version answered is for a newer MitCad. For a library: no version of it works in this one, and its newest is listed.
- **`newer_needs_mitcad`**: the version answered works; a newer one waits for the MitCad named (`A newer version of Example bolts needs MitCad 0.97.0 or newer.`; of several, what the newest needs).

`library` is the library's name for people, `mitcad` the version of MitCad.

| Where | What it says |
|---|---|
| `library_list`, `library_fetch`, `installed_libraries` | both fields of each library, for the version used here (`rev`) |
| `library_show` | both, for the version shown: `rev` when given, else the one used here |
| `library_search` | both on each component; the components of a library without a version that works are listed with `needs_mitcad` |
| `library_build_candidates` | components come only from versions that work; one that would fit, of a library without such a version, is in `refused` (a connection in `refused_connections`) with the `reason` and `needs_mitcad` |
| `library_configure` | `needs_mitcad` of the version read |
| every `versions` list, `link_target`'s too | `needs_mitcad` on each version from the newest down to the first that works; the older ones are not looked at and have null |
| `library_info` | both for the library, `needs_mitcad` on its `versions`, and `offered`: the newest approved version that this MitCad can use and the account may download, "" for none (`approved` stays the newest approved of all) |

**What is refused.** `insert_component` and `update_library_parts` with a version for a newer MitCad fail with `Example bolts needs MitCad 0.97.0 or newer`, and nothing changes; without a version, or with `HEAD`, they take the newest that works. A design whose component is of such a version keeps the bodies saved with it, and `update_links` says why. `community_library_fetch` without a version gets the newest that works; named, one for a newer MitCad is refused before any file of it is downloaded, also when the cache has it:

```json
{"error": {"class": "needs_mitcad",
  "message": "Example bolts needs MitCad 0.97.0 or newer",
  "detail": {"library": "Example bolts", "mitcad": "0.97.0"}}}
```

**Where `library_info` reads it.** From the version's `min_mitcad` when the service gives it; else from the library cache's manifest of that version, when `cache` names the folder; else from `GET /libraries/{ref}/versions/{version}`, whose answer has the manifest without the files. A version is asked for once while MitCad runs, and one that could not be read stops nothing: the download then says it.

**A field that is no version.** A missing or empty `min_mitcad` stops nothing. A value that is no version stops nothing either; `library_list`, `library_show`, `library_search`, `library_build_candidates` and `library_info` name it in `notes`, a list of sentences (`Example bolts: min_mitcad "soon" is not a version of MitCad and is not used`), which the application writes into its log once each.

The stand-in's control `/fake/library-newer` takes `min_mitcad`, and its list of versions does not give the field, as the service's does not.
