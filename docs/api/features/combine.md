# `combine`

Joins, cuts or intersects a target body with tool bodies (`Combine<n>`).

A feature definition of type `combine` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › combine](../topics/feature-definitions.md#combine).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `target` |  |  |  |  | the body joined, cut or intersected, a body of the combine's component. |
| `tools` |  |  |  |  | the tool bodies, each a plain body id or `{"body", "occurrence", "context"}` for a body of another component where an occurrence shows it (Tools in other… |
| `operation` |  |  |  |  | `join`, `cut` or `intersect`. |
| `keep_tools` | boolean |  | `false` | no | (default false): the tools stay; otherwise the combine removes them. |
| `new_component` | boolean |  | `false` | no | (default false): the target goes into a new component. |
| `tool_links` |  |  |  |  | the links of tools written as plain ids that lie in other components, by tool (files of earlier versions and imports write this form). |
| `one_body` | boolean |  | `false` | no | (a join only; default false): the union stays the target's one body, its pieces that do not touch separate solids in it. |
| `clearance` | value | mm |  |  | (a cut only; mm, a value): the tools cut as copies grown by it on every side ([A Combine cut's clearance](../topics/feature-definitions.md#a-combine-cuts-clearance)). |
| `cut_scope` |  |  |  |  | (a cut only): in place of `target`, the occurrences and bodies it cuts across the components of an assembly (A Combine Cut across the components of an… |
| `sheet_walls` |  |  |  |  | (a cut only): `square` or `cutter`, the walls a cut leaves in sheet metal, as an Extrude cut's ([extrude](../topics/feature-definitions.md#extrude)); left out, the tools' own walls. |
| `keep_appearances` | boolean |  | `false` | no | (default false; the panel's Keep Appearances): the faces the tools leave in the result show the tools' appearances, whether the tools stay or go (Faces keeping tool appearances); left out, the result… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "keep_tools": false,
    "new_component": false,
    "operation": "join",
    "target": "F2.b0",
    "tools": [
      "F4.b0"
    ],
    "type": "combine"
  }
}
```

## In the reference

Joins, cuts or intersects a target body with tool bodies (`Combine<n>`).

```json
{"type": "combine", "target": "F2.b0", "tools": ["F4.b0"], "operation": "join",
 "keep_tools": false, "new_component": false}
```

- `target`: the body joined, cut or intersected, a body of the combine's component. Left out only by a cut with `cut_scope`, which takes its targets there.
- `tools`: the tool bodies, each a plain body id or `{"body", "occurrence", "context"}` for a body of another component where an occurrence shows it ([Tools in other components](../topics/feature-definitions.md#tools-in-other-components)).
- `operation`: `join`, `cut` or `intersect`.
- `keep_tools` (default false): the tools stay; otherwise the combine removes them.
- `new_component` (default false): the target goes into a new component.
- `tool_links`: the links of tools written as plain ids that lie in other components, by tool (files of earlier versions and imports write this form).
- `one_body` (a join only; default false): the union stays the target's one body, its pieces that do not touch separate solids in it.
- `clearance` (a cut only; mm, a value): the tools cut as copies grown by it on every side ([A Combine cut's clearance](../topics/feature-definitions.md#a-combine-cuts-clearance)).
- `cut_scope` (a cut only): in place of `target`, the occurrences and bodies it cuts across the components of an assembly ([A Combine Cut across the components of an assembly](../topics/feature-definitions.md#a-combine-cut-across-the-components-of-an-assembly)).
- `sheet_walls` (a cut only): `square` or `cutter`, the walls a cut leaves in sheet metal, as an Extrude cut's ([extrude](../topics/feature-definitions.md#extrude)); left out, the tools' own walls.
- `keep_appearances` (default false; the panel's Keep Appearances): the faces the tools leave in the result show the tools' appearances, whether the tools stay or go ([Faces keeping tool appearances](../topics/faces-keeping-tool-appearances.md)); left out, the result shows the target's appearance alone, as before.

What each operation gives:

- **`join`** gives the target the union, one body per disconnected piece of it: bodies that overlap or touch at a face (within the document's join tolerance, [Join tolerance of imported designs](../topics/feature-definitions.md#join-tolerance-of-imported-designs)) fuse into one solid; solids that touch only along an edge or at a point stay pieces of their own, as a feature's join leaves them. A join of bodies that all stay apart gives each a body, one that fuses some and not others one body per connected group. The piece holding the target keeps the target's id and name: of the pieces whose box holds the target's, the one with the most faces named as the target's (the first such piece when none is left, a target inside a tool), also when an edit moves that piece away from where it was remembered. The other pieces are bodies of the combine (`<combine>.b0`, …), named and kept after upstream edits as a cut's pieces are ([Body ids of a split's pieces](../topics/splits.md#body-ids-of-a-splits-pieces)). A tool that stays apart is a piece body of the result, not the kept tool itself: with `keep_tools` the tool stays beside its piece. The pieces are the union's solids where the kernel counts several and they hold all its faces; a union with surface faces beside its solids, and a kernel that cannot count solids, keep one body. With `one_body` (every importer's join sets it: the `.f3d` and `.ipt` replay, FCStd, IFC and SolidCraft, whose files store a join of bodies that do not touch as one body) the union stays the target's one body. The Combine panel writes no `one_body`: editing such a combine there makes its join give a body per piece.
- **`cut`** removes the tools' union. The first piece in geometric order keeps the target's id and the others become bodies of the combine; a piece with less than a millionth of the volume of the largest stays in that piece's body as a lump, as with an extrusion's cut; after an upstream edit the pieces keep their ids ([Body ids of a split's pieces](../topics/splits.md#body-ids-of-a-splits-pieces)). A cut whose tools cover the whole target leaves no piece and takes the target out of the design (only where the tools enclose it: [How joins and cuts are checked](../topics/feature-definitions.md#how-joins-and-cuts-are-checked)).
- **`intersect`** keeps the common volume as the target; it fails when there is none (`the target and the tool bodies do not intersect`, also for bodies that only touch). A surface body has no volume to share: where the target is one, or every tool is, the error's message names it (`Body1 is a surface body, which has no volume; Intersect needs solid bodies that overlap: pick a solid body instead, or make this one solid with Thicken first`; several are listed), with its box as the place, whether or not the bodies meet; `error` has the ids instead (`the intersection of target F6.b0 and tools F2.b0 has no solid: Intersect needs solid bodies that overlap, and surface bodies have no volume (F2.b0)`). A surface body beside a solid tool is not named: the solid may meet the target. A target lying wholly inside the tools is the intersection as it is, with its face names.
- Faces keep their names through the boolean; tools are removed unless `keep_tools` (a consumed tool leaves its own component, once however many occurrences it was a tool in).
- A join, cut or intersection of bodies with material whose result (or the union of its tools) holds no solid fails (`the join of 257 bodies gave an empty result`, `the union of the 3 tool bodies gave an empty result`), keeping the target and the tools. Every failing combine keeps them: a feature that fails stores nothing.
- A `join` whose target and tools (of its own component) are all valid sheet metal bodies merges them into one sheet where they meet as a sheet and its mirror image or copy, and stays one body ([Mirrors and patterns of sheet metal bodies](../topics/feature-definitions.md#patterns)).
- A combine that leaves the solid geometry as it was says so with a remark ([A Combine that leaves the solid geometry unchanged](../topics/feature-definitions.md#a-combine-that-leaves-the-solid-geometry-unchanged)).
- Refused: no target (`no target body selected`), no tools (`no tool bodies selected`), a body both target and tool (`body F2.b0 is both the target and a tool`), a tool listed twice in the same place (`body F2.b0 in O1 is listed more than once`), a `tool_links` entry for a body that is not a plain-id tool (`body F2.b0 is linked but not a tool`), a `clearance` on another operation than a cut, `sheet_walls` on another operation than a cut (`only a cut chooses the walls it leaves in sheet metal`), and a mesh body as target or tool (`body F5.b0 (from Base1) is a mesh body (triangles without surfaces), which Combine cannot use; it works on solid and surface bodies`, [Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)).

#### Tools in other components

The target is a body of the combine's component; a tool may be a body of another component where an occurrence shows it, a tool entry `{"body": …, "occurrence": …}` instead of an id:

```json
{"type": "combine", "target": "F7.b0", "operation": "cut", "keep_tools": true,
 "tools": [{"body": "F2.b0", "occurrence": "O1", "context": "O2"},
           {"body": "F2.b0", "occurrence": "O3", "context": "O2"}]}
```

`occurrence` is the occurrence path to the tool's component, `context` the one to the combine's (default: its first path); the model keeps them as an `OccurrenceLink` ([Geometry of other components](../topics/geometry-of-other-components.md)), `source` and `target`. The tool is read there and moved into the combine's coordinates by the occurrences' placements at the combine's point of the timeline, so the combine follows when either occurrence moves. A body is a tool once per occurrence: two occurrences of one component (two screws of one component) are two tools, each cutting (joining, intersecting) where it is and each following its own occurrence; the occurrences not listed do nothing. The same body in the same occurrence twice is refused. The target stays a body of the combine's component: a cut changes that component's definition, so every occurrence of it shows the cut. The pieces of a join with such tools are bodies of the combine's component.

A plain id is a body of the combine's own component, or a body of another component whose link `tool_links` holds (files of earlier versions and imports write this form; it is saved and read as written):

```json
{"type": "combine", "target": "F7.b0", "tools": ["F2.b0"], "operation": "cut",
 "keep_tools": true, "tool_links": {"F2.b0": {"source": "O1", "target": "O2"}}}
```

A tool of another component without an occurrence or a link fails the combine (`body F2.b0 (from Extrude1) belongs to A; …`). Paste New, moves into components and occurrences moved into others carry both forms' links.

#### A Combine that leaves the solid geometry unchanged

A `combine` that succeeds but leaves the solid geometry as it was says so with a remark (information, see [Notices](../topics/notices.md)): in a preview's `remarks` and its `info` notices, and in the result of the `add_feature` or `edit_feature` that adds or edits it (`remarks`, and an `info` notice with the combine's uid as its `target`). It is no warning: the feature's `status` stays `ok`, its `level` null, and neither `recompute` nor the timeline repeats it. The result and `keep_tools` are as for any combine.

| Operation | When | Remark |
|---|---|---|
| `join` | every body holds solids and the union holds as many as they do together (no two fused; bodies within the document's join tolerance fuse), and, where the kernel measures, its volume is theirs together within the tolerance below | "The bodies do not touch, so the join changes no geometry: they stay separate bodies." (each a body of its own); with `one_body`: "The bodies do not touch, so the join changes no geometry: the separate solids are now in one body." |
| `cut` | the kernel's cut left the target untouched (no piece changed its volume: tools beside the target, or touching its face only) | "The tools remove no material, so the target body is unchanged." With `keep_tools` false: "The tools remove no material, so the target body is unchanged; the tool bodies are removed as Keep Tools is off." |
| `intersect` | the common volume has the target's box and solid count and its volume within the tolerance (a target lying wholly inside the tools) | "The target body lies wholly inside the tools, so it is unchanged." With `keep_tools` false: "…; the tool bodies are removed as Keep Tools is off." |

- An overlapping join and a cut or an intersection that changes the target say nothing. A join that fuses some of its bodies and leaves tool bodies apart says which ([Tool bodies a join leaves apart](../topics/tool-bodies-a-join-leaves-apart.md)). An intersection the tools miss fails (`the target and the tool bodies do not intersect`).
- An equal volume alone is no proof of an unchanged join (a tool inside the target unites to the target's volume, but to one solid): the solids' count decides, and a kernel that cannot count solids says nothing.
- The tolerance: a volume difference under 1e-6 mm (or the document's join tolerance where larger) times the surface area counts as none.
- A cut's and an intersection's remark has the target's box as its place (`{"kind": "box"}`), painted while the pointer is over the message.
- The application shows the remarks of an `add_feature` or `edit_feature` result in the message area as information when the command applies (from a command panel when it closes, in place of "Done."), and logs `Feature remark: …`. This holds for every feature's remarks (a Fillet's short tangent chain, a Cell Grid's summary).

#### A Combine cut's clearance

A combine whose operation is `cut` may take a `clearance` (mm, a value):

```json
{"type": "combine", "target": "F1.b0", "tools": ["F2.b0"], "operation": "cut",
 "keep_tools": true, "clearance": 0.15}
```

The cut then uses temporary copies of the tools grown by the clearance on every side (each face moved along its normal out of the material, the faces beside it extended along their own surfaces, so the edges stay sharp; each solid of a tool on its own), each where the tool is read (in its occurrence, moved into the combine's coordinates first): a 10 mm pin with a 0.15 mm clearance cuts a 10.3 mm cavity whose end lies 0.15 mm past the pin's. The tools themselves do not change: with `keep_tools` they stay as they are, without it they are removed. The cavity's faces keep the names of the tool faces they come from. Left out or 0, the tools cut as they are. Refused in words: a `clearance` on a `join` or an `intersect` (`a clearance applies only when the operation is Cut`), a negative one (`the clearance must not be negative`, also when a parameter change brings it in), and a tool without a solid (`a clearance needs solid tool bodies: a surface body cannot be grown`); a tool the kernel cannot grow fails the combine (`a tool body cannot be grown by the clearance: …` with the kernel's reason), the target and the tools as they were. Preview, `add_feature`, `edit_feature` and recompute work alike. The Combine panel's **Clearance** writes it (app/COMMANDS.md, *Combine*).

#### A Combine Cut across the components of an assembly

A `combine` with the operation `cut` may take `cut_scope` in place of `target`: the occurrences it cuts, chosen as an Extrude cut's are (the `extrude`'s `cut_scope`, [Assembly scope for Extrude Cut](../topics/feature-definitions.md#extrude), and [Assembly cuts](../topics/assembly-cuts.md)), with its tools (one or more solid bodies, united) as the one cutter:

```json
{"type": "combine", "tools": ["F7.b0"], "operation": "cut",
 "sheet_walls": "square",
 "cut_scope": {"context": {"component": "C0", "occurrence": ""},
   "targets": {"type": "explicit", "included": [
     {"component": "C1", "occurrence": "O1"},
     {"component": "C2", "occurrence": "O2"},
     {"component": "C0", "occurrence": ""}]}}}
```

- **Where each target is cut.** Each occurrence is cut in its own coordinates, the tools moved there: a component placed once in its definition; a linked component or one placed more than once machined at that occurrence only, its design and other occurrences as they are (`frames` kept, as an Extrude's); the Combine's own component (the context) in its definition. The tool bodies are no targets of their own cut; Keep Tools, the tools of other components (`{"body", "occurrence", "context"}`) and `clearance` are as a one-body combine's. The preview's `cut_targets` are the Affected components, as an Extrude cut's. A weld's solid bead (a body of the weld's component) is cut as any body; a cosmetic bead has none.
- **Refused, in words:** a scope on a join or an intersection (`only a cut takes its targets across the components of an assembly`), a scope beside a `target` (`a cut across the components of an assembly takes its targets from its scope, not a target body`), a scope with `new_component` (`a cut across the components of an assembly cuts them where they are, so it makes no new component`), and neither `target` nor scope (`no target body selected`); the scope's own refusals are an Extrude's.
- **`sheet_walls`** (any combine cut, with or without a scope; refused on another operation): `square` or `cutter`, as an Extrude cut's. The sheet-domain adapter re-derives each sheet the cut reaches in its own component's coordinates (a sheet of another component than the Combine's, read there; a piece machined at an occurrence from the body it cut there, its sheet valid when re-derived), so `square` makes each sheet's walls square to its own faces and keeps its Flat Pattern. A combine cut without `sheet_walls` that leaves a sheet body with no valid sheet warns as an Extrude cut does ([The warning of a cut saved before Sheet Walls](../topics/sheet-walls-of-cuts-by-other-features.md)).
- **What the tools' own walls cut, said before it is made.** With `square`, a row of `cut_targets` whose bodies the cut cannot make square has `walls`: "Not sheet metal: the tool's own walls are cut." (a body without a sheet: a solid, a bead, an imported body without sheet regions), "No longer sheet metal, so its walls cannot be made square to the sheet: the tool's own walls are cut." (a sheet an earlier change invalidated, a fused weldment; the feature then warns "a target the cut reaches is no longer sheet metal: an earlier change, such as fusing its parts into one body, took away the sheet regions and thickness its walls are made square to, so the tool's own walls are cut there"), "Its walls cannot be made square to the sheet: the tool's own walls are cut." (a sheet whose rebuild the adapter refuses, its reason in the warning).

##### A Combine Cut of Target Bodies picked one by one

An explicit `cut_scope` may name the bodies it cuts: `bodies`, beside `included`, each `{"component", "occurrence", "body"}` where it was picked. Of the included occurrences only these bodies are cut, so one cutter (one or more tools, united; a closed Form, a loft, a sweep, an imported solid) cuts several bodies at once: folded sheets at any angle and ordinary solids, in one component or in several occurrences:

```json
{"type": "combine", "tools": ["F9.b0"], "operation": "cut",
 "sheet_walls": "square",
 "cut_scope": {"context": {"component": "C0", "occurrence": ""},
   "targets": {"type": "explicit",
     "included": [{"component": "C1", "occurrence": "O1"},
                  {"component": "C3", "occurrence": "O3"},
                  {"component": "C0", "occurrence": ""}],
     "bodies": [{"component": "C1", "occurrence": "O1", "body": "F3.b0"},
                {"component": "C3", "occurrence": "O3", "body": "F8.b0"},
                {"component": "C0", "occurrence": "", "body": "F5.b0"}]}}}
```

- **Where each body is cut** is as for the scope's components: a body of a component placed once in its definition, one of a linked component or of a component placed more than once at the picked occurrence only (machined; its other occurrences and its design stay as they are), a body of the Combine's own component in its definition at the context occurrence (its bodies are named there). A body the tools reach that is not named, the tool bodies and every other occurrence keep their geometry. On a machined occurrence a named definition body stands for the pieces an earlier assembly cut shows in its place.
- **Walls.** `sheet_walls` as for any Combine cut: with `square` each sheet's walls are square to its own faces and it keeps its Flat Pattern; a body that is no sheet metal gets the ordinary Boolean cut in either mode.
- **A body the tools miss** is left as it is and said, as a one-body Combine's unchanged target is (a remark, not a failure): "The tools remove no material from one of the target bodies, so it is unchanged." (some of them / all of them, in the same words).
- **A failing target fails the whole cut** before anything changes: the preview's `cut_targets` row of its occurrence is not eligible and gives the reason, and no other target is cut. A named body that is gone fails it: "A target body is no longer there: an earlier change removed it or moved it to another component. Pick the target bodies again."; a mesh body with its refusal. The cut's error names the failing target's occurrence first, as its row does: "Root / Bracket:1: A target body is no longer there: …", so that a panel without the rows (Combine's Target Bodies) still says which target it is.
- **Refused, in words:** a body named twice (`a target body is listed more than once`), one whose occurrence is not in `included` (`a target body lies in a component the cut does not include`), one also in `excluded_bodies` (`a target body is also left out of the cut`), and a tool among them (`a body cannot be both a target body and a tool body`).
- **Kept** through saving and opening, copies (the bodies mapped as the excluded ones are), Save Component as Design (with their occurrences) and moves of occurrences and features. An Extrude, a Revolve or a Hole may take `bodies` too; their panels do not write it.

#### A Join names the bodies its union lost

A Combine Join whose union fails because it lost a body ([A union holds every body it joins](../topics/feature-definitions.md#a-union-holds-every-body-it-joins)) names those bodies as the browser does, what they could not be joined to (the target, or where the target was lost, the tool or "the tool bodies"), and what to do:

```text
Body57 could not be joined to Hemi_BOTTOM: the joined body would leave it out, as can happen where their faces touch or lie exactly on each other; move it by a small amount
```

With several tools it adds `or join it in a separate Combine`; several lost bodies read `Body2 and Body3 could not be joined to …: the joined body would leave them out, …; move them by a small amount or join them in a separate Combine`. A body without a name yet reads "a tool body" or "the target body". The panel and the timeline show that message; the pointer over it paints the points inside the lost bodies (the kernel's error gives a point inside each lost input as its places). The error's detail (agents, the log) names the bodies by their ids and keeps the kernel's text: `the union of target F2.b0 and tools F3.b0, F4.b0 lost F4.b0: …`. A failure that lists no body (a union that came out empty, or only held less volume than its largest body) is the kernel's message. The target keeps its shape and the tools stay. The names are read from the design's body names when the feature is evaluated; a rename does not evaluate it again, so the message shows the new name after the next recompute of the Join.

#### Unions of many bodies

A union of several bodies (a Combine's join, a pattern's or a mirror's `combine`):

- **Groups.** The bodies are grouped by their boxes: bodies whose boxes meet, directly or through others, are one group; each group of several is united on its own, the groups beside each other, and the groups' results go into the body without a boolean.
- **Near misses.** Before a union of 8 or more bodies whose boxes meet, the bodies are looked at pair by pair for near misses: a vertex of one lying near a face of the other but not on it (farther than their tolerances together, at most 1e-3 mm). Those pairs, and the bodies linked to them that way, are united first, with the fuzzy value below where their exact union is wrong, and the union of all is then made once.
- **A wrong union** is one that lost material (no solid where its bodies have some, or less volume than the largest of them), whose pieces the geometry kernel left unused (edges of a face it could not rebuild, faces it could not make a solid of) or where parts of one body came to meet, whatever the join tolerance. The bodies whose boxes reach those places are united first, each such place with the smallest fuzzy value from 1e-4 mm up to 1e-3 mm (or the join tolerance) that gives a sound union, and the union of all is made again with those in their places. Where nothing gives a sound union, a union that lost material fails (`the union of the shapes gave an empty result`, `the union lost material of the shapes it joins`) and one that only left pieces unused stands as it is. A feature's join of targets the tool touches that gives no solid is retried the same way and fails when it stays empty (`the join gave an empty result`).
- **A Combine's cut or intersection** whose result the kernel left pieces of unused is made again the same way, with the smallest fuzzy value from 1e-4 mm up to 1e-3 mm (or the join tolerance) that leaves nothing unused; where none does, the exact result stands.

##### A union holds every body it joins

Every union a union of bodies would return (the exact one and each fuzzy one) is checked to hold each of its bodies, whether the geometry kernel warned or not: a point inside each solid of each body (halfway along the inward normal of one of its faces to where the line leaves it; the two deepest of a few such points) must lie in or on the union. A body of which both points lie outside is missing, and the union is wrong. The check of the volume against the largest body applies too.

- A wrong union whose bodies include some that lie wholly inside another body is first made again without them, exactly: they add nothing to the union. A body counts as inside another when its box lies in the other's (1e-3 mm around) and the kernel's solid classifier puts its inside points, its vertices, points along its edges and points across its faces all in or on the other (within 1e-6 mm), not by a boolean's volume. That union is taken only where it holds every body, those left out too.
- Otherwise the bodies it holds and the bodies it misses are united each on their own (each union checked and mended the same way) and the two together, exactly; a union of two that still misses one tries the fuzzy values from 1e-4 mm up to 1e-3 mm (or the join tolerance).
- Where the union made without the bodies lying inside others fails too, its reason is the reason the union fails (`the union produced an invalid shape`, `the union lost material of the shapes it joins`): that union is the union of all. The mends after it are still tried and taken where one gives a sound union, but their own failure is not reported. Combine then fails with a message naming the bodies the union lost ([A Join names the bodies its union lost](../topics/feature-definitions.md#a-join-names-the-bodies-its-union-lost)), keeping the target and the tools.

Three more checks find what the two points miss:

- **A body left out beside a wall**. The two deepest points of a pipe that runs along a thin wall lie on the pipe's axis, which can lie on the wall's own face: the wall alone holds them. So points a little below each body's faces, all round it, are asked too: a body with at least two such points that lie in none of the other bodies, none of them in the union, is missing.
- **A part of a body lost**. A union that loses one of twelve ribs joined to a rail, or all of a rib but its stub in the rail, still holds the points above. So points below the faces that the union changed are asked too, at least four of each such face: a union holds every point inside each of its bodies, and a body with two such points farther than 0.001 mm from the union (or the fuzzy value, or twice the body's own tolerance, where that is more) counts as one the union misses. The union with its faces merged is asked the same, and where only that one lost a part the union as made is taken.
- **Bodies left apart though they overlap**. Two solids of the union that hold material in common (a ball inside both, [How joins and cuts are checked](../topics/feature-definitions.md#how-joins-and-cuts-are-checked)) and are of different bodies make it wrong. Where no fuzzy value mends it, Combine fails and names the bodies: `Body2 could not be joined to Body1: no joined body could be made of them, …`.

A union also has no face inside itself. Where the exact one has an edge of other than two faces, or a face twice, the points right beside those faces (1e-5 to 1e-3 mm from them) are asked: a face with material of the joined bodies on both sides bounds nothing. Such faces are taken away, and all others stay as they are; where what is left is closed and valid, that is the union. Where it is not, the union is wrong: it is made again with the fuzzy values from 1e-4 mm up to 1e-3 mm (or the join tolerance), each checked the same way, and where none gives a sound union, the exact one stands as made. Bodies that touch along an edge have such an edge too, but no material on both sides of a face, and their union is right. So is that of bodies whose faces are tangent along a line: the kernel may keep the band where they are nearer than its tolerance as a face they share, but a slit opens on both sides beside it, and the band is no face inside the union. No fuzzy value is tried for it, which would close the slits and join the bodies.

##### A join that does not reach as far as its bodies

A join of a tool with the bodies it touches (a Combine's join, a mirror's or a pattern's `combine`, a feature's Join operation) must reach at least as far as each body it merges in every direction: a body's farthest point lies on the union's boundary or inside another body that reaches farther. A merged piece whose box falls short of the tool's or a merged body's by more than 0.01 mm (or four times the join tolerance), first by the boxes the kernel keeps and then by tight boxes, has left part of a body out, and the join fails with `the join leaves out part of a body it joins: the geometry kernel's union does not reach as far as the body (where their faces meet tangentially, the kernel may not find where they cross)`. The feature fails with that message in the panel and the timeline; nothing is retried with a tolerance.

##### Faces on one surface merged

The unions of Combine Join, of a pattern's or a mirror's copies joined to each other, and of a cut's or intersection's tools merge faces as a boolean operation does: faces on one plane, cylinder, cone, sphere or torus within 1e-6 mm and 1e-9 rad (two planes where each face lies within 1e-6 mm of the other's plane over the face, whatever the small angle between them; the sides of two different sketch curves also within 1e-9 rad, so the sides of two lines a sketch draws at a hair's angle stay two faces), facing the same way and meeting along an edge, become one face holding all their names, so a pick of any of them still finds it, and no line is left across a flat face where two bodies were joined. Only the groups that hold a face the union made or changed are joined; a group whose joined face would not be valid stays apart (the result's shape carries an information saying so, which Combine and Mirror do not show). Real creases, steps and gaps stay; a step closed by a vertex of a large tolerance (as an Offset Face can leave) keeps the faces apart.

#### Joins that lose volume

A union never holds less than the bodies it joins, so a join of a feature's tool whose result holds less volume than a target it merged (by more than a millionth of the target's box, measured on the faces the two do not share) is wrong, with or without a join tolerance: it is tried again with the smallest fuzzy value from 1e-5 mm (up to the join tolerance where the design has one) whose result merges every target and loses none. Where none does, the exact result stands. A join that holds its targets is the exact one.

#### Join tolerance of imported designs

A design the `.f3d` import makes (`import_f3d`) has a join tolerance: the import's geometric tolerance (`geometric_tolerance`, default 0.01 mm). The bodies it keeps match the file's within that tolerance, so a tool the file joins to a body can miss the replay's body by a few micrometres, touch it only along an edge, or meet it on a face so nearly coincident that the exact join's result is invalid. A design the `.rvt` import makes (`import_rvt`) has one too, the default geometric tolerance (0.01 mm): its rebuilt elements meet in the faces the file keeps of them, which can lie on each other only within a micrometre. The design file keeps it as `"join_tolerance"` (mm; left out without one), so a saved import recomputes the same; a design made in MitCad has none and its joins are exact.

A copy keeps it: the tolerance goes with the component. When a design is inserted as a copy (`insert_component` with `"link": false`, from a file or a library, whole or its chosen `parts`) into a design with another tolerance or none, the component it becomes and each component in it have the inserted design's as their own, also a component that has features of its own and no join. The features of such a component use it, those added to it later too; the features of the design's other components use the design's, so they stay exact in a design made in MitCad. An exact design copied into one with a tolerance stays exact in the same way. In the design file it is the component's `"join_tolerance"` (mm; 0 for exact joins in a design that has a tolerance; left out where the component follows the design). What is made of such a component keeps it: a component pasted new, made unique, made by one of its features or by moving its features into a new component; saved as a design of its own, the component's tolerance is that design's. A feature moved into a component that is already there takes that component's, and the move is refused when the feature would fail there. A part converted to features in a component that has other features keeps the tolerance of those.

With a join tolerance, the joins of the features that apply a tool (extrusions, revolutions, sweeps, lofts, base features, primitives and patterns) are widened only where the exact join fails:

- a tool that touches no target joins the targets within the tolerance;
- a tool solid the exact join leaves on its own beside a target within the tolerance is merged with it;
- a join whose result is invalid is tried again;
- a join that builds no solid of the targets, or leaves faces unused or loose beside its solids (a tool against a stored body's rounded wall), is tried again, and a fuzzy value is taken only where it builds solids of the targets with every face;
- a join that leaves more edges shorter than 1e-5 mm than its operands had (two vertices a micrometre apart kept apart, as where a sketch's tangent point is found a micrometre along a wall) is tried again until it leaves no more;
- a join where a face of the tool touches a face of a target along a line (a plane and a cylinder whose axis runs parallel to it, or two cylinders with parallel axes), the two more than their tolerances but no more than the join tolerance apart or overlapping there, is tried again with a fuzzy value from that gap on and taken where it has fewer faces: the exact join keeps the band between two section lines as faces of their own (a sweep's end cap on a plane tangent to a rod whose top lay 5.9 µm above the plane kept a strip of the cap 0.0195 mm wide);
- a join that leaves more planar faces narrower than 1e-5 mm (twice their area over their boundary's length) than its operands had is tried again until it leaves no more, and a fuzzy value is taken only where it loses no face or volume and still holds every target with the tool: the exact join keeps what lies outside the target of a tool's cap whose edge runs a few nanometres outside the target's face it lies on (a shell extruded from a sketch on a band's end face, its outer arc projected 0.69 nm wider than the band's circle, kept a half ring of its start face that wide along the band's rim, which the view could not mesh);
- a join that keeps two planar faces on each other inside the body, one along the tool, their outward normals opposite and their planes no more than 1e-5 mm apart across the face (their angle times its size counts, so a plane tilted by a sketch's noise is one of them; a point inside a narrow ring face is looked for just inside its edges), is tried again with a fuzzy value up to 1e-4 mm and taken where it has as many solids and no such faces (an extrusion started on a wall kept its start face and the whole wall 3.9e-7 mm apart inside the joined body); faces that only come near each other, such as a groove a design keeps beside a chord, are left as they are.

Each takes the smallest fuzzy value that works (1e-5 mm, then 3 and 10 times each power of ten up to the tolerance). A join that works exactly is the exact one, and tools farther away stay apart.

The cuts of those features are widened alike where the exact cut fails: a cut of a body that gives an error, an invalid result, a result whose solids could not be built with all their faces, or one with pieces of the tool left inside it (where the section edges of neighbouring faces of a body kept within the tolerance end micrometres apart and the tool lies on a face of the body) is tried again with the smallest fuzzy value, as above, that gives a valid result of all its faces. A Combine's join in such a design is widened alike: a union whose result is invalid is tried again with the smallest fuzzy value that gives a valid one. A cut or union that works exactly is the exact one.

#### How joins and cuts are checked

These checks apply to every feature's join, cut and intersection (a Combine's, an extrusion's, a pattern's, a mirror's), in every design:

- **A tiny real cut is a cut.** A Cut changes its target when the faces it added or modified leave the target's boundary, however little material it removes: a point of a face of the result that is not the target's lies off the target's faces, or a point of a face the target lost lies off the result's faces, by more than 0.000001 mm (and the fuzzy value the operation ran with and the faces' tolerances). A volume that changed by more than a billionth of the body decides at once. A box cutting a cap 0.00025 mm high off a sphere 1000 mm across cuts it, as does a pin 0.002 mm deep in a body of 50 mm. A tool that only touches the target (a face on a face) or misses it inside its box leaves it alone (an extrusion's cut is then refused, `the box does not cut into any participant body`).
- **Overlapping bodies the kernel leaves whole.** A Cut that removes nothing from its target, or an Intersect that keeps nothing of it, is checked when both bodies are solids: when a ball fits inside both, its volume more than the billionth of the target's box that a cut must remove to change the target (found from a point of one body's faces inside the other, measured to both bodies' faces; the points are tried where the other body's box is: on a planar face the part of its parameters whose points can lie in that box, on a cylinder the part along its axis), the bodies hold material in common and the result is wrong; a tool dipping micrometres into a face is not such a case. The operation is made again with the smallest fuzzy value from 0.0001 mm to 0.001 mm that changes the target without leaving pieces unused or losing a section; where none does, it fails with `the cut removes nothing though the bodies overlap: the geometry kernel did not find where their faces cross; move, turn or resize the cutting shape a little and try again` (an intersection: `the intersection is empty though the bodies overlap: the geometry kernel did not find where their faces cross; move, turn or resize one of the bodies a little and try again`). A Combine fails before it changes a body: the target and its tools stay, whatever Keep Tools says. Bodies that only touch or lie apart are left alone, and a cut within an import's join tolerance keeps its own retries.
- **A join holds its tool, and leaves no overlap**. The pieces of a join are looked at as a union: two of them that hold material in common (the ball inside both, as above) were left apart by a kernel that did not find where their faces cross, and a solid of the tool of which no piece holds a point (points a little below its faces all round, at least two that lie in none of the targets) was left out. So was a part of such a solid where two of the points below its faces lie in no piece and no target, and farther from them than the largest fuzzy value tried (all of a pipe but its stub in the wall). In each case the join is made again, first exactly with every long B-spline face (more than eight times as long as wide: a spring's side over all its turns) in short parts near the other body, where the kernel had looked for the crossing at too few points of it; the merge after the join makes them one face again. Else it is made with the smallest fuzzy value from 0.0001 mm to 0.001 mm (or the join tolerance) whose pieces have neither fault, lose no volume, reach or section and leave nothing unused. Where none does, the feature fails and changes no body: `the join leaves the bodies apart though they overlap: the geometry kernel did not find where their faces cross; move, turn or resize the joined shape a little and try again`, or `the join leaves out a part of the joined shape: the geometry kernel did not find where its faces meet the body's; move, turn or resize the joined shape a little and try again`. So the warning of [a part that became a body of its own](../topics/feature-definitions.md#extrudes-operations) is only given for one that touches the bodies at most along an edge or at a point, or lies away from them. A Combine's join is checked the same way ([A union holds every body it joins](../topics/feature-definitions.md#a-union-holds-every-body-it-joins)).
- **A cut that leaves nothing of a body** is taken as the body cut away completely only where the tool encloses the body: its volume no larger than the tool's and a point inside each of its solids inside the tool. Otherwise it fails with `the cut leaves nothing of a body that the tool does not enclose: the geometry kernel lost the body's faces where the tool meets them`, and the body stays as it was.
- **A cut parts a body only along its tool.** When a cut leaves several bodies of one and one of them does not touch the tool, the result is wrong: it fails with `the cut takes the body apart where the cutting shape does not reach: the geometry kernel lost faces that hold the body together; move, turn or resize the cutting shape a little and try again`, and the body stays as it was. Parts of a body that met only along an edge or at a point before the cut may come apart.
- **A join far from the origin.** A join of bodies more than 10 m from the origin that would be refused is made once more with the same bodies moved to the origin, where the kernel's coordinates are finer, and moved back. It is checked in the same way; where it fails there too, the first refusal is reported.
- **A body inside another goes into it.** A join of two bodies of which one lies wholly inside the other is the outer body alone, also where the inner one comes as near to the outer one's side as you like, or touches it from inside. Where the kernel keeps both, or its union does not reach as far as they do, whether one lies in the other is asked of the bodies themselves: a point classifier must put points inside the inner one, its vertices and points along its edges and across its faces all in or on the outer one (within 1e-6 mm), and no vertex of the outer one and no point asked along its edges and across its faces may lie inside the inner one (deeper than 1e-6 mm and the tolerance of that vertex, edge or face). A bore, a pocket or a hollow of the outer body that runs into the inner one is filled there by the join, so the outer body as it was is not the result: the kernel's join is taken where it passes the checks above, else the join fails and says so. A piece of a join of several bodies that lies inside another piece goes into that one the same way. Of a tool of several bodies those that lie wholly inside a target may be left out of the join: the target holds them, and the others are joined to it. Nothing is varied for this, and bodies that do not lie in one another are joined as before.
- **A thin wall or ring that a cut leaves stays**, down to the distance within which two shapes touch (0.000001 mm and the tolerances of the wall's two faces, together 0.0000012 mm for bodies made in MitCad): a floor 0.00002 mm thick under a hole, or the ring a bore of radius 9.999 leaves of a ball of radius 10. Two faces nearer than that are a wall of no thickness, such as the skin a tool leaves whose face lies 0.000001 mm from the body's; a cut that keeps such a wall, also one that is so thin at one edge and opens to no more than 0.0000024 mm, is made again with a fuzzy value, which removes it.
- **A body of negative volume is never a result:** a cut, join or intersection that would give one fails with `the result would be a body turned inside out (only the walls of its hollow): the geometry kernel lost the body's outer faces where the tool meets them`.
- **Seams of faces of revolution.** A face that goes once round an axis (the side of a full `revolve`, a cylinder, cone, sphere or torus between two boundary loops that each go round the axis) has a seam edge where its surface closes on itself. An exact join, cut or intersection whose result is invalid, or that fails outright, is made again on the bodies whose faces of that kind have a seam the tool comes within 0.01 mm of, each such face rebuilt with its seam moved: to the middle of the widest range of angles about the axis that neither the tool body nor the face's own holes reach (three degrees kept clear of both). The edges of the face's two loops where the new seam meets them are split there, in the neighbouring faces too; the face keeps its names, the body its volume and faces; the result is kept where it is valid. Where no seam can be moved (a hole of the face across every free angle, a tool reaching round the axis, a loop that does not go round it once), or the operation fails there too, the first refusal stands in its own words (`the boolean operation produced an invalid shape: the tool body runs along a curved face of the body right on its seam, …`). A Circular Pattern of an emboss about a revolved body's axis whose copy lands on the seam joins so.
- **A join that leaves no solid**, also after its fuzzy retries, is made once more by gluing the shapes (the faces' edges and vertices intersected, no section curves of face pairs) and kept only where that is the union of bodies that merely touch: one valid body holding the tool and every target, no target holding material in common with the tool (no ball inside both, as above), of their volumes added up within 1e-6; otherwise `the join gave an empty result` stands.
- **A seam that steps.** A cut that removes nothing from a body with a cylindrical or conical face whose seam steps (a face merged from two whose seams lay apart, joined along an arc of the circle between them) is tried again on the body with that face rebuilt with one straight seam, the boundary edge the seam crosses split in the neighbouring face too; the faces keep their names.
- **Inflated vertex tolerances of roundings.** A rounding's or chamfer's result whose vertex tolerances the kernel inflated far beyond what the vertices' edges need (above 1 mm and ten times it) has them cut down to that; where the result is not valid without them, the rounding fails instead of handing the later booleans a body they build nothing from.

#### Joins that touch only another component's body

A feature changes only the bodies of its own component: a Join (an extrusion's, a revolution's, any feature whose `operation` is `join`) with `participants` empty works on all of its component's own bodies, and a body of another component listed there fails (`body F9.b0 (from Extrude1) belongs to Bracket; a feature works on the bodies of its own component …`). Joining into a component placed inside the feature's is not supported: the body belongs to that component's definition, which every occurrence of it shows.

When the tool touches none of its participants (or the component has no bodies of its own) but touches a body of a component placed inside the feature's, through any occurrence on any depth, the error names it:

```text
the extrusion does not touch any participant body of Brace; it touches body F9.b0
(from Extrude1) in Bracket:1, a body of another component, and a feature of Brace
joins only Brace's own bodies: choose New Body, or activate Bracket and add the
feature there
```

(`there is no body of Brace to join; …` for a component without bodies; at most three bodies are named, then `N more`). The bodies are each occurrence's under the feature's component, moved into its coordinates by the placements on the occurrence's path at the feature's point of the timeline; the test is the one Extrude's automatic operation makes, and only a failed Join reads them. Without such a body the error stays `the extrusion does not touch any participant body`. The application's panel shows the message (app/COMMANDS.md, *Extrude in a turned occurrence*).

The `sketch` query's `frame` is in the sketch's component's coordinates (as the bodies of the component are); a client that draws a direction from it in the design moves it by the `world` placement of the occurrence it shows the sketch at (the `components` query).

#### Joins of sheet metal bodies

A `join` whose target and tools (bodies of its own component) are all valid sheets with one set of rules merges each tool into the target's sheet in order, as a joined copy of a pattern is merged ([Mirrors and patterns of sheet metal bodies](../topics/feature-definitions.md#mirrors-and-patterns-of-sheet-metal-bodies)): its domains and curves renamed as the combine's, with the tool's body as the copy's key (`F11.b0/<identity>`); a mirror made as a new body and joined afterwards is one sheet, as with the mirror's own `combine`. Where they are not one sheet (a tool that overlaps the target, does not touch it, or meets it elsewhere), the combine keeps the joined solid: the sheet rebuild re-derives it where it can (flat material in a panel's plane), else the sheet is invalid with the reason (`the joined bodies are not one sheet: F18.b0 cannot be joined to it: the halves overlap: …`). A target or tool that is not a valid sheet leaves the join to that rebuild.
