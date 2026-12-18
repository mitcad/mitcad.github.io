# Where Used of a parameter

GitHub mitcad/: to see what a parameter controls before changing it. The `parameter_uses` query lists every use of one parameter in the design, read-only: a user parameter, a feature's or a dimension's model parameter (automatic as `d4` or named), or a driven dimension's reference parameter. It changes nothing: no undo step, no recompute.

| Query | Fields | Result |
|---|---|---|
| `parameter_uses` | `name` (the parameter), or without it `expression` (a field's value) and `own` (the field's own parameter), both optional | for `name`: `{name, kind, expression, uses}`; without it: `{parameters}`, the parameters the value refers to that the design has, each once in order of first appearance, `own` last when the design has it (none for neither, or for a value that does not parse) |

Each use is an object with `kind`, `direct` and `via`:

- `dimension`: a sketch dimension's value; `field` is the dimension's kind in words (`length`, `horizontal distance`, `radius`);
- `field`: a feature's field (a sketch's pattern, offset, text or conic value too); `field` in words, its last part of the definition without ids (`distance`, `taper angle`, `pattern spacing`);
- `formula`: the formula of another parameter that reaches it (a user parameter, also one a field holds directly); a field's own parameter has none, its formula is that field's value;
- `other`: another stored use, in `text` as the model names it when it refuses a delete (`the CAM setup Setup 1`, `the suppression of Extrude2`, `the condition of the field Hole_size`, `the rule Rule1`, `the configurations`).

A `dimension` or `field` use has `owner` (the feature's name), `owner_type`, `slot` (its place in the definition, for agents and logs: `extent.distance`, `dimensions[k3].length`), `parameter` (the parameter the field holds), `own` (true when that is the feature's own parameter) and `expression`: the field's value, its own parameter's formula, or the name of the parameter it holds directly. A `formula` use has `parameter` and `expression`, and `owner` and `owner_type` when a feature owns the parameter. `suppressed` is true for a suppressed feature's use. `component` is the name of the owner's component when that is not the design's root (`"component": "Bracket"`); a use in the root has none. `field` is the field in English words for agents and logs (`distance`, `taper angle`, `pattern spacing`); a second side's field says so (`distance of side 2` for an Extrude's `extent.side2.distance`, `thickness of side 2` for `thin.side2.thickness`), apart from the first side's. The application words the field from `slot` in the interface language.

`direct` is true when the use refers to the inspected parameter itself; otherwise `via` names the parameters between them, from the inspected one outwards: with `depth = width / 2` and an Extrude whose distance is `depth`, the extrusion's distance is a use of `width` with `via` `["depth"]`, and `depth`'s formula is a direct use. Each parameter is reached once, by its shortest chain of formulas. A driven dimension's own reference parameter is no use of it. The order: the dimensions and fields in timeline order, then the formulas, then the other uses.

```json
{"query": "parameter_uses", "name": "width"}
{"query": "parameter_uses", "expression": "width + gap", "own": "d4"}
```

An unknown name is refused (`unknown parameter w`); an unused parameter has an empty `uses`. The application's **Where Used…** shows the answer (app/COMMANDS.md, "Where Used of a parameter").
