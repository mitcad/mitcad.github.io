# Flex items

A Flex item is a flexible item laid through the model: a wire, a cable, a hose, a flat cable, a strip, a belt. It is a feature type of its own, `flex`, with its own commands (`flex.*`) and queries (`flex`, `flex_items`, `end_ports`, `flex_types`). What is stored is the item (its type's data), the nodes and the options; the **route** between the nodes is derived on every evaluation: the shortest one that passes through no body and stays within the item's bend radius, along the surfaces the nodes lie on. A route with problems still makes the solid, with warnings whose places show where.

## The Flex feature: flex

```json
{"type": "flex",
 "item": {"name": "Hose 10", "section": {"type": "round", "diameter": 10},
          "wall": 1.5, "bend_radius": 30},
 "nodes": [
   {"id": "n1", "at": [0, 0, 40], "port": {"body": "F2.b0", "face": "F2:end"}},
   {"id": "n2", "at": [30, 10, 20], "on": {"body": "F3.b0", "face": "F3:top"}},
   {"id": "n3", "at": [60, 10, 5], "on": {"body": "F3.b0", "face": "F3:side1"}, "twist": 0},
   {"id": "n4", "at": [90, 40, 0]}]}
```

- `item`: the item itself, a copy of a Flex type or one written here; the design keeps it whole, so it opens the same without the library:
  - `name`;
  - `section`: `{"type": "round", "diameter": d}`, `{"type": "rectangular", "width": w, "height": h, "corner_radius": r}` (`corner_radius` 0 when left out, at most half the smaller side) or `{"type": "outline", "loops": [[<segment>, …], …]}`: closed loops of curves in section coordinates (millimetres; the first loop the outside, the others holes; segments as a sketch profile's: `line`, `arc`, `circle`, `ellipse`, `ellipse_arc`, `bspline`). **Section coordinates:** the origin is on the route, `x` is the section's width (it lies along the surface the item rests on), `y` its height, away from that surface; the route's direction is `x × y`. A rectangle is centred on the route; an outline lies where it is drawn, and rests on the surface with its lowest point (its least `y`);
  - `wall`: makes a round or a rectangular section hollow, the wall inside the section; less than half the diameter or half the smaller side. An outline is hollow by its own inner loops, and takes no `wall`;
  - `bend_radius`: the smallest radius of the route's centre line. One value for a round section. For another section it is the radius of bending over its flat side (about the section's `x`), and `bend_radius_edge` the radius of bending over its edge (about its `y`); either left out (or `null`) says the item does not bend that way. A round section must have a `bend_radius`;
  - `max_twist`: the most the section may turn about the route, radians per millimetre of length (a non-round section only; left out: no limit);
  - `appearance`, `material`: ids of an appearance and of a material: the design's own or built-in ones. The item's body gets them when the item is made, and again when an edit changes what the item names (a look set on the body by hand stays through the item's other edits); a material brings its own appearance unless the item names one. Left out, or an id the design does not have: the component's defaults;
  - `mass_per_length`: grams per metre (reported with the length; the hanging slack's shape does not depend on it);
  - `origin`: `{"library": "built_in" | "user" | "project", "id": …, "version": n}` where the copy came from; left out for an item written in the design.
- `profile`: `{"sketch": "F4", "region": "r{…}"}`, a closed region of a sketch before the feature as the section instead of the item's `section`, followed when the sketch changes. The sketch's own coordinates are the section coordinates above (its origin on the route, its y axis away from the surface); where the sketch lies in the model does not matter. Saved as a type, its loops become an `outline`.
- `bend_radius`, `bend_radius_edge`: this item's own bend radii in place of its type's ([values](../topics/values.md): a number, a parameter's name or an expression; slots `bend_radius`, `bend_radius_edge`).
- `fixed_length`: a value (slot `fixed_length`): the item is that long. Longer than the route (by more than 0.01 mm), with a [direction of gravity](../topics/gravity.md) in the design, its slack hangs that way ([Hanging slack](../topics/flex-items.md#hanging-slack)); without one the route is not changed and the `flex` query reports `slack`, the fixed length less the routed one. Shorter than the route (by more than 0.01 mm), the item warns `too_short`.
- `length`: the item's own reference parameter (slot `length`), which every evaluation sets to the route's length: a driven parameter (`kind` `reference`, comment `Flex1 length (driven)`) that expressions and later features use, and that nothing sets. Left out of a definition, the item keeps the one it has or gets a new one with the next free name; the `flex` query names it (`length_parameter`). A parameter that is not the item's own is refused.
- `nodes`: two or more, in order from the item's start to its end. Each:
  - `id`: `n<k>` (`n` and a number), unique in the item; the commands make them;
  - `at`: `[x, y, z]` in the feature's component. For a free node (no `on`, no `port`) it is the node's place. For an attached one it is where the node was last put: the node is the point of what it is attached to nearest to `at`, so it slides on its face or along its edge; and it is where the node stays when what it was attached to is gone. The model keeps it up to date: after every evaluation that finds the node on what it is attached to, `at` is where the node is then (also when its face or its pipe moved it), so a node whose attachment is lost later stays where it last was;
  - `on`: what the node is attached to, a [reference](../topics/references-to-geometry.md): a face of a body (`{"body", "face"}`: the node lies on the face and the item rests on it there), an edge (`{"body", "edge"}`: the nearest point of the edge), a vertex, a sketch point, a construction point, a joint origin or a derived part's mount frame (its origin) or the origin (that point);
  - `port`: the cap face of a Pipe or of another Flex item (`{"body", "face"}` with a face `F5:start` or `F5:end`, an [end port](../topics/flex-items.md#end-ports)), only at the first or the last node: the item begins at the middle of the cap, leaves along the cap's outward normal, takes the port's section orientation there, and follows when the pipe changes. A node has `on` or `port`, not both;
  - `twist`: radians the section is turned about the route at the node, right hand about the route's direction, beyond what the route gives it (0 when left out; a half turn of a flat cable is `pi`).
- `links`, `datum_links`: the occurrence links of bodies and of construction features, sketches or derived parts (by their mount frames, `{"mount": "F7:mount(end_b)"}`) of other components that nodes are attached to, as a construction plane's (a body's or a feature's uid to `{"source", "target"}` paths). A caller need not write them: a node's `on` or `port` may say where the geometry was picked, with `occurrence` (the occurrence path to its component) and `context` (optional: the path the item's component is seen at), as `sketch.project` takes them ([Geometry of other components](../topics/geometry-of-other-components.md)); `add_feature`, `edit_feature`, their previews and the node commands turn those into the links, and the stored reference is the plain one. The `flex.*` commands drop a link that no node uses.

The feature makes one new body in its component, and nothing else: it joins and cuts no body.

- **Routing.** Between two neighbouring nodes that lie on faces of bodies that touch (or of one body) the route runs along the surfaces, held off them by the distance from the route to the section's resting side (a round section's radius, half a rectangle's height, an outline's lowest point), crossing from face to face; over a sharp edge it rounds with the bend radius and leaves the surface for that stretch. Any other stretch is a smooth curve through the air around the bodies in its way. Every solid of the design at the feature's point of the timeline is an obstacle: the bodies of the feature's component, and the bodies of every other component at each place its occurrences put it (moved into the feature's component as its first occurrence places that), other Flex items among them; the item's own earlier run is one too. Shown or hidden makes no difference: the route is the same whatever is on display. Items may touch.
- **Orientation.** On a surface the section's resting side (`-y`) stays against the surface. Through the air the section goes from the orientation at one end of the stretch to that at the other with the least twist. A node's `twist` turns it there. At a port the orientation is the port's.
- **Faces** of the body: `start` and `end` (the caps, each an [end port](../topics/flex-items.md#end-ports)), `side0` for a round section and `inner0` for its bore; for a rectangle `side0` (the resting side) to `side3` counter-clockwise about the route's direction, `corner0` to `corner3` after each when the corners are rounded, and `inner<i>` likewise for the bore; for an outline `side<i>` in the order of its outer loop's segments and `inner<i>` in the order of the inner loops' segments.
- **Refused** (the feature fails, or the command is refused): fewer than two nodes; a node id that is not `n<number>`, or used twice; a node's place or twist that is not a finite number; a node with both `on` and `port`; a `port` at a node that is not the first or the last, or on a face that is not a cap of a Pipe or a Flex item before the feature; a section size, wall, bend radius, twist limit or mass per length that is not greater than zero; a negative corner radius, or one more than half the smaller side; an outline with no curves, or with a `wall`; a wall that fills the section; a round section without a bend radius; an item whose nodes are all at one point.

### Hanging slack

With a `fixed_length` longer than the route and a direction of gravity in the design, the slack hangs: it is shared among the stretches between two neighbouring nodes that run mostly through the air, by their lengths, and each such stretch passes through points of a curve that hangs from its two nodes toward gravity (in the plane of the stretch's chord and gravity, its sag along the part of gravity square to the chord): a parabola while its bottom bends no tighter than the bend radius, else straight sides into an arc of the bend radius. A point of the curve whose way down meets a body rests on it, the section's reach above it. The route is then made through those points (by the same router: around bodies, within the bend radius), and again, up to three times, asking for what it lacked of the fixed length, until it is within 0.1 % of it (at least 0.01 mm) or stops growing (the slack lies on what is below; `slack` then says how much is left). Stretches on faces do not hang. The direction is the design's in the feature's component's coordinates; the item is evaluated again when it changes.

## Flex warnings, not failures

A route that is not clean does not fail the feature: the item is made on the best route found, and the feature carries warnings (level `warning`, [Notices](../topics/notices.md)) whose `places` are points and boxes along the route where the trouble is; the application paints them while the pointer is over the message. The messages are plain words, without names, ids or coordinates:

| `kind` | Message |
|---|---|
| `passes_through` | `the item passes through a body` |
| `bend_too_tight` | `the item bends more tightly than its bend radius allows` |
| `edge_bend_too_tight` | `the item bends over its edge more tightly than its type allows` (a section that is not round; `bend_too_tight` is then its bends over the flat side) |
| `twist_over_limit` | `the item twists more than its type allows` |
| `no_clean_route` | `no route was found that passes through nothing within the bend radius; the item is drawn on the nearest one` |
| `face_lost` | `a face a node was on no longer exists; the node stays where it was` |
| `reference_lost` | `what a node was attached to no longer exists; the node stays where it was` |
| `port_lost` | `the end the item was attached to no longer exists; the node stays where it was` |
| `too_short` | `the item's fixed length is too short to reach between its ends` (places: the route's two ends; the route is the shortest one) |

A lost node keeps its last place (`at`) as a free node until it is attached again (`flex.attach_node`). The `flex` query's `problems` give agents the detail the messages leave out: each problem's `kind`, the stretch of the route (`from` and `to`, millimetres along it), the node (`node`) and what it was attached to (`was`) for a lost one, the body it passes through (`body`), and its `places`.

Only what leaves no item at all is an error: a definition refused as above, or a solid the kernel cannot build along the route; the route and its nodes are then still given by the `flex` query, so the nodes can be moved.

## Flex commands and queries

The item is made with `add_feature` and a `flex` definition, and may be changed whole with `edit_feature`; both have their preview ([Preview](../topics/preview.md)), which the `flex` query reads with `"preview": true` for the route under the pointer. For pointer moves and node drags the previewed definition carries `"route_only": true`: the nodes are placed and the route is worked out (by the same router, with what it keeps between calls), and no solid is built, so the preview has no body and costs the route alone. That route is a quicker, rougher one: its points at the coarser steps only, with fewer of the passes that bend it within its limits (the item, and its preview without `route_only`, take the full route). The `flex` query's `preview` then gives the nodes, the polyline, the frames, the length and the problems with their places. `route_only` in a command that is not a preview is refused (`route_only is for a previewed flex item: preview the command, or leave it out`).

The `flex.*` node and item commands change one thing each, as one undo step (`Edit Flex1`), and answer with the item as the change leaves it: `flex` (its uid), `node` (the node made or changed: given by `flex.add_node`, `flex.move_node`, `flex.attach_node` and `flex.set_twist`), `nodes` (the ids in order), `length` and `warnings`.

| Command | Fields | Result |
|---|---|---|
| `flex.add_node` | `flex` (the feature's uid), `at` [x, y, z], `on` or `port` (optional, as a node's; with `occurrence` and `context` for geometry of another component), `twist` (optional, default 0), `place`: `"end"` (default: after the last node, the item grows), `"start"` (before the first) or `{"after": "n2"}` (between that node and the next) | `node` the new id |
| `flex.move_node` | `flex`, `node`, `at` [x, y, z] | the node put there: a free node at the point, an attached one at the point of its face, edge or point nearest to it (its attachment stays) |
| `flex.attach_node` | `flex`, `node`, exactly one of `on` (a reference), `port` (a cap face) or `"free": true` (with `occurrence` and `context` for geometry of another component); `at` (optional: where on the new face or edge; left out, where the node is at present) | the node attached to that instead, or free in space where it is; refused with none or more than one of `on`, `port` and `free` (`flex.attach_node takes one of on, port and free`) |
| `flex.delete_node` | `flex`, `node` | the route goes straight from the node before to the node after; refused when two nodes would not be left (`the item needs at least two nodes; delete the item instead`); no `node` in the answer |
| `flex.set_twist` | `flex`, `node`, `twist` (radians, a finite number) |  |
| `flex.set_item` | `flex`, and what changes: `item` (the whole item, as in the definition) or `type` (the id of a Flex type, copied into the item with its `origin`: a built-in one, or with `library` (`user`, `project`; `project` then the project's folder) one of that library; not both, `flex.set_item takes the item or a type's id, not both`), `profile` (`null`: the item's own section again), `bend_radius`, `bend_radius_edge`, `fixed_length` (values; `null` takes one away, left out leaves it) | no `node` in the answer. MCP refuses the `library` form (it reads a library's folder): a built-in type by its id, or the item written whole |

A node id or a feature that does not exist, or a feature that is not a Flex item, is refused in plain words (`the item has no node n9`, `feature F9 does not exist`); nothing changes then. An agent takes a built-in type by its id, `{"cmd": "flex.set_item", "flex": "F7", "type": "hose-10"}`, or writes the item whole.

| Query | Fields | Result |
|---|---|---|
| `flex` | `uid` (needed unless `preview`); `preview` (default false: true reads the previewed definition's evaluation instead, the uid left out for a previewed `add_feature`; refused when no flex item is being previewed); `frames` (default false) | [The flex query's answer](../topics/flex-items.md#the-flex-querys-answer) |
| `flex_items` |  | every Flex item before the timeline marker, in timeline order: `{"uid", "name", "item" (its name), "type" (its origin's id, when it has one), "body", "length", "length_parameter" (the name of the parameter that holds it), "mass" (grams, when the item has a mass per length: the length in metres times the grams per metre), "warnings" (how many)}`; the rows of a cut list. The `parts_list` query's row of an item's body has the item's name as its `designation`, and `flex` (the item's uid), `length` and `flex_type` (its origin's id) beside it; the body's computed properties have its `Length` |
| `end_ports` | `feature` (optional: only that Pipe's or Flex item's), `body` (optional: only the ports of that body, the one under the pointer; only its faces are looked at), `occurrence` (optional: the path the ports' component was picked at, as a node's `on`), `context` (optional, with `occurrence`: the path `component` is seen at; its first when left out), `component` (optional, with `occurrence`: the component of the item that will use the ports, uid or name; the active one when left out) | [End ports](../topics/flex-items.md#end-ports) |

### The flex query's answer

Lengths in millimetres, points in the feature's component:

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
- `nodes`: each node where it is (`point`), the surface's outward normal there for a node on a face (`normal`), its length along the route (`along`), its `support` (`free`, `face`, `edge`, `point` or `port`), its reference as stored (`ref`), whether what it was attached to is gone (`lost`) and its `twist`. The in-view handles are drawn at `point`.
- `polyline`: the route's centre line as points, close enough to draw; `frames` (only when asked for) the samples behind it: the unit `tangent` and the section's `y` direction (`normal`) at each.
- `runs`: the stretches that lie on a face, for agents.
- `bend_radius`, `bend_radius_edge`: the radii the route was held to (the item's own or its type's); `slack`: with a `fixed_length`, that length less the routed one (negative: too short).
- `smallest_bend`: the route's tightest bend, to show beside the radius it may not go below (`bend_radius`): the `radius` of the circle through three neighbouring samples that is the smallest, where it is (`along`, `point`); `null` for a straight route. Of a section that is not round its bends over the flat side alone (about the section's `x`: the circle's radius over its share along the sample's `normal`), and `smallest_bend_edge` its bends over the edge (about `y`), beside `bend_radius_edge` (`null` for a round section or a route that does not bend that way). Estimates as close as the samples are; whether the route is too tight is the `bend_too_tight` and `edge_bend_too_tight` problems' to say.

### Flex items through the design's changes

A node on another component's geometry follows when its occurrence moves, and its links follow when features or components are moved, copied (Paste New), reparented or saved as a design of their own (nodes on geometry left outside become free nodes where they are). Reorient Design turns the nodes' places. An item before the timeline marker's position that is rolled back keeps its definition; the `flex` query then gives `status` `rolled_back` without a route.

## End ports

The ends of a Pipe and of a Flex item are **end ports**: where another item begins or ends. A port is the feature's cap face (`F5:start`, `F5:end`) in the body that holds it (the pipe's own, or the body it was joined to). The `end_ports` query lists them:

```json
[{"feature": "F5", "name": "Pipe1", "kind": "pipe", "end": "end",
  "ref": {"body": "F5.b0", "face": "F5:end"},
  "position": [40, 0, 0], "direction": [1, 0, 0], "x_axis": [0, 1, 0],
  "size": [8, 8]}, …]
```

`ref` is what a node's `port` stores. `position` is the middle of the cap (of its outer boundary, so also of a hollow one), `direction` the cap's outward normal: an item that begins there leaves along it. `x_axis` is the section's orientation: the direction of the cap's width, square to `direction` (for a round cap any such direction, the same on every evaluation), and `size` the cap's extent along `x_axis` and across it. `kind` is `pipe` or `flex`. A cap that a later feature removed (a pipe joined end to end with another body) is not listed.

The points and directions are in the coordinates of the component the port's body is in. With `occurrence` (the path its component was picked at) they are the ports of that component, in the coordinates of `component` (the item's): where the item's node will be. The `ref` is the same either way; the node's `port` takes it with the same `occurrence` and `context`.

## The Flex kernel

- `flex_route` (`FlexRouteSpec` to `FlexRoute`): the obstacles, the nodes in order (each with its point, the face it lies on and the normal there, a port's direction and orientation, its twist), the section's reaches and the bend radii in; the route's curve, its samples (point, tangent, the section's `y` direction, the face under it) and its problems out. It never fails for a route that is not clean: it gives the best one with its problems.
- `flex_solid` (`FlexSolidSpec`): the solid of a section that is not round along the route, turned as the samples say. A round section is built by `pipe` (a circular section, rounded corners), hollow by its `thickness`.
- `end_port`: the position, direction, orientation and size of a cap face of a Pipe's or a Flex item's body.
