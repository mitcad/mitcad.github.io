# Thread libraries of one's own

Thread sizes of one's own live in **My library** (`user`) and **This project** (`project`), beside the built-in sizes, which stay as they were (locked).

**Files.** A place's sizes are lists, one JSON file per list in its folder of threads: `threads/` of the user's library folder (`MITCAD_PRINT_LIBRARY_DIR` or the one the application sets) and `print-library/threads/` of the project. A list file:

```json
{"format": "mitcad-thread-list", "schema": 1, "name": "Microscope",
 "sizes": [{"id": "rms-08", "version": 1, "basis": "whitworth",
            "designation": "RMS 0.8 in - 36",
            "major": {"in": 0.8}, "pitch": {"tpi": 36}}]}
```

- A size's `id` is unique among all lists of its place and has nothing to do with the file's name or the designation (1 to 64 letters, digits, `-`, `_`, `.`; new ones are random, `t` and 12 hex digits). `version` is 1 when made and one more for each change of its content.
- `basis`: `iso_metric`, `unified`, `whitworth` or `trapezoidal` (part A's bases). `designation`: required, unique within its list, one line of at most 128 characters.
- `major`: exactly one of `mm` or `in`; `pitch`: exactly one of `mm`, `in` or `tpi`. Fixed positive numbers (no expressions), straight, one start, leaving the basis's profile a core.
- A list loads whole or not at all: a failing list is reported (`problems`: its file, the record `size 2 (M12x0.5)` and why) and adds no sizes; the others load. A file of a newer `schema` is not loaded and is reported. An id used in two lists of a place makes every list that holds it invalid, each reported; unrelated lists load. The folders are read on every call (the window's Refresh asks again), so a list put there by hand loads by these rules.
- **Shadowing:** where My library and This project hold the same id, the project's size is offered and the user's is `shadowed` (not choosable). The same designation alone never shadows.
- **Conflicts:** the same place, id and version with other normalized content (basis, designation, major diameter and pitch in mm; the same values in other units are no conflict) than a design's saved copy or than what was loaded earlier in the session marks the size `conflict` (why): it cannot be chosen or taken as an update until its id or version is corrected. Saved features do not change.

**Choosing a size.** A thread's `custom` (a tapped hole's `thread.custom`) may be `{"library_size": {"library": "project", "id": "rms-08", "project": "<project folder>"}}`, or by designation `{"library_size": {"designation": "RMS 0.8 in - 36", "basis": "whitworth"}}` (`basis` optional): among the choosable library sizes (built-in sizes are chosen by `standard` and `designation` as before), it succeeds only when exactly one is left, else it fails listing each candidate's basis, place and list. The command then stores a named custom thread (`thread.standard` `custom`) with the size's major diameter and pitch in mm, its basis and designation, and its origin: `"origin": {"library": "project", "id": "rms-08", "version": 1}` (and `declined`, see below). The feature never reads the library to rebuild. `add_feature` and `edit_feature` with `library_size` are of the file IO class.

**Detaching.** A committed edit that changes the basis, the resolved major diameter or pitch, or the designation takes the origin away (undoable); the same values in other units, the class, the hand, the starts, the length, Rounded Crests and Roots and the clearances do not. An edit that does not name the origin keeps it while those stay.

**Queries.**

- `thread_sizes` with `"library": true` (and `project`) adds `library`: `sizes` (each `library`, `place` (its title), `list`, `id`, `version`, `basis`, `designation`, `major` and `pitch` as stored, `major_diameter` and `pitch_mm` in mm, `minor_diameter`, `pitch_diameter`, `shadowed`, `choosable`, `conflict` when conflicting) and `problems` (`library`, `file`, `record`, `message`, `text`). Its class is then file IO.
- `thread_library` (`project`): `places` (each `library`, `title`, `folder` and `lists`: `name`, `file`, `stamp` and `sizes` as above), `problems`, the design's `copies` (`feature`, `name`, `library`, `id`, `version`, `declined`, `designation`) and `updates` (`feature`, `name`, `library`, `id`, `from_version`, `size`): a newer version at a use's origin, not a version declined, not conflicting.
- `thread_library_import` (`library`, `path`, `clashes`, `project`): what Import List… would do (as `thread_library.import_list` answers), nothing written; without `clashes` it lists the `clashes` instead of refusing.

**Commands** (namespace `thread_library.`, class file IO; each that writes is one undo step that writes the files back; `project` is the project's folder; `stamp` is a list's `stamp` as `thread_library` gave it: refused when the file changed outside MitCad since, so it is never overwritten silently; files are replaced whole or not at all):

- `new_list` (`library`, `name`), `rename_list` (`library`, `list`, `name`, `stamp`; the file stays, no version changes), `delete_list` (`library`, `list`, `stamp`; designs keep their copies). A place's list names are unique.
- `new_size` (`library`, `list`, `size`: `id` optional, `version` optional, `basis`, `designation`, `major`, `pitch`, `stamp`); the list is made when the place has none of that name.
- `edit_size` (`library`, `id`, `size` with the fields that change, `id` for a new id, `version` given by hand to correct a conflict): a change of content raises the version once (past versions seen this session with other values); no change writes nothing.
- `delete_size` (`library`, `id`, `stamp`).
- `duplicate_size` (`from`: `{"library", "id"}` or a built-in `{"standard", "designation"}`, `library`, `list`): a new id, version 1; a built-in size must be straight, single-start and of one of the four bases (`M10x1` can, an NPT size and `Tr10x4(P2)` cannot). Unified and Whitworth sizes keep inches and threads per inch.
- `copy_size` (`library`, `id`, `to`, `list`): the size with its id, version and values into the other place, which must not have the id.
- `save_size` (`feature`, `library`, `list`, `designation`): Save as Size…; a custom thread's evaluated major diameter and pitch, basis and designation (`designation` when the thread has none; refused without one); not class, hand, starts or other options; the feature does not change.
- `import_list` (`library`, `path`, `clashes`: `keep_existing`, `replace` or `keep_both`): the whole file is checked first (schema, records, uniqueness) and against the versions known (the place's, the session's, the design's copies'); any failure or a known version conflict imports nothing. Sizes whose id and content match the place's are not duplicated and keep the higher version. Other clashing ids follow the one choice: Keep existing leaves them, Replace gives the place's size the file's content under its id with a version above the file's, the place's and every saved or session version known (place v2, file v3, design v4: v5), Keep both adds the file's size under an unused id. Added sizes go into a new list named as the file's (a taken name gets a number, `DIN 13-3 (2)`); nothing added, no list. The source file is not changed or followed. Answers `list`, `added`, `replaced` (`id`, `version`), `matched`, `kept`, `clashes`, `files`.
- `export_list` (`library`, `list`, `path`): the list's file as stored.
- `update` (`features`, all offered when left out): takes the newer versions, as one undo step; only the size's own fields change (basis, designation, major diameter, pitch, the origin's version); every chosen use is checked first and if one would fail none changes. `keep` (`features`): "Keep these", each origin remembers the version declined (`declined`), which is not offered again.

Unchanged: the built-in sizes, their designations and order; undercuts take their row by the pitch and refuse a pitch without one; end chamfers follow the saved values by today's rules; the size suggested for a picked face stays a built-in coarse size; tap drills and bore rules; custom threads without an origin. CAM's Turn Threading does not offer library sizes.
