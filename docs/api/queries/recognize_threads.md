# `recognize_threads`

Lists the threads modeled as grooves in a body: each one's axis, span, side, pitch, diameters and flank angle, the thread table's sizes that fit it, whether one size matches, and what keeps it from being converted to a cosmetic thread.

A query of [Recognize Threads](../topics/recognize-threads.md). Asked as `{"query": "recognize_threads", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | (uid) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F1.b0",
  "query": "recognize_threads"
}
```

## Result

`body`; `threads`, each: `index` (what the command names it by), `status` (`matched`: one size fits clearly best; `ambiguous`: several fit about as well, one must be chosen; `unmatched`: none fits), `convertible` (matched and without problems), `standard` and `designation` (the matched size, else null), `sizes` (the sizes that fit, closest first: `standard`, `designation`, `major_diameter`, `minor_diameter`, `pitch`), `internal`, `right_handed`, `pitch`, `lead`, `starts`, `major_diameter` and `minor_diameter` (measured on its faces, mm), `flank_angle` (degrees, or null), `start`, `end` and `direction` (its span on the axis), `length`, `turns`, `faces` (its flanks, crests and roots and its grooves' ends: the pieces of a split face each), `problems` (why it cannot be converted as it is, in words, the geometry's refusal among them); changes nothing; takes about as long as converting the threads, and a cancel stops it; asked again while the body stays as it is, it does not try the conversions that can be made again, and `convert_threads` takes the first thread's from the try

## Refusals and errors

- `body`; `threads`, each: `index` (what the command names it by), `status` (`matched`: one size fits clearly best; `ambiguous`: several fit about as well, one must be chosen; `unmatched`: none fits), `convertible` (matched and without problems), `standard` and `designation` (the matched size, else null), `sizes` (the sizes that fit, closest first: `standard`, `designation`, `major_diameter`, `minor_diameter`, `pitch`), `internal`, `right_handed`, `pitch`, `lead`, `starts`, `major_diameter` and `minor_diameter` (measured on its faces, mm), `flank_angle` (degrees, or null), `start`, `end` and `direction` (its span on the axis), `length`, `turns`, `faces` (its flanks, crests and roots and its grooves' ends: the pieces of a split face each), `problems` (why it cannot be converted as it is, in words, the geometry's refusal among them); changes nothing; takes about as long as converting the threads, and a cancel stops it; asked again while the body stays as it is, it does not try the conversions that can be made again, and `convert_threads` takes the first thread's from the try

## In the reference

A thread modelled as real grooves in a body (a supplier's STEP part, a tapped set screw hole) is plain geometry: a drawing view draws every groove. `recognize_threads` finds such threads in a body and matches each to a size of the thread table; `convert_threads` turns the picked ones into cosmetic threads, so that Thread Symbols draws them by the convention. In the application: Recognize Threads… in the Browser's menu of an imported body.

```json
{"query": "recognize_threads", "body": "F1.b0"}
→ {"body": "F1.b0", "threads": [
    {"index": 0, "status": "matched", "convertible": true,
     "standard": "iso_metric", "designation": "M6x1",
     "sizes": [{"standard": "iso_metric", "designation": "M6x1", "major_diameter": 6.0,
                "minor_diameter": 4.917468, "pitch": 1.0}],
     "internal": true, "right_handed": true, "pitch": 1.0, "lead": 1.0, "starts": 1,
     "major_diameter": 6.0, "minor_diameter": 4.917468, "flank_angle": 60.0,
     "start": [6.0, 0, 0], "end": [15.0, 0, 0], "direction": [1, 0, 0],
     "length": 9.0, "turns": 9.0, "faces": ["F1:import(7)", "F1:import(8)"],
     "problems": []}]}
{"cmd": "convert_threads", "body": "F1.b0", "threads": [{"index": 0}]}
{"cmd": "convert_threads", "body": "F1.b0",
 "threads": [{"index": 1, "standard": "unified", "designation": "1/4-20 UNC"}]}
→ {"body": "F1.b0", "converted": [{"index": 0, "conversion": "F2", "thread": "F3",
    "standard": "iso_metric", "designation": "M6x1", "internal": true}]}
```

## Also described in

- [Recognize Threads](../topics/recognize-threads.md)
