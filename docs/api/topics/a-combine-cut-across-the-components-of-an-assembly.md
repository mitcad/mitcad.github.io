# A Combine Cut across the components of an assembly

A `combine` with the operation `cut` may take `cut_scope` in place of `target`: the occurrences it cuts, chosen as an Extrude cut's are (see the `extrude`'s `cut_scope`, and assembly cuts), with its tools (one or more solid bodies, united) as the one cutter (`scoped_cut`):

```json
{"type": "combine", "tools": ["F7.b0"], "operation": "cut",
 "sheet_walls": "square",
 "cut_scope": {"context": {"component": "C0", "occurrence": ""},
   "targets": {"type": "explicit", "included": [
     {"component": "C1", "occurrence": "O1"},
     {"component": "C2", "occurrence": "O2"},
     {"component": "C0", "occurrence": ""}]}}}
```

- **Where each target is cut.** Each occurrence is cut in its own coordinates, the tools moved there: a component placed once in its definition, a linked component or one placed more than once machined at that occurrence only, its design and other occurrences as they were (`frames` kept, as an Extrude's); the Combine's own component (the context) in its definition. The tool bodies are no targets of their own cut; Keep Tools, the tools of other components (`{"body", "occurrence", "context"}`) and `clearance` are as a one-body combine's. The preview's `cut_targets` are the Affected components, as an Extrude cut's. A weld's solid bead (a body of the weld's component) is cut as any body; a cosmetic bead has none.
- **Refused, in words:** a scope on a join or an intersection ("only a cut takes its targets across the components of an assembly"), a scope beside a `target` ("a cut across the components of an assembly takes its targets from its scope, not a target body"), a scope with `new_component`, and neither `target` nor scope ("no target body selected"); the scope's own refusals are an Extrude's.
- **`sheet_walls`** (any combine cut, with or without a scope; refused on another operation: "only a cut chooses the walls it leaves in sheet metal"): `square` or `cutter`, as an Extrude cut's ("An Extrude cut's walls in sheet metal"); left out, as before. The sheet-domain adapter re-derives each sheet the cut reaches in its own component's coordinates (a sheet of another component than the Combine's, read there; a piece machined at an occurrence from the body it cut there, its sheet valid when re-derived), so `square` makes each sheet's walls square to its own faces and keeps its Flat Pattern.
- **What the tools' own walls cut, said before it is made.** With `square`, a row of `cut_targets` whose bodies the cut cannot make square has `walls`: "Not sheet metal: the tool's own walls are cut." (a body without a sheet: a solid, a bead, an imported body without sheet regions), "No longer sheet metal, so its walls cannot be made square to the sheet: the tool's own walls are cut." (a sheet an earlier change invalidated, a fused weldment; the feature then warns "a target the cut reaches is no longer sheet metal: an earlier change, such as fusing its parts into one body, took away the sheet regions and thickness its walls are made square to, so the tool's own walls are cut there"), "Its walls cannot be made square to the sheet: the tool's own walls are cut." (a sheet whose rebuild the adapter refuses, its reason in the warning).
