# `transfer_bodies`

Tells where bodies can be transferred to: every placed component by its occurrence path, and why a component cannot take them.

A query of [Body transfers](../topics/body-transfers.md). Asked as `{"query": "transfer_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  |  |
| `source_occurrence` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`component`, `name` (the bodies' component), `source_occurrence`, `bodies` (`uid`, `name`), `destinations`: every placed component by occurrence path, the root first, as `move_to_component`'s rows (`component`, `name`, `occurrence`, `path`, `parent_occurrence`, `eligible`, `reason`)

## Refusals and errors

- Refused, changing nothing, when the bodies are not of one component at the marker, the destination is their component, a linked component or a library part, the policy refuses it, or the transfer (or a feature that worked before) would fail.
- Features after the marker are not computed: one of the source that works on a moved body later fails when the marker passes it, with the reason above.

## In the reference

A `body_transfer` feature moves bodies of another component into its own component, an existing one, at its point of the timeline. [Moving features into components](../topics/moving-features-into-components.md) moves the features that made the bodies, as if they had been made in the destination; Create Components from Bodies makes a new component of each body. A body transfer moves only the bodies, from where it is on the timeline:

`transfer_bodies` adds the feature at the marker in the destination, one undo step `Move Body1 into Bracket` (`Move 2 bodies into Bracket`). Refused, changing nothing, when the bodies are not of one component at the marker, the destination is their component, a linked component or a library part, the policy refuses it, or the transfer (or a feature that worked before) would fail. Features after the marker are not computed: one of the source that works on a moved body later fails when the marker passes it, with the reason above.

## Also described in

- [Body transfers](../topics/body-transfers.md)
- [Selection sets](../topics/selection-sets.md)
