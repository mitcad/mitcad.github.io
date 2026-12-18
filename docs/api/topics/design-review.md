# Design review

A read-only review of the current design. It returns modeling guidance from the existing definitions and computed results; it does not repair references, change geometry, recompute or add an undo step. The ordinary non-print checks do not request meshes.

| Query | Fields | Result |
|---|---|---|
| `design_review` | `scope` (`all` by default, a component uid or name, or an array of feature uids), `checks` (rule ids; all when omitted, none for an empty array), `print` (`auto` by default, `true`, `false`) | `findings`: `rule`, `level` (`error`, `warning`, `info`, the Notice levels), `target` (feature uid, body uid, plate id or user parameter name), `message`, `advice`, `guide` (`topic`, `anchor`); `errors` (print checks that could not run: `rule`, `target`, `message`); `print` (`enabled`, `bodies`, `contexts`, `default_nozzle_diameter`, `default_layer_height`) |

Examples through the model query tool:

```json
{"query": "design_review", "print": false}
{"query": "design_review", "scope": "C2", "checks": ["failed-feature", "fixed-placement"]}
{"query": "design_review", "scope": ["F2", "F5"], "checks": ["sketch-underconstrained", "fixed-placement", "volatile-parent"], "print": false}
```

A component scope selects features owned by that component; `C0` selects only the root's own features, while `all` selects the whole design. A feature array selects exactly those features, each once; an empty array selects none. Unknown components, feature uids and check ids are refused. User parameters are global, so `unused-parameter` runs only with scope `all`. Geometry and sketch guidance is for unsuppressed features before the timeline marker; names and grouping also describe rolled-back and suppressed definitions.

| Rule id | Level | What it checks |
|---|---|---|
| `failed-feature` | error | A feature's current failure. |
| `auto-fixable` | warning | References which the model found under another name and Auto Fix can write back. |
| `sketch-underconstrained` | warning | A solved sketch with degrees of freedom greater than zero. |
| `sketch-fixed-heavy` | warning | Ordinary sketch entities held by fixed flags; projected geometry and the sketch axes are excluded. |
| `fixed-placement` | warning | A primitive on a fixed plane, including its picked-geometry placement, or a sketch on a fixed construction plane. |
| `volatile-parent` | warning | A selected face, edge or vertex whose topological name refers to a fillet, chamfer, pattern or mirror. Merely modifying a body after a fillet is not enough. |
| `repeated-literal` | info | The same literal length in at least three independent feature-owned parameter slots within the scope. Angles, counts, raw coordinates, shared named parameters and computed expressions are excluded. |
| `unused-parameter` | info | A user parameter not referenced by feature slots, parameter expressions or limits, bindings or configurations. |
| `default-names` | info | A feature name still formed from its type's default base followed by digits. |
| `ungrouped-timeline` | info | A feature outside every timeline group. |
| `overhang` | warning | Unsupported area from the existing print-overhang query, using the assigned bed face or design -Z, at 45 degrees. |
| `thin-wall` | warning | Thin regions from the existing print-thickness query, with a minimum of two nozzle diameters. |
| `outside-build-volume` | warning | The existing build-volume query lists the body's current shown placement outside the printer bed, height or permitted area. |
| `min-gap` | warning | Two checked bodies on the same plate (or, without plates, in the design) are apart but closer than the design's `print_in_place_gap`, else 0.3 mm, as `print_min_gap` finds them; the target is the pair's first body. |
| `stray-bodies` | warning | A piece that a feature in the scope split off a body (a cut that leaves a body in several pieces gives the extra pieces new bodies) still has a default name while another piece of the same split was named. The target is the unnamed piece. Splits where no piece is named are left to the user's naming. |
| `no-bed-face` | warning | A checked body on a print plate whose piece has no usable print bed face, so the 3D print export orients it automatically. A body on its own plate item, or on none, is a piece of its own; bodies on a plate through an occurrence item print as assembled, are one piece that turns onto a bed face of any of its bodies, and are reported once, at their first checked body. |
| `no-print-profile` | warning | A plate whose checked bodies include one without an effective printer profile: its 3MF names a placeholder printer the slicer cannot slice with. The target is the plate's id. |
| `split-profile` | warning | A feature whose profile region references a sketch change found as several regions (the region was split) or as fewer regions than the feature selected (selected regions merged). The feature builds with the regions found and otherwise keeps only its region warning; `auto_fix` writes them into the definition. |

With `print: auto`, only scoped final bodies with an assigned print bed face, a print plate or an effective printer profile are checked. Explicit `true` checks all scoped printable bodies; `false` runs no print checks. If `checks` selects no print rule, none runs regardless of `print`. `no-bed-face` and `no-print-profile` are print checks that apply only to a design with print plates; like `outside-build-volume` they request no meshes. A selected modifying feature includes the final bodies its output sets. The review uses the current body's first shown occurrence (else its first occurrence, else its own coordinates), as the underlying print queries do. Printer settings and the assigned plate are resolved through that same occurrence path, including body overrides. The build-volume check uses that placement's effective printer, which can differ from the root's printer used by the ordinary `build_volume` query. The `contexts` list identifies each checked body's occurrence path, assigned plate, effective printer, nozzle diameter and layer height, including defaults and body overrides. The build-volume check describes assembly placement, not the later export's automatic arrangement; inspect the exported plate layout too.

Without an effective nozzle size the print checks use 0.4 mm, and the assumed layer height is 0.2 mm. These defaults do not invent a printer's bed dimensions: without a bed, build-volume fit is reported in `errors` as unchecked. A failed print query likewise appears there, not as an empty successful check. Findings link to the modeling guide topic and anchor: look it up with `model_reference {"guide": "<topic>"}`. The rules `sketch-underconstrained`, `fixed-placement` and `volatile-parent` also give the hints of MCP command results ([Modeling hints in MCP command results](../topics/modeling-hints-in-mcp-command-results.md)).
