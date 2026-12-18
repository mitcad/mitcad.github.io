# `add_feature`

Adds a feature at the timeline marker (or after/index) and recomputes.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "add_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | feature definition |  |  | yes | A feature definition: its `type` and that type's fields; see the [feature types](../index.md#feature-types). |
| `after` | string |  |  | no | Inserted just after this feature instead of at the marker |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `display_size` | number or null | mm |  | no | A construction plane's square side or axis's length as drawn, mm, set in the same undo step; null or left out: drawn fitted to what it is made from |
| `fit_faces` | boolean |  | `false` | no | A thread whose faces do not fit it gets them fitted in the same undo step |
| `index` | integer |  |  | no | Inserted at this timeline position (the number of features before it) instead of at the marker |
| `name` | string |  |  | no | The feature's name; default the type's next name (Extrude1) |
| `pieces` | array of object |  |  | no | With uid: what the feature remembers of the pieces of its splits, as the design file keeps it (an exported script's split pieces keep their ids) |
| `placement_sketch` | array of object |  |  | no | A hole only: the places of its holes on one face of a body (each like a hole's at placement: {"face": {"body", "face"}, "edge1", "offset1", "edge2", "offset2"}); a sketch on that face is added with a point at each place and its two distances as dimensions to the edges projected into it, and the hole on every point of that sketch, in one undo step (the reply names the sketch). Not with uid, after, index or fit_faces |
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

`uid`, `name`, `parameters` (created); with `fit_faces` `fitted` and `fit_left`; for a new-component operation placed beside a component that takes no components `placed_in`, `instead_of`, `placement_warning` (Design policy)

the feature and its display size in one undo step (the add's label)

## Refusals and errors

- `def`, `name` (optional), `component` (optional: a component's uid or name; the active component when left out), `after` or `index` (optional: where in the timeline, see Adding a feature in the middle of the timeline); `fit_faces` and `shared` (a thread, at the marker: its faces fitted to it in the same undo step, [Fitting the face to the thread](../topics/feature-definitions.md#fitting-the-face-to-the-thread)); `uid` (optional: the feature's uid instead of the next one, refused when a feature has it; counting goes on after the larger of the two, Scripts from the timeline); `pieces` (optional, with `uid`: what the feature remembers of the pieces of its splits, as the design file's `split_pieces`)

## In the reference

- A preview (`preview` of `add_feature` or `edit_feature`) takes the same `display_size`: its `datum` `drawn` is at that size (`source` `display_size`); null draws it fitted, left out an edited feature's own size.

## Also described in

- [Values](../topics/values.md)
- [Feature definitions](../topics/feature-definitions.md)
- [Feature definitions › extrude](../topics/feature-definitions.md#extrude)
- [Feature definitions › hole](../topics/feature-definitions.md#hole)
- [Feature definitions › thread](../topics/feature-definitions.md#thread)
- [Feature definitions › thread › Fitting the face to the thread](../topics/feature-definitions.md#fitting-the-face-to-the-thread)
- [Feature definitions › loft](../topics/feature-definitions.md#loft)
- [Commands](../topics/commands.md)
- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Commands › Visibility and display › A sketch that stays shown when a feature uses it](../topics/commands.md#a-sketch-that-stays-shown-when-a-feature-uses-it)
- [Preview](../topics/preview.md)
- [Sketch commands](../topics/sketch-commands.md)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Joints › The component that holds the picks](../topics/joints.md#the-component-that-holds-the-picks)
- [A hole's placement sketch](../topics/a-holes-placement-sketch.md)
- [A tangent fillet set's tangency weight](../topics/a-tangent-fillet-sets-tangency-weight.md)
- [Support Regions](../topics/support-regions.md)
- [Kerf Cuts](../topics/kerf-cuts.md)
- [Punch](../topics/punch.md)
- [A preview's answer from mitcad-cli run](../topics/a-previews-answer-from-mitcad-cli-run.md)
