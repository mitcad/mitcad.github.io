# `drafting_clip_outline`

Gives what a 2D sketch takes of a drafting clip, in millimeters: its base point, its curves and texts as polylines and its lone points, those it takes as construction geometry apart, for a Paste preview, with how many entities that is and how many a sketch has no place for.

A query of [2D drafting › Sketch interop › `drafting_clip_outline`](../topics/2d-drafting.md#drafting_clip_outline). Asked as `{"query": "drafting_clip_outline", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "clip": {
    "base": [
      0,
      0
    ],
    "entities": [
      {
        "center": [
          5,
          5
        ],
        "radius": 2.5,
        "type": "CIRCLE"
      }
    ],
    "version": 1
  },
  "query": "drafting_clip_outline"
}
```

## In the reference

What a sketch takes of a clip, in millimeters, for the sketch's Paste preview.

```json
{"query": "drafting_clip_outline", "clip": {"version": 1, "base": [0, 0],
 "entities": [{"type": "CIRCLE", "center": [5, 5], "radius": 2.5}]}}
```

Answer: `base`, `outline` (polylines: curves sampled, a text as its box) and `points` of what comes as profile geometry, `construction` and `construction_points` the same of what comes as construction geometry and center lines, `entities` (how many the sketch would get) and `left_out`.
