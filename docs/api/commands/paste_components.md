# `paste_components`

Paste New of components the copy_components query copied from another design: independent copies in the active component, at the timeline marker, with their nested components, names, placements, features and parameters, placed in the active component's coordinates as they were in the copied design's. A component placed more than once stays one component. No link. One undo step.

A command of [Components copied into another design › paste_components](../topics/components-copied-into-another-design.md#paste_components). Run as `{"cmd": "paste_components", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `copied` | object |  |  | yes | The copy as the copy_components query gives it, unchanged |

## Example

```json
{
  "cmd": "paste_components",
  "copied": {
    "design": "…",
    "names": [
      "Slide:1"
    ]
  }
}
```

## Result

components (each component, occurrence, name), component (the active one); link_messages say what the copy does not have.

`components` (each `component`, `occurrence`, `name`), `component` (the active one), `link_messages` (the copy's `notes`, and what else was left out); undo step `Paste New Slide` or `Paste New 2 Components`

## In the reference

```json
{"cmd": "paste_components", "copied": {"design": "…", "names": ["Slide:1"]}}
```

## Also described in

- [Mass property overrides](../topics/mass-property-overrides.md)
- [Commands › paste_bodies](../topics/commands.md#paste_bodies)
- [Components copied into another design](../topics/components-copied-into-another-design.md)
- [Components copied into another design › paste_components](../topics/components-copied-into-another-design.md#paste_components)
