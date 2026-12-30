# `set_isolation`

Isolates the view to bodies and occurrences; none (an empty list) shows everything again.

A command of [Visibility and display](../topics/visibility-and-display.md). Run as `{"cmd": "set_isolation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `items` | array of object |  | `[]` | no | What stays shown |

## Example

```json
{
  "cmd": "set_isolation",
  "items": [
    {
      "body": "F2.b0"
    },
    {
      "occurrence": "O1"
    }
  ]
}
```

```json
{
  "cmd": "set_isolation",
  "items": []
}
```

## Result

undo step `Isolate 2 item(s)` / `Unisolate`; an occurrence that is not there is refused

## Refusals and errors

- undo step `Isolate 2 item(s)` / `Unisolate`; an occurrence that is not there is refused

## Also described in

- [Sketch commands › Where a repeated sketch was made](../topics/sketch-commands.md#where-a-repeated-sketch-was-made)
- [Body geometry in a sketch's plane › Out of the plane](../topics/body-geometry-in-a-sketchs-plane.md#out-of-the-plane)
- [Import and export › Export of the visible bodies](../topics/import-and-export.md#export-of-the-visible-bodies)
- [Visibility and display › New content under hidden parents](../topics/visibility-and-display.md#new-content-under-hidden-parents)
- [Simulation: a component placed repeatedly](../topics/simulation-a-component-placed-repeatedly.md)
