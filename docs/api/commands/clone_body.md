# `clone_body`

Clone Body: a copy of a body at the timeline marker that becomes the only body of a new component inside the body's component, where the body is, with its own occurrence. Changes before that step change both bodies; later features change the one they work on. One undo step.

A command of [Commands › clone_body](../topics/commands.md#clone_body). Run as `{"cmd": "clone_body", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | yes | The body to clone, by uid (F3.b0); it must exist at the timeline marker |

## Example

```json
{
  "body": "F3.b0",
  "cmd": "clone_body"
}
```

## Result

feature (the copy step), body, body_name, component_feature, component, name, occurrence.

`feature` (the copy step, a `move` with `copy` and the identity), `body` (the clone, `<feature>.b0`), `body_name`, `component_feature` (the `component_from_bodies` step), `component`, `name`, `occurrence`; undo step `Clone Body1`

## In the reference

```json
{"cmd": "clone_body", "body": "F2.b0"}
```

## Also described in

- [Commands › clone_body](../topics/commands.md#clone_body)
- [Queries › body_timeline](../topics/queries.md#body_timeline)
