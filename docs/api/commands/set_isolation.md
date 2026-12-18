# `set_isolation`

Isolates the view to bodies and occurrences; none (an empty list) shows everything again.

A command of [Commands › Visibility and display](../topics/commands.md#visibility-and-display). Run as `{"cmd": "set_isolation", …}`.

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

- [Export of the visible bodies](../topics/export-of-the-visible-bodies.md)
- [Where a sketch of a component placed several times was made](../topics/where-a-sketch-of-a-component-placed-several-times-was-made.md)
- [Body geometry in a sketch's plane › Out of the plane](../topics/body-geometry-in-a-sketchs-plane.md#out-of-the-plane)
- [New content under hidden parents is shown](../topics/new-content-under-hidden-parents-is-shown.md)
