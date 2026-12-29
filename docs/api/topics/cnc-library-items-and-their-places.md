# CNC library items and their places

Tool libraries, machines with their tool cribs, posts, holders, fixtures, templates and cutting data are kept in the user's CAM library and in a project's (`cam-library` in the project's folder), in the same folders and file forms (docs/cam.md, "Where CNC items live").

**`library` and `project`.** `library` is `user` or `project`; `project` is the project's folder, by default the project the design's file is in.

- A command that writes (`cam_holder_save`, `cam_fixture_save`, `cam_template_save`, `cam_template_delete`, `cam_cutting_data_put`) without `library` writes to the user's library.
- A command or a query that takes an item by its name or id (`cam_fixture_insert`, `cam_template_insert`, `cam_template_plan`, `cam_holders` with `name`, a tool's holder, a machine's post) without `library` takes the project's of the name, else the user's.
- A query that lists (`cam_fixture_library`, `cam_templates`) without `library` lists both, the project's first; each row has its `library`, its `path`, its `revision` and `shadowed`, true for a user's item whose name the project has too. `cam_holders`' `own` leaves such a one out unless `all` is true; a design's holder has `source_library`, the library that has one of its name, and `changed`, true when that one differs. `cam_library` and `cam_tool_libraries` have `revision` in their rows too.
- `cam_cutting_data` without `library` gives the user's file; `library` in the answer says whose it is. Its `used` is what the calculator uses for the design: `{mill_materials, router_materials, lists_from, shop, from}`, the project's numbers first and then the user's, one by one, `from` naming the library of each (`{<material>: {<number>: "project" or "user"}}`).

**Saves after another's.** `revision` is the start of the SHA-256 of the item's file. A command with `expected_revision` (`expected_version` for a machine, a tool library, a template or the cutting data) is refused when the file is no longer the one read ("Shrink 20 was changed elsewhere since you opened it: open it again and repeat the change."), and writes nothing. Without it the command writes as it did before.

**What comes along.** A command that writes a machine or a tool library into the project's library (`cam_machine_to_library`, `cam_library_put`, `cam_library_tool_put`, `cam_tool_library_tool_put`, `cam_crib_add`, `cam_crib_update`, `cam_item_copy`) also copies there the holders of the user's own that its tools name and the post of the user's own the machine writes with, unless the project has one of the name; `brought` in the answer lists them: `[{"kind": "holder", "name": "Shrink 20"}]`.

## The cutters of a design command

`{"query": "cam_cutters", "for": "dogbone"}` lists the tools whose sizes a design command can take: `for` is `router_edge` (router bits), `kerf_cuts` (flat, bull nose and ball end mills, V-bits and chamfer mills), `dogbone` or `mortise_tenon` (flat end mills and straight router bits). The answer is `{"groups": [{"place", "kind", "name", "tools": [{"cutter", "number", "diameter", "flute_length", "shape"}]}]}`: `place` is `design`, `project` or `user`, in that order, `kind` `machine` or `library`; `number` is null in a tool library. A group without a suitable tool is left out. `design` false leaves the design's machines out, `libraries` false the libraries (no file is read then); `project` as above.

## A feature's cutter

`router_edge`, `kerf_cuts`, `dogbone` and `mortise_tenon` take an optional `cutter`, a row's `cutter` of `cam_cutters`: which tool the sizes were copied from.

```json
{"type": "dogbone", "body": "F1.b0", "diameter": 6,
 "cutter": {"name": "6 mm flat", "key": "user/library/shop/t-0123456789ab", "kind": "flat",
            "sizes": {"diameter": 6, "flute_length": 22}}}
```

The feature is built from its own sizes alone: `cutter` changes no geometry, has no value slots, and a library that changed or is not there changes nothing. The panel compares `sizes` with the tool now and offers the new ones. The preview report of a `dogbone` or a `mortise_tenon` has `cut_depth`, how deep the cutter goes (mm), by which the panel marks shorter tools.
