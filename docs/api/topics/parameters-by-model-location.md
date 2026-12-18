# Parameters by model location

GitHub mitcad/: to follow shared parameters through a design, from a place of the model or from a parameter. The `parameter_locations` query gives every parameter's direct references at once, each dimension's and field's with the model paths it is in, so that Edit Parameters' two grouped views (app/COMMANDS.md, "Parameters grouped by model location or by name") are built from one answer. It only reads: no undo step, no recompute.

| Query | Fields | Result |
|---|---|---|
| `parameter_locations` |  | `{parameters}`: one per parameter in the parameters' order, `{name, references}` |

A reference is a `parameter_uses` use (above, "Where Used of a parameter") without `direct` and `via`, every one being direct: `kind` (`dimension`, `field`, `formula`, `other`), and as there `owner`, `owner_type`, `component`, `field`, `slot`, `parameter`, `own`, `expression`, `suppressed` and `text`; with `paths`, empty for a formula and another use. A field's own parameter (`d4` of an Extrude's distance, a driven dimension's measured value) has its own place as a reference (`own` true), and the parameters its formula refers to have the same place; a parameter held directly by a field has it too. A parameter nothing refers to has no reference. The references: the dimensions and fields in timeline order, then the other parameters' formulas, then the other stored uses.

A path is the list of its places from child to parent, each `{kind, uid, name, occurrence, feature}`:

- `sketch`: the sketch whose dimension or value it is, or the sketch a feature uses (one path per sketch the feature uses);
- `feature`: the feature whose field it is, or each feature (not a sketch) that uses the sketch (one path each);
- `body`: each body at the marker the feature made or changed (one path each), `feature` its creating feature;
- `component`: the occurrences of the component the body (else the feature or sketch) is in, from its own up to the one placed in the root, `uid` the occurrence's component and `name` the occurrence's (`Peg:1`); a component placed twice gives two paths, told apart by their occurrences even when the names match; a component placed nowhere is one place with its own name and no occurrence.

Places that do not apply are left out: a feature without a sketch starts with the feature, a sketch no feature uses has no feature, a feature with no body at the marker (a construction plane, one after the marker or suppressed) has none, and a place in the root has no component. `occurrence` is the placement a place is seen in (`O1/O3`, empty in the root): a sketch's, feature's and body's the occurrence of its component on this path, a component's its own. `feature` is the timeline's feature: a sketch's or a feature's own uid, a body's creating feature; none for a component.

```json
{"query": "parameter_locations"}
→ {"parameters": [{"name": "width", "references": [
     {"kind": "dimension", "owner": "Sketch1", "owner_type": "sketch",
      "field": "length", "slot": "dimensions[k3].length", "parameter": "d1",
      "own": true, "expression": "width", "component": "Peg",
      "paths": [[{"kind": "sketch", "uid": "F1", "name": "Sketch1", "occurrence": "O1/O2", "feature": "F1"},
                 {"kind": "feature", "uid": "F2", "name": "Extrude1", "occurrence": "O1/O2", "feature": "F2"},
                 {"kind": "body", "uid": "F2.b0", "name": "Pin", "occurrence": "O1/O2", "feature": "F2"},
                 {"kind": "component", "uid": "C2", "name": "Peg:1", "occurrence": "O1/O2"},
                 {"kind": "component", "uid": "C1", "name": "Asm:1", "occurrence": "O1"}]]},
     {"kind": "formula", "parameter": "depth", "expression": "width / 2", "paths": []}]},
   {"name": "free", "references": []}]}
```
