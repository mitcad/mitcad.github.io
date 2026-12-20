# `flex`

Gives a Flex item's route: its item, nodes, length, smallest bend, polyline and on request its frames, and the problems found.

A query of [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries). Asked as `{"query": "flex", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (needed unless `preview`) |
| `preview` | boolean |  | `false` | no | (default false: true reads the previewed definition's evaluation instead, the uid left out for a previewed `add_feature`; refused when no flex item is being previewed) |
| `frames` | boolean |  | `false` | no | (default false) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "frames": true,
  "query": "flex",
  "uid": "F7"
}
```

## Result

[The flex query's answer](../topics/flex-items.md#the-flex-querys-answer)

## Refusals and errors

- `route_only` in a command that is not a preview is refused (`route_only is for a previewed flex item: preview the command, or leave it out`).
- `uid` (needed unless `preview`); `preview` (default false: true reads the previewed definition's evaluation instead, the uid left out for a previewed `add_feature`; refused when no flex item is being previewed); `frames` (default false)

## In the reference

The item is made with `add_feature` and a `flex` definition, and may be changed whole with `edit_feature`; both have their preview ([Preview](../topics/preview.md)), which the `flex` query reads with `"preview": true` for the route under the pointer. For pointer moves and node drags the previewed definition carries `"route_only": true`: the nodes are placed and the route is worked out (by the same router, with what it keeps between calls), and no solid is built, so the preview has no body and costs the route alone. That route is a quicker, rougher one: its points at the coarser steps only, with fewer of the passes that bend it within its limits (the item, and its preview without `route_only`, take the full route). The `flex` query's `preview` then gives the nodes, the polyline, the frames, the length and the problems with their places. `route_only` in a command that is not a preview is refused (`route_only is for a previewed flex item: preview the command, or leave it out`).

The `flex.*` node and item commands change one thing each, as one undo step (`Edit Flex1`), and answer with the item as the change leaves it: `flex` (its uid), `node` (the node made or changed: given by `flex.add_node`, `flex.move_node`, `flex.attach_node` and `flex.set_twist`), `nodes` (the ids in order), `length` and `warnings`.

## Also described in

- [Flex items](../topics/flex-items.md)
- [Flex items › The Flex feature: flex](../topics/flex-items.md#the-flex-feature-flex)
- [Flex items › Flex warnings, not failures](../topics/flex-items.md#flex-warnings-not-failures)
- [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries)
- [Flex items › Flex commands and queries › Flex items through the design's changes](../topics/flex-items.md#flex-items-through-the-designs-changes)
- [Flex items › End ports](../topics/flex-items.md#end-ports)
- [Hanging cables › Hanging cable commands and query](../topics/hanging-cables.md#hanging-cable-commands-and-query)
