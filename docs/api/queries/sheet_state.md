# `sheet_state`

Gives the state of a sheet-metal body: its panels with their outlines, its rules, whether it is valid, and what invalidated or blocks it. Without a body it gives every sheet-metal body's state.

A query of [Queries › sheet_state](../topics/queries.md#sheet_state). Asked as `{"query": "sheet_state", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "query": "sheet_state"
}
```

## In the reference

```json
{"query": "sheet_state","body":"F3.b0"}
```

One sheet body's state at the marker: the state's `schema` and `algorithm` version numbers, `body`, `owner`, `status`, hex `version` and `shape_generation`, `rules`, `rules_version`, the reference-frame `panels` projection, the authoritative `charts`, `bends`, `joins`, `opened` and curve `lineage`, `invalidated`, `blockers`, textual `diagnostics` and `notices`, and when present `opened_panels`, `overlays`, `gaps`, `cut_walls`, `copiers` and `approximation`. Omitting `body` returns an array of every current sheet entry. A missing or unavailable body returns `{body, status: "unavailable"}`; a state that does not match the body's geometry or owner adds the diagnostic `sheet state does not match current geometry`.

- `panels`: each has `id: {feature, slot}`, a component-local sketch `frame`, and `region.loops`, each with named exact curve segments.
- `charts`: a tagged panel or bend domain id, exact bounded material curves and a plane or cylinder embedding. A plane's `front_to_back_sign` is `positive` or `negative`; it is independent of chart winding and stays explicit when a bend is opened by the geometry primitives. The developed chart of an opened bend keeps its chart coordinates: `u` along the neutral strip from its stationary-side tangent line (`u = 0`) to the moving side (`u = BA`), `v` along the axis.
- `bends`: a bend's `folded_embedding` is its cylinder while folded and, while it is open, the cylinder that refolding would build while holding its `u = 0` side. A kerf bend's record carries its slit lattice (`lattice`; [Kerf bends](../topics/sheet-process-profiles.md#kerf-bends-living-hinges)).
- `opened`: each bend open in the evaluated sheet, with the Unfold that opened it (`by`) and its fixed panel (`stationary`).
- `gaps`: the sheet's corner gaps, each with the two panels on either side (`panels`: the face that holds the kept material and the wall, or a corner's two walls), the corner's line in the folded sheet (`line`) and the gap (`width`). Convert to Sheet Metal records one at each rip (the rip's edge), a flange on several edges one at each corner between its walls (the line in the corner's bisecting plane along the walls from where their roots meet), and Corner Seam and an Extrude Join ripped from a wall record theirs. A later flange on several edges mitres its walls across a recorded gap (finding corners across it: [`sheet_flange`](../topics/feature-definitions.md#sheet_flange)), and the Flat Pattern develops the face with the gap. A state without `gaps` (saved by an older version) reads as one with none; such a design records them when it is recomputed, its geometry the same.
- `cut_walls`: the walls ordinary features cut into the flat panels and, square to the sheet, across its bends, each `{"domain", "curve", "face"}`: the panel or bend, the curve the cut gave it and the wall by the cut's own name (`"F5:side(c1)"`; a wall through a bend has an entry in each panel and bend). References find a wall by them under its other name ([Names after a sketch change](../topics/identities-and-names.md#names-after-a-sketch-change)). A wall of a sheet's copy (a mirror's or a pattern's) has `"copy"` too, its name as the copier named it (`"F6:inst1(F5:side(c1))"`): on the copy, and in a sheet the copy was joined into, that name finds it, and the name in `face` means it on the copy alone. A wall that a Combine brought from another sheet has `"of"`, the body it was on. A state saved by an older version has none until it is recomputed.
- `copiers`: on a copy of a sheet, the mirrors and patterns it was copied by, each `[feature, role]` (`["F6", "inst1"]`), the last one first. The copy has the copier's names (`F6:inst1(F3:sheet_back(0))`) until a sheet feature builds it again, then the sheet's (`F3:sheet_back(0)`); references find its faces, walls and rims by either.
- `overlays`: the material changes the domains cannot hold, by `type`: a `change` (an ordinary fillet or chamfer, `{"feature", "type": "change", "placement", "removed"}`, [Ordinary features on a sheet body](../topics/sheet-metal-bodies.md#ordinary-features-on-a-sheet-body)), a `straight` Straight [`sheet_cut`](../topics/feature-definitions.md#sheet_cut) through a bend or an inclined panel, a `punch` ([`sheet_punch`](../topics/feature-definitions.md#sheet_punch)) and a `bead` ([`sheet_bead`](../topics/feature-definitions.md#sheet_bead)). Punch and bead overlays keep the developed form; a Straight cut's overlay and a `change` overlay block Unfold, Refold, Fold, Bend, Perforate and the Flat Pattern. An overlay carried to a copy of the body names the body it was made on as `source`.
- `status` is `valid`, `invalid` after an operation without a sheet adapter, or `blocked` when a failed operation kept geometry but stops it being used as valid material. Invalidity takes precedence when both causes exist; `blockers` still reports every responsible failed feature.
- `invalidated` names the first operation that took the sheet meaning away; later operations on the invalid body do not replace it.
- `diagnostics` are the messages of `invalidated` and the blockers; `notices` gives them with their levels: what invalidated the sheet an error, what blocks it a warning, each about its feature.

Feature previews additionally report `sheet_states` from the preview result; querying the committed document does not publish the preview. It is part of MCP's read-only query interface.

## Also described in

- [Identities and names › Names after a sketch change](../topics/identities-and-names.md#names-after-a-sketch-change)
- [Notices](../topics/notices.md)
- [Feature definitions › Mirrors and patterns of sheet metal bodies](../topics/feature-definitions.md#mirrors-and-patterns-of-sheet-metal-bodies)
- [Feature definitions › Sheet corners away from bends](../topics/feature-definitions.md#sheet-corners-away-from-bends)
- [Sheet-metal bodies](../topics/sheet-metal-bodies.md)
- [Sheet-metal bodies › Extrude Joins on a sheet](../topics/sheet-metal-bodies.md#extrude-joins-on-a-sheet)
- [Feature definitions › sheet_corner_seam](../topics/feature-definitions.md#sheet_corner_seam)
- [Feature definitions › sheet_punch](../topics/feature-definitions.md#sheet_punch)
- [Feature definitions › sheet_bead](../topics/feature-definitions.md#sheet_bead)
- [Saving a component as a design](../topics/saving-a-component-as-a-design.md)
- [Bills of Materials](../topics/bills-of-materials.md)
- [Print appearances](../topics/print-appearances.md)
- [Panelize › Panelize's Sheet Parts](../topics/panelize.md#panelizes-sheet-parts)
