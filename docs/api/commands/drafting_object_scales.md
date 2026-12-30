# `drafting_object_scales`

Edits the annotation scales of entities of a drawing's space in one undo step: makes them annotative at the current scale or not, adds scales of the list, takes scales (each keeps one), and puts moved representations back at the default one's place, in that order. Entities not annotative are passed over.

A command of [2D drafting › Annotation scaling › `drafting_object_scales`](../topics/2d-drafting.md#drafting_object_scales). Run as `{"cmd": "drafting_object_scales", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | yes | Entities' handles (hexadecimal digits) |
| `add` | array of string |  |  | no |  |
| `annotative` | boolean |  |  | no | Makes them annotative at the current scale, or not |
| `remove` | array of string |  |  | no |  |
| `reset_positions` | boolean |  |  | no | Every representation back at its default one's place |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; else the model space |

## Example

```json
{
  "add": [
    "1:5",
    "1:10"
  ],
  "cmd": "drafting_object_scales",
  "drawing": "D1",
  "handles": [
    "2A"
  ]
}
```

## Result

drawing, changed, skipped, entities (handle, annotative, scales).

## Refusals and errors

- Refused when it asks for no change or names an entity not in the space.

## In the reference

```json
{"cmd": "drafting_object_scales", "drawing": "D1", "handles": ["2A"],
 "add": ["1:5", "1:10"], "remove": ["1:20"]}
```

- `sheet` (from 0): that sheet's paper space, else the model space. In order: `annotative` true makes the entities annotative at the current scale (kinds that cannot be are passed over), false makes them not (their default representation stays); `add` adds scales of the list; `remove` takes scales (each keeps at least one; when its default goes, the next is the default and the entity's fields become it); `reset_positions` puts every representation back at the default's place. Refused when it asks for no change or names an entity not in the space. One undo step. Answer: `drawing`, `changed`, `skipped`, `entities` (`handle`, `annotative`, `scales` by name).
