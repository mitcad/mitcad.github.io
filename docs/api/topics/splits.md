# Splits

How the features that leave a body in pieces name the pieces, and what a split's or trim's extended tool is. `split_body`, `split_face` and `trim_surface` themselves are described in their own entries ([face features](../topics/feature-definitions.md#face-features-in-common), [surface modelling](../topics/surface-modelling.md)); [keep_pieces](../topics/feature-definitions.md#keep_pieces) keeps pieces a body already holds apart, and [remove_body](../topics/feature-definitions.md#remove_body) takes a piece out of the design.

## Body ids of a split's pieces

A feature that leaves a body in several pieces (a Cut or Intersect of `extrude`, `revolve` and the other profile features, of `box` and the other primitives and of the copies of patterns and mirrors; a `combine` cut; `split_body`; a cut's `cut_scope`) gives the body's id to one piece and new ids of the feature (`F4.b0`, `F4.b1`, …) to the others. The first time, the pieces come in geometric order (along a planar splitting tool's normal for `split_body`) and the first keeps the body. The feature then remembers each piece's volume and centre of mass, and later evaluations give the ids by matching the new pieces with the remembered ones, so an upstream edit that changes the order or the number of the pieces does not hand a later feature's body (a `remove_body`'s, a fillet's, a combine's) to another piece:

- A piece matches a remembered one when its volume is within a factor of two of it and its centre moved less than a quarter of the size of the pieces (the diagonal of their bounding box). The closest pairs are taken first (volume change and shift, each 1 at the limit, added); ties go to the remembered piece listed first, then to the piece first in geometric order.
- The body that was split keeps its id for the piece that matches it. Without one it takes the piece left that comes closest to it, and every later feature that names the body warns (timeline status `warning`): `body F2.b0 is now another piece of what Extrude2 split it into (volume 40000 → 8000 mm³, centre moved 0 mm)`. The warning lasts while that result stands (until the split is evaluated again). When every piece matches another remembered piece, the body is gone.
- A remembered piece that no piece matches is not made: its id goes to no other piece, and new pieces get new ids. `remove_body` passes such a body by with a warning (`body F4.b1 is a piece Extrude2 no longer makes (its pieces changed): nothing to remove`); any other feature that names it fails with the same words. A piece like it that comes back gets the id again.
- A body left whole that never was in pieces is not remembered: when a later edit splits it, its pieces come in geometric order as the first time. Pieces the geometry kernel cannot measure also come in geometric order.
- The pieces of a surface body (`split_body`'s) are compared by their areas in place of volumes, never with a solid's; the warning then says `(area 400 → 80 mm², center moved 0 mm)`.
- Sheet-metal cuts (`sheet_cut`) keep the geometric order.
- A `split_body` by a single plane also matches the pieces by their sides of the plane ([Split Body's pieces by side](../topics/splits.md#split-bodys-pieces-by-side)).

What a feature remembers is saved with it in the design file, so a design opens with the ids it was saved with:

```json
{"uid": "F4", "name": "Extrude2", "type": "extrude", …,
 "split_pieces": [{"body": "F2.b0", "size": 70.71,
   "pieces": [{"body": "F2.b0", "volume": 40000, "centre": [25, 20, 10]},
              {"body": "F4.b0", "volume": 20, "centre": [54.5, 0.5, 10], "gone": true}]}]}
```

`body` is the body split (`pass` numbers the splits of one body when the feature splits it more than once, as a pattern's copies do), `size` the diagonal of the pieces' bounding box (mm), each piece's `volume` (mm³; 0 of a sheet, which has its `area` in mm² beside it) and `centre` (mm, in its component's coordinates), and `gone` for a piece the last evaluation did not make. A file without `split_pieces` opens in geometric order and takes it on its first recompute. The document takes what each evaluation remembers without an undo step; it is an input of the feature's evaluation like a parameter, and a result fits both what it was evaluated with and what it leaves, so the recompute cache and the result store reuse results.

## Split Body's pieces by side

A `split_body` whose tool is a single plane (no `more_tools`) gives its pieces their ids as [Body ids of a split's pieces](../topics/splits.md#body-ids-of-a-splits-pieces) says, and also by the side of the plane each piece lies on (front along the plane's normal, judged by the piece's centre of mass), so that a piece keeps its id however much its size changes: a 40 x 50 x 30 mm box split by the xy plane keeps its lower piece as the box's body and its upper piece as `F3.b0` when its length becomes 20 mm (each piece 2.5 times smaller, beyond the factor of two of the matching by measures) and 50 mm again, and a `shell` of the upper piece at the cut face (`F3:split`) keeps building.

- The sides count when there is at most one piece on each side and the pieces the last evaluation made (the remembered pieces not `gone`) are one on each of the same sides, their remembered centres judged against the plane as it is. Each piece then takes the id of the remembered piece made on its side, also when its volume and centre would match nothing or another remembered piece.
- One exception: a piece that matches by measures a remembered piece `gone` on its side whose id is older than that of the piece made there (the body split, then the split's own ids by number) takes that older id back, and the newer id is gone. A parameter set back near the value at which the piece last had its first id gives it that id again, and the sides keep it from then on; opening such a design changes nothing (the piece matches its newer id exactly).
- Otherwise the matching by measures alone holds: more pieces on one side, a side without a remembered piece or a remembered piece without a piece (a piece truly removed, for example a `keep` side changed: its id is gone and a feature that names it fails, `body F3.b0 is a piece SplitBody1 no longer makes (its pieces changed)`), two remembered centres on one side (the plane moved past one of them) or a remembered centre on the plane. Splits by a face, a body, sketch curves or several tools, and the pieces of cuts, intersections, combines, patterns, mirrors and assembly cuts, keep that matching too.
- Nothing more is saved: the sides come from the remembered centres of `split_pieces` each time.

## The extended tool of a split or trim

With `extend` (the default), `split_body`, `split_face` and `trim_surface` cut with their tool extended: a plane as a face across the bodies, a face grown along its surface, and open sketch curves lengthened.

A preview of such a feature with a plane, face or sketch-curve tool shows the tool as the feature extends it: the preview reports `"tool": true` and `preview_tool_shape()` returns it (with `tool_instances`), so that a display can show where the cut runs. It is the faces the operation itself cuts with (the same construction), clipped to the box of the bodies split (of every body of a `split_body` together) grown on every side by 5 % of its diagonal, at least 1 mm; for sketch curves the swept curves (open ones lengthened) clipped to that box. A `split_body` with further tools (`more_tools`) shows every tool that is not a body, in one compound. Without `extend`, with a body as the tool, or where the kernel cannot make it (a tool that does not reach the box), there is none; the split itself is not affected. The application logs its box (`Preview extended tool:`).

Only a preview makes it: it is made again for every preview of the feature, also when the split's result comes from the cache, and is kept in the preview's result, never in the feature's output, the cache or the result store. Recomputes, commits (which reuse the preview's result) and imports do not make it.

### Extend Splitting Tool lengthens open sketch curves

Open sketch curves as the tool (curves that bound no region, swept both ways along `direction`) are first lengthened chain by chain (a chain: curves joined end to end), so a short sketch line beside a body splits it where the line carried on would cut it:

- a **free end** of a chain (one no other chain's end meets) that lies inside the bodies' outline seen along the sweep direction (the line through it along the direction meets a body) is carried on;
- when both free ends lie outside that outline, both are carried on if the chain's sweep misses the bodies; a chain whose sweep meets them already crosses and cuts as drawn (the open chain of two lines that cuts a corner off a plate stays a corner cut);
- a line goes on along its direction, an arc of a circle or an ellipse along its curve (at most to the whole curve: a lone arc that never leaves the outline becomes its full circle, an arc in a longer chain stops a degree short of it), a spline by a straight piece along its end tangent; each end goes on until it has left the bodies' box (grown by 5 % of its diagonal, at least 1 mm) seen along the direction;
- closed chains, helices, ends where chains meet, and a chain the geometry kernel cannot measure stay as drawn.

The lengthened curves keep their names: the cut faces are `<split>:split(<split>:side(<curve>))`, a spline's straight piece's `#k` beside its own. With `extend` false the curves cut as drawn; planes, faces and bodies are not lengthened. A line that, carried on, still passes beside the body fails the split (`the splitting tool does not divide the body`).

Curves that bound regions cut as the regions' edges and are not lengthened, with one exception, in `split_body`: where such an edge ends inside a body (another curve crosses the chosen one there, for example the projected outline of a face a little smaller than the body), the chosen curve goes on past that end (drawn on, or lengthened with `extend`), and the edges leave one of the bodies whole, the chosen curves themselves are swept as open curves are, with the names of open curves' faces. A split the edges make stays as it is.

## Split for the print bed

`split_for_bed` cuts a body larger than the printer's bed into pieces with connectors (`connector`: `pins`, `dovetail` or `none`): see split-for-bed.md. The body is laid on the bed by its print orientation first ([A body's print orientation](../topics/a-bodys-print-orientation.md)); its pieces and pins take it as a direction, so the plates and the 3D print export lay them the same way. A body without one splits as it lies in the design (−Z down).

## Mirrored asymmetric components

```json
{"type": "mirror", "objects": {"type": "components", "occurrences": ["O1"]},
 "plane": "yz", "about_centre": true, "mirror_images": true,
 "mirrored": [{"source": "O1", "component": "C2", "axis": 0}]}
```

A copy of a Mirror of components is an occurrence of the same component, so it is the exact mirror image only of a component symmetric about one of its own planes ([Mirror of components about the centre of their contents](../topics/feature-definitions.md#mirror-of-components-about-the-centre-of-their-contents)). A mirror with `mirror_images: true` gives a component symmetric about none of them (the kernel tested its contents about at least one own plane and found every one asymmetric: a plate with its edges rounded on one side only) a **mirrored component** of its own, in the same command and undo step as the command whose recompute found it (adding or editing the mirror, or an edit of the source that made it asymmetric):

- a new component `<source> Mirrored` (made unique, `(1)`), holding a `derive` of the source's bodies made before the mirror, copied in the source's own coordinates (`from_component`: the source; [derive](../topics/feature-definitions.md#derive)), a `mirror` of the copies about its origin plane across `axis` (`yz`, `xz` or `xy`) and a `remove_body` of the copies, right after the mirror in the timeline; default names;
- `axis` (0 X, 1 Y, 2 Z) is the source's own axis most nearly along the mirror plane's normal as it is placed (X before Y before Z on a tie), so a source placed square to the plane gets a mirrored component placed without a turn;
- a source with occurrences of its own is mirrored as an assembly: each component placed in it gets a mirrored component (once, however often it is placed; one without bodies too), placed in the new component by `S₀ ∘ p ∘ S₁` (`p` its placement in the source at the marker, `S₀` and `S₁` the reflections across the two components' axes): where its image is. The placements follow the source's: the recompute after each edit (a move or turn of a component inside the source, a joint that moves one) places each of these occurrences where its source's image is now, in the same undo step;
- the mirror lists it in `mirrored` (`source`, the occurrence path; `component`; `axis`; `inner`, the occurrences placed in the mirrored components of an assembly, each with `source`, the occurrence it is the image of, `image`, `across`, the axis of its parent's mirrored component, and `axis`, that of its own; `deleted`, see below), and the copy, the same occurrence with step `[1, 0, 0]` (joints on it keep it, its number 1), becomes an occurrence of it, placed `R ∘ P ∘ S₀` (`S₀` the reflection across `axis` through the origin): the exact mirror image, on any mirror plane, also one of another occurrence (`plane_occurrence`). The mirrored component's bodies follow the source's (a fillet's radius, a size), and the copy follows the source's placement and the plane;
- the mirror's `infos` say it: `Bracket is symmetric about none of its own planes, so its mirror image is the component Bracket Mirrored, which mirrors its bodies`; the panel's preview (`preview_add`, `preview_edit`) makes the mirrored component in the previewed state and shows it.

A mirrored component goes with its mirror: deleting the mirror (its undo step deletes the component, the components only it holds and their features), an edit that no longer mirrors its source or `mirror_images: false` drops the entry, and the copy is an occurrence of the source again. A released copy (`release_pattern_copy`) keeps its component as an ordinary one. An edit of the mirror that leaves `mirrored` out (the panel) keeps the entries of the sources it still mirrors.

A mirrored component deleted by hand stays deleted: `delete_occurrence` of the copy (Delete on `Bracket Mirrored:1` in the browser) deletes the component, the components only it holds, their features and what depends on them, in one undo step `Delete Bracket Mirrored:1`; so does any other edit that leaves it out of the design while the mirror still mirrors its source (a released copy deleted). The entry stays with `deleted: true` (and no `inner`), the copy is the same occurrence, of the source again (joints on it keep it), numbered on from the source's occurrences and turned as a mirror without `mirror_images` turns it, and the mirror makes no new mirrored component for that source, after a recompute, an edit of the mirror or save and reopen. The mirror's `infos` say it: `Bracket is symmetric about none of its own planes and its mirrored component was deleted, so its copy is turned, not mirrored`. Undo of the deletion brings the component back; an edit that takes the source out of the mirror drops the entry, so that adding the source again makes a new one.

Refused: `mirrored` on a mirror of bodies, features or faces (`only a mirror of components makes mirrored components`), an `axis` or `across` other than 0, 1 or 2.

`mirror_images` (`true`, `false` or left out) is a version flag, as `about_centre`: a mirror of components added or edited by a command without it gets `true`; one read from a design file without it (a design written before) keeps its turned copies until it is edited, and an explicit `false` stays. A mirror of other objects keeps none. A kernel that cannot test the contents about any plane makes no mirrored component (the copy comes out turned, as before). Rectangular, Circular and Path Pattern and Pattern at Points of components, the `.f3d` import's component mirrors and Build's mount mirrors do not use this rule.
