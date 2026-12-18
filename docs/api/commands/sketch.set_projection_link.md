# `sketch.set_projection_link`

Projection Link: the Project results that list any of the entities follow their sources again (linked true) or keep their geometry where it is, fixed reference geometry, with their sources remembered (linked false); entity ids stay, so constraints and profiles that use them stay. Turning on needs a remembered source (a projection made linked, or with keep_source); one that is gone or no longer matches its curves is refused in words and nothing changes. Section curves, a sketch's face outline, projections seen in a saved Position and projections linked to an assembly's file are not switched. One undo step.

A command of [Projections › Projection Link of projected geometry, and what a projection reused](../topics/projections.md#projection-link-of-projected-geometry-and-what-a-projection-reused). Run as `{"cmd": "sketch.set_projection_link", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `entities` | array of string |  |  | yes | Curves and points of the projections (c<n>, p<n>) |
| `linked` | boolean |  | `true` | yes | Follow the source again; false keeps the geometry where it is |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "cmd": "sketch.set_projection_link",
  "entities": [
    "c4"
  ],
  "linked": false,
  "sketch": "F2"
}
```

## Result

changed (the entities), projections (how many), linked.

the sketch edit's report with `changed` (the entities of the projections that changed), `projections` (how many) and `linked`; one undo step, `Projection Link Off in <sketch>` or `Projection Link On in <sketch>`

## Refusals and errors

- Turning on needs a remembered source (a projection made linked, or with keep_source); one that is gone or no longer matches its curves is refused in words and nothing changes.

## In the reference

```json
{"cmd": "sketch.project", "sketch": "F2", "source": {"sketch": "F1", "curve": "c5"},
 "linked": false, "keep_source": true}
{"cmd": "sketch.set_projection_link", "sketch": "F2", "entities": ["c9"], "linked": true}
```

- **`sketch.set_projection_link`**: every Project result of the sketch that lists one of `entities` keeps its entities where they are and does not follow its source (`linked` false; the record moves to `unlinked_projections`), or follows it again (`linked` true; the record moves back to `projections`, the last ones). Entity ids stay, so the constraints, dimensions and profiles that use them stay; turned on, the entities move to where the source is at the next evaluation, each the fresh curve of its kind most like it, as a linked projection follows.

## Also described in

- [Projections › Projection Link of projected geometry, and what a projection reused](../topics/projections.md#projection-link-of-projected-geometry-and-what-a-projection-reused)
