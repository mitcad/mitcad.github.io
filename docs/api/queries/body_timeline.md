# `body_timeline`

Lists the timeline steps of one body's history in order: the step that made it, the later steps that may change it, the step that moved it into a component, and what those steps use, across components; and the component it ends in. Nothing changes.

A query of [Queries › body_timeline](../topics/queries.md#body_timeline). Asked as `{"query": "body_timeline", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F4.b0",
  "query": "body_timeline"
}
```

## Result

`body`, `name`, `features` (feature uids in timeline order), `component` (the component the body is in after the last of them)

## Refusals and errors

- A body that no step made is refused.

## In the reference

```json
{"query": "body_timeline", "body": "F4.b0"}
```

It lists, over the whole timeline (also after the marker): the step that made the body; every later step that may change it, classified by definition as a recompute's final bodies classify them (the bodies a step names, any body of its component, any body at all), following the body into the component a `component_from_bodies` on it makes; and, step by step backwards, what each of those uses (its referenced features: a sketch, construction geometry, the creator of a body it reads with that body's own steps before it), in any component. After [`clone_body`](../topics/commands.md#clone_body) the source's list holds the copy step (it names the source); the clone's holds the source's steps through the copy, the copy and the component step. A body that no step made is refused. The application's timeline filter on a body (Show in Timeline Only on a body's row) shows these steps and the joints that place the body's component.

## Also described in

- [Commands › clone_body](../topics/commands.md#clone_body)
- [Queries › body_timeline](../topics/queries.md#body_timeline)
