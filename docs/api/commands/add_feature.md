# `add_feature`

Adds a feature at the timeline marker (or after/index) and recomputes.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "add_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | feature definition |  |  | yes | A feature definition: its `type` and that type's fields; see the [feature types](../index.md#feature-types). |
| `after` | string |  |  | no | Inserted just after this feature instead of at the marker |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `display_offset` | array or null | mm |  | no | A construction plane's drawing moved from where it is fitted, mm along the plane's x and y axes, in the same undo step |
| `display_size` | number or array or null | mm |  | no | A construction plane's square side (or [width, height]) or axis's length as drawn, mm, set in the same undo step; null or left out: drawn fitted to what it is made from |
| `fit_faces` | boolean |  | `false` | no | A thread whose faces do not fit it gets them fitted in the same undo step |
| `index` | integer |  |  | no | Inserted at this timeline position (the number of features before it) instead of at the marker |
| `name` | string |  |  | no | The feature's name; default the type's next name (Extrude1) |
| `name_by_kind` | boolean |  | `false` | no | A joint or motion link without a name is named after its type (Revolute1, RackPinion1) instead of Joint1 or MotionLink1; ignored for other features |
| `pieces` | array of object |  |  | no | With uid: what the feature remembers of the pieces of its splits, as the design file keeps it (an exported script's split pieces keep their ids) |
| `placement_sketch` | array of object |  |  | no | A hole only: the places of its holes on one face of a body (each like a hole's at placement: {"face": {"body", "face"}, "edge1", "offset1", "edge2", "offset2"}); a sketch on that face is added with a point at each place and its two distances as dimensions to the edges projected into it, and the hole on every point of that sketch, in one undo step (the reply names the sketch). Not with uid, after, index or fit_faces |
| `screen_size` | boolean |  | `false` | no | A construction plane or axis drawn at a size on the screen whatever the zoom (Keep Screen Size), set in the same undo step |
| `shared` | one of `parameter`, `own` |  |  | no | With fit_faces: change a named parameter used elsewhere too (parameter) or give the dimension its own value (own) |
| `uid` | string |  |  | no | The feature's uid instead of the next one (an exported script keeps its features' uids); refused when a feature has it, not with fit_faces |

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "extent": {
      "distance": 20,
      "type": "distance"
    },
    "operation": "new_body",
    "profiles": [
      {
        "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
        "sketch": "F1"
      }
    ],
    "type": "extrude"
  },
  "name": "Base"
}
```

## Result

uid, name, parameters created.

`uid`, `name`, `parameters` (created); with `fit_faces` `fitted` and `fit_left`; for New Bodies and New Components `areas` ([what each area made](../topics/new-bodies-and-new-components.md)); for a new-component operation placed beside a component that takes no components `placed_in`, `instead_of`, `placement_warning` ([Design policy](../topics/design-policy.md)); one undo step, the display size in it

## Refusals and errors

- `def`, `name` (optional), `component` (optional: a component's uid or name; the active component when left out), `after` or `index` (optional: where in the timeline, see [Adding a feature mid-timeline](../topics/adding-a-feature-mid-timeline.md)); `fit_faces` and `shared` (a thread, at the marker: its faces fitted to it in the same undo step, [Fitting the face to the thread](../topics/feature-definitions.md#fitting-the-face-to-the-thread)); `uid` (optional: the feature's uid instead of the next one, refused when a feature has it; counting goes on after the larger of the two, Scripts from the timeline); `pieces` (optional, with `uid`: what the feature remembers of the pieces of its splits, as the design file's `split_pieces`); `display_size` (optional, mm: a `construction_plane`'s (one side or `[width, height]`) or `construction_axis`'s drawn size, greater than 0 and at most 1 000 000; left out or null: none), `display_offset` (optional, `[x, y]` mm: how far a `construction_plane`'s drawing is moved) and `screen_size` (optional, true: Keep Screen Size; refused on another feature type before anything is added, [A construction plane's or axis's display size with its feature](../topics/feature-definitions.md#display-size-and-keep-screen-size))

## In the reference

- After a command, new bodies get display names (`Body1`, `Body2`, … the next free number), which are saved. After an `add_feature` or `edit_feature` (sent itself, not run by another command), a new body that would get a `Body<n>` and is the only body of its component takes the component's name instead (New Component named Bracket, then an Extrude in it, makes the body Bracket), unless the component is the root, still has a default `Component<n>` name, is named by a formula, is linked (or in a linked design) or a library part, the body is a `base` or `derived_part` body, or another body has the name. Opening a design, Recompute All, Update Link, imports, links and the copy commands (Paste New, Make Unique) name new bodies `Body<n>` as before; the name comes and goes with the command's undo step. A second body in the component takes the next free `Body<n>`. A solid weld's bead is named `WeldBody<n>` instead, numbered with the other bodies (`Body1`, `Body2`, `WeldBody3`, `Body4`), and never takes the component's name.

## Also described in

- [Values](../topics/values.md)
- [Feature definitions](../topics/feature-definitions.md)
- [Commands](../topics/commands.md)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Adding a feature mid-timeline](../topics/adding-a-feature-mid-timeline.md)
- [Preview](../topics/preview.md)
- [Preview › Several features in one preview](../topics/preview.md#several-features-in-one-preview)
- [Scripts › A preview's answer from mitcad-cli run](../topics/scripts.md#a-previews-answer-from-mitcad-cli-run)
- [References within a command array](../topics/references-within-a-command-array.md)
- [Design policy](../topics/design-policy.md)
- [A base feature's brief definition](../topics/a-base-features-brief-definition.md)
- [The material a preview removes](../topics/the-material-a-preview-removes.md)
- [The name a feature takes by default](../topics/the-name-a-feature-takes-by-default.md)
- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch commands](../topics/sketch-commands.md)
- [Airfoils in a sketch › An airfoil from a file](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file)
- [Geometry of other components › Sketch profiles of another component](../topics/geometry-of-other-components.md#sketch-profiles-of-another-component)
- [Feature definitions › spatial_sketch](../topics/feature-definitions.md#spatial_sketch)
- [Feature definitions › spatial_sketch › Curves of a 3D sketch that grow walls and surfaces](../topics/feature-definitions.md#curves-of-a-3d-sketch-that-grow-walls-and-surfaces)
