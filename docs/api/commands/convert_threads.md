# `convert_threads`

Converts threads modeled as grooves in a body, as the recognize_threads query lists them, into cosmetic threads: per thread a Thread Conversion replaces its grooves by the plain hole or shaft face and a cosmetic Thread of its size goes on that face. A thread with problems, or an ambiguous one without a size, is refused; a replacement the geometry cannot make safely refuses the whole command and changes nothing. One undo step.

A command of [Recognize Threads](../topics/recognize-threads.md). Run as `{"cmd": "convert_threads", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | yes | The body (F1.b0) |
| `threads` | array of object |  |  | yes | The threads to convert |

## Example

```json
{
  "body": "F1.b0",
  "cmd": "convert_threads",
  "threads": [
    {
      "index": 0
    }
  ]
}
```

```json
{
  "body": "F1.b0",
  "cmd": "convert_threads",
  "threads": [
    {
      "designation": "1/4-20 UNC",
      "index": 1,
      "standard": "unified"
    }
  ]
}
```

## Result

body, converted (each index, conversion and thread features, standard, designation, internal).

`body`, `converted`: each `index`, `conversion` and `thread` (the features made), `standard`, `designation`, `internal`; one undo step `Convert Threads`

## Refusals and errors

- A thread with problems, or an ambiguous one without a size, is refused; a replacement the geometry cannot make safely refuses the whole command and changes nothing.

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
