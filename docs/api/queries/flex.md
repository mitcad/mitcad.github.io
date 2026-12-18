# `flex`

Gives a Flex item's route: its item, nodes, length, smallest bend, polyline and on request its frames, and the problems found.

A query of [Flex › Queries](../topics/flex.md#queries). Asked as `{"query": "flex", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |
| `preview` | boolean |  | `false` | no | (default false: true reads the previewed definition's evaluation instead, the uid left out for a previewed `add_feature`) |
| `frames` | boolean |  | `false` | no | (default false) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

below

## In the reference

The `flex` query's answer, lengths in millimetres, points in the feature's component:

```json
{"uid": "F7", "name": "Flex1", "status": "ok",
 "item": {"name": "Hose 10", "section": {"type": "round", "diameter": 10}, "wall": 1.5, "bend_radius": 30},
 "bend_radius": 30, "bend_radius_edge": null,
 "length": 143.2, "length_parameter": "d7", "fixed_length": null, "slack": null,
 "nodes": [{"id": "n1", "point": [0, 0, 40], "normal": null, "along": 0,
            "support": "port", "ref": {"body": "F2.b0", "face": "F2:end"},
            "lost": false, "twist": 0}, …],
 "smallest_bend": {"radius": 31.4, "along": 62.0, "point": [58, 10, 9]}, "smallest_bend_edge": null,
 "polyline": [[0, 0, 40], …],
 "frames": [{"along": 0, "point": […], "tangent": […], "normal": […]}, …],
 "runs": [{"from": 21.5, "to": 58.0, "body": "F3.b0", "face": "F3:top"}, …],
 "problems": [{"kind": "bend_too_tight", "message": "the item bends more tightly than its bend radius allows",
               "from": 60.1, "to": 66.4, "places": [{"kind": "point", "at": […]}]}]}
```

- `status`: as a feature has it (`ok`, `error` with the `error` when no item was made, `suppressed`, `rolled_back`), or `preview` for the previewed definition; the fields below are given whenever the nodes were placed, the route's when a route was found. The previewed one has no `uid`, `name` or `item`, and its nodes no `ref` or `twist`: the caller holds that definition.
- `nodes`: each node where it is now (`point`), the surface's outward normal there for a node on a face (`normal`), its length along the route (`along`), its `support` (`free`, `face`, `edge`, `point` or `port`), its reference as stored (`ref`), whether what it was attached to is gone (`lost`) and its `twist`. The in-view handles are drawn at `point`.
- `polyline`: the route's centre line as points, close enough to draw; `frames` (only when asked for) the samples behind it: the unit `tangent` and the section's `y` direction (`normal`) at each.
- `runs`: the stretches that lie on a face, for agents.
- `bend_radius`, `bend_radius_edge`: the radii the route was held to (the item's own or its type's); `slack`: with a `fixed_length`, that length less the routed one (negative: too short).
- `smallest_bend`: the route's tightest bend, to show beside the radius it may not go below (`bend_radius`): the `radius` of the circle through three neighbouring samples that is the smallest, where it is (`along`, `point`); `null` for a straight route. Of a section that is not round its bends over the flat side alone (about the section's `x`: the circle's radius over its share along the sample's `normal`), and `smallest_bend_edge` its bends over the edge (about `y`), beside `bend_radius_edge` (`null` for a round section or a route that does not bend that way). Estimates as close as the samples are; whether the route is too tight is the `bend_too_tight` and `edge_bend_too_tight` problems' to say.

## Also described in

- [Flex](../topics/flex.md)
- [Flex › The `flex` feature](../topics/flex.md#the-flex-feature)
- [Flex › Warnings, not failures](../topics/flex.md#warnings-not-failures)
- [Flex › Commands](../topics/flex.md#commands)
- [Flex › Queries](../topics/flex.md#queries)
- [Flex › End ports](../topics/flex.md#end-ports)
- [Hanging cables](../topics/hanging-cables.md)
