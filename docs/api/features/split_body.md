# `split_body`

Cuts each body by a tool: a plane, a face (with `extend`, the default, grown along its surface: planes, cylinders, cones and spheres), a body or sketch curves.

A feature definition of type `split_body` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › split_body](../topics/feature-definitions.md#split_body).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "bodies": [
      "F2.b0"
    ],
    "extend": true,
    "offset": 20,
    "tool": "yz",
    "type": "split_body"
  }
}
```

## In the reference

```json
{"type": "split_body", "bodies": ["F2.b0"], "tool": "yz", "offset": 20, "extend": true}
```

Cuts each body by a tool: a plane, a face (with `extend`, the default, grown along its surface: planes, cylinders, cones and spheres), a body or sketch curves. A body the tool does not divide fails it ("the splitting tool does not divide the body"); a body listed twice ("body … is listed more than once") and a body as its own tool ("body … cannot split itself") are refused.

A solid is divided into solids, a surface body into surface bodies: one for each group of faces that the tool leaves joined through shared edges, open at the cut, where no face is added. Sheets that a surface body already held apart are pieces of their own too, but the tool must divide at least one of them. Solids and surface bodies may be split together.

| Field | Value |
|---|---|
| `bodies` | the bodies to split |
| `tool` | the splitting tool |
| `more_tools` | further tools like `tool`, the bodies divided by each one after another: each divides the pieces it reaches and leaves the others, and one that reaches none fails ("splitting tool <k>: it divides nothing"); the cells are those of all the tools at once; `offset` and `direction` belong to `tool` |
| `offset` | moves a plane tool along its normal |
| `direction` | the direction sketch curves are swept along, the sketch's normal by default |
| `extend` | default true: a face tool grown along its surface, open sketch curves lengthened ([below](../topics/feature-definitions.md#split-body-the-extended-tool)) |
| `tool_links` | where tool bodies of other components are seen ([below](../topics/feature-definitions.md#split-body-tools-of-other-components)) |
| `keep` | the pieces to keep ([below](../topics/feature-definitions.md#split-body-keeping-only-some-pieces)) |
| `keep_appearances` | default false (left out when false; the panel's Keep Appearances): the cut faces of a face or body tool keep the look of the tool face they are named after ([Faces keeping tool appearances](../topics/faces-keeping-tool-appearances.md)) |

**Sketch curves** are swept along `direction`: curves that bound regions of the sketch as the edges of those regions; when a chosen curve bounds no region (an open line or chain), the chosen curves themselves, swept both ways far enough to pass through the bodies, as a surface body of faces `<split>:side(<curve>)`. Open curves that cross each cut: two crossing lines make four pieces, as they do as `tool` and `more_tools`. Each chain (curves joined end to end) is swept on its own, and the split takes every part of a tool body (each shell, face or solid of it) as a tool of its own, so that parts that cross are cut where they meet; Split Face and Trim cut the same way. With no curves chosen: a sketch's regions, or every curve but construction curves of a sketch without regions. A curve the sketch lacks fails with `<sketch> has no curve <c>`, a sketch whose curves are all construction curves with `<sketch> has none of the curves`.

**Pieces and names.** The pieces come in order along a planar tool's normal (else in geometric order): the first keeps the body (uid and name), the others are new bodies of the split (`<split>.b0`, …, named `Body<n>`); later evaluations keep the pieces' ids by matching them with the pieces remembered ([Body ids of a split's pieces](../topics/splits.md#body-ids-of-a-splits-pieces)) and, for a single plane, by their sides ([below](../topics/feature-definitions.md#split-body-piece-ids-by-the-sides-of-its-plane)). The cut faces are `<split>:split` (`<split>:split(<tool face>)` for a face or body tool, `<split>:split(<segment>)` for curves that bound regions and `<split>:split(<split>:side(<curve>))` for open curves), and faces cut in two get `#k`. "body … has no pieces" where the split leaves nothing.

#### Split Body: keeping only some pieces

```json
{"type": "split_body", "bodies": ["F1.b0"], "tool": "yz", "offset": "cut",
 "keep": [{"side": "front"}]}
{"type": "split_body", "bodies": ["F1.b0"], "tool": {"body": "F2.b0"},
 "keep": [{"point": [5, 10, 5]}, {"point": [25, 10, 5]}]}
```

`keep` lists the pieces to keep; the split removes the others itself, in the same command (one undo step). Without it (or empty) every piece stays. Each entry picks pieces again at every evaluation:

- `{"point": [x, y, z]}` (the split's component coordinates) keeps the piece that holds the point inside it; a point on a piece's faces holds nothing; a point that is not finite is refused. Of a surface body it keeps the piece the point lies on (within 1e-5 mm); a point on the cut of two pieces holds neither;
- `{"on": {"body": "F1.b0", "point": [x, y, z]}}` is the same for the pieces of that one of `bodies` alone, as sheets may lie on each other or cross where the point is; a body that is not split is refused ("a piece to keep is of body …, which is not split");
- `{"side": "front"}` or `{"side": "back"}` keeps the pieces on that side of the plane tool as the plane is now (`front`: where its normal points, `offset` included), so moving the plane keeps the same side. Only with a single tool that is a plane: "a side of the plane keeps pieces only of a single plane tool: keep pieces by their points with further tools", "a side of the plane keeps pieces only when the splitting tool is a plane: keep pieces by their points".

The kept pieces get their ids among themselves as above: the first kept piece keeps the body's id and name, so keeping one piece trims the body. A body none of whose pieces is kept is removed. An entry that picks no piece warns `a piece to keep is gone (no piece holds point 2 (100, 10, 5)): the others are kept` (`no piece lies in front of the plane`, `no piece lies behind the plane` for a side); when no piece is kept at all the split fails: `none of the pieces to keep is left (…): pick the pieces to keep again`. Reorient Design turns the points with the design.

A preview of a split body lists every piece before keeping, also when the split kept none, as `piece_choices`: `[{"body", "point", "keep", "kept"}]`, one per piece in the order of the bodies and of their pieces along the tool: `point` lies inside the piece (its centre of mass when that is inside, else, of the inside points of a grid over its box, the one farthest from its faces among the 16 nearest the centre), and on a surface body's piece (of points inside its named faces, the one nearest its centre of area); `keep` is the entry that keeps it (its side when it is the only piece on that side of a single plane tool and one body is split, else its point, a surface body's with `on`) and `kept` says whether the split keeps it. A piece the kernel finds no such point of is not listed. The list is made for the preview alone: a split evaluated without it (an import, a recompute) is evaluated again when its command is first opened. The Split Body panel draws a dot at each `point` and writes the `keep` of the dots clicked (app/COMMANDS.md, "Split Body's Keep").

#### Split Body: tools of other components

```json
{"type": "split_body", "bodies": ["F7.b0"], "tool": {"body": "F2.b0"},
 "tool_links": {"F2.b0": {"source": "O1", "target": "O2"}}}
```

A body tool, or the body of a face tool, may be a body of another component when `tool_links` names where it is seen, as a combine's tools do ([combine](../topics/feature-definitions.md#combine)); it is read there, moved into the split's coordinates and left as it is. A linked body that is no tool is refused ("body … is linked but not a tool"). The Split Body panel writes `tool_links` for a face or body picked in an occurrence of another component (app/COMMANDS.md "Split Body's tools of other components"); the `.f3d` import writes them too. Without its link such a tool fails the split in words, without the body's id: `the splitting tool is in A, another component, and the split does not say where that component is placed: pick the tool again in the view, where that component is seen` (activating A would not help: the split belongs to the component of the bodies it splits). Tools and `tool_links` are references of the split: what they name is a dependency.

#### Split Body: piece ids by the sides of its plane

A `split_body` whose tool is a single plane (no `more_tools`) gives its pieces their ids by matching their volumes and centres ([Body ids of a split's pieces](../topics/splits.md#body-ids-of-a-splits-pieces)) and also by the side of the plane each piece lies on (front along the plane's normal, judged by the piece's centre of mass), so that a piece keeps its id however much its size changes: a 40 x 50 x 30 mm box split by the xy plane keeps its lower piece as the box's body and its upper piece as `F3.b0` when its length becomes 20 mm and 50 mm again, and a `shell` of the upper piece at the cut face (`F3:split`) keeps building.

- The sides count when there is at most one piece on each side and the pieces the last evaluation made (the remembered pieces not `gone`) are one on each of the same sides, their remembered centres judged against the plane as it is now. Each piece then takes the id of the remembered piece made on its side, also when its volume and centre would match nothing or another remembered piece.
- A piece that matches by measures a remembered piece `gone` on its side whose id is older than that of the piece made there (the body split, then the split's own ids by number) takes that older id back, and the newer id is gone: a design saved with a piece under a newer id gets the older one again when a parameter is set back near the value at which the piece last had it, and keeps it from then on. Opening such a design changes nothing.
- Otherwise the matching by measures alone holds: more pieces on one side, a side without a remembered piece or a remembered piece without a piece (a piece truly removed, for example a `keep` side changed: its id is gone and a feature that names it fails, `body F3.b0 is a piece SplitBody1 no longer makes (its pieces changed)`), two remembered centres on one side (the plane moved past one of them) or a remembered centre on the plane. Splits by a face, a body, sketch curves or several tools keep that matching too.
- Nothing more is saved: `split_pieces` holds the remembered pieces, and the sides come from the remembered centres each time.

#### Split Body: the extended tool

With `extend` (the default) on `split_body`, `split_face` and `trim_surface`, open sketch curves as the tool (curves that bound no region, swept both ways along `direction`) are first lengthened chain by chain (a chain: curves joined end to end), so that a short sketch line beside a body splits it where the line carried on would cut it:

- a **free end** of a chain (one no other chain's end meets) that lies inside the bodies' outline seen along the sweep direction (the line through it along the direction meets a body) is carried on;
- when both free ends lie outside that outline, both are carried on if the chain's sweep misses the bodies; a chain whose sweep meets them already crosses and cuts as drawn (the open chain of two lines that cuts a corner off a plate stays a corner cut);
- a line goes on along its direction, an arc of a circle or an ellipse along its curve (at most to the whole curve: a lone arc that never leaves the outline becomes its full circle, an arc in a longer chain stops a degree short of it), a spline by a straight piece along its end tangent; each end goes on until it has left the bodies' box (grown by 5 % of its diagonal, at least 1 mm) seen along the direction;
- closed chains, helices, ends where chains meet, and a chain the geometry kernel cannot measure stay as drawn.

The lengthened curves keep their names: the cut faces are still `<split>:split(<split>:side(<curve>))`, a spline's straight piece's `#k` beside its own. With `extend` false the curves cut as drawn; planes, faces and bodies are not lengthened. A line that, carried on, still passes beside the body fails the split ("the splitting tool does not divide the body").

Curves that bound regions cut as the regions' edges and are not lengthened. The exception is a `split_body` whose region edge ends inside a body although the chosen curve goes on, with the edges leaving a body whole: it sweeps the chosen curves themselves, as open curves ([Extend Splitting Tool lengthens open sketch curves](../topics/splits.md#extend-splitting-tool-lengthens-open-sketch-curves)).

A preview of `split_body`, `split_face` or `trim_surface` with `extend` and a plane, face or sketch-curve tool shows the tool as the feature extends it: the preview reports `"tool": true` and `preview_tool_shape()` returns it (with `tool_instances`), so that a display can show where the cut runs. It is the faces the operation itself cuts with (a plane as a face across the box, a face grown along its surface, the swept curves with open ones lengthened: the same construction), clipped to the box of the bodies split (of every body of a `split_body` together) grown on every side by 5 % of its diagonal, at least 1 mm. A `split_body` with `more_tools` shows every plane or face tool, in one compound. Without `extend`, with a body as the tool, or where the kernel cannot make it (a tool that does not reach the box), there is none; the split itself is not affected. Only a preview makes it: it is made again for every preview of the feature, also when the split's result comes from the cache, and is kept in the preview's result, never in the feature's output, the cache or the result store; recomputes, commits (which reuse the preview's result) and imports do not make it. The app logs its box (`Preview extended tool:`).
