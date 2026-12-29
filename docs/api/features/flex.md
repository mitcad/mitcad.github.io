# `flex`

The feature makes one new body in its component, and nothing else: it joins and cuts no body.

A feature definition of type `flex` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Flex items › The Flex feature: flex](../topics/flex-items.md#the-flex-feature-flex).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `item` |  |  |  |  | the item itself, a copy of a Flex type or one written here; the design keeps it whole, so it opens the same without the library: |
| `profile` |  |  |  |  | `{"sketch": "F4", "region": "r{…}"}`, a closed region of a sketch before the feature as the section instead of the item's `section`, followed when the sketch changes. |
| `bend_radius`, `bend_radius_edge` |  |  |  |  | this item's own bend radii in place of its type's ([values](../topics/values.md): a number, a parameter's name or an expression; slots `bend_radius`, `bend_radius_edge`). |
| `fixed_length` | value | mm |  |  | a value (slot `fixed_length`): the item is that long. |
| `length` |  |  |  |  | the item's own reference parameter (slot `length`), which every evaluation sets to the route's length: a driven parameter (`kind` `reference`, comment `Flex1 length (driven)`) that expressions and… |
| `nodes` |  |  |  |  | two or more, in order from the item's start to its end. |
| `links`, `datum_links` |  |  |  | no | the occurrence links of bodies and of construction features, sketches or derived parts (by their mount frames, `{"mount": "F7:mount(end_b)"}`) of other components that nodes are attached to, as a… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "item": {
      "bend_radius": 30,
      "name": "Hose 10",
      "section": {
        "diameter": 10,
        "type": "round"
      },
      "wall": 1.5
    },
    "nodes": [
      {
        "at": [
          0,
          0,
          40
        ],
        "id": "n1",
        "port": {
          "body": "F2.b0",
          "face": "F2:end"
        }
      },
      {
        "at": [
          30,
          10,
          20
        ],
        "id": "n2",
        "on": {
          "body": "F3.b0",
          "face": "F3:top"
        }
      },
      {
        "at": [
          60,
          10,
          5
        ],
        "id": "n3",
        "on": {
          "body": "F3.b0",
          "face": "F3:side1"
        },
        "twist": 0
      },
      {
        "at": [
          90,
          40,
          0
        ],
        "id": "n4"
      }
    ],
    "type": "flex"
  }
}
```

## In the reference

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

#### Hanging slack

With a `fixed_length` longer than the route and a direction of gravity in the design, the slack hangs: it is shared among the stretches between two neighbouring nodes that run mostly through the air, by their lengths, and each such stretch passes through points of a curve that hangs from its two nodes toward gravity (in the plane of the stretch's chord and gravity, its sag along the part of gravity square to the chord): a parabola while its bottom bends no tighter than the bend radius, else straight sides into an arc of the bend radius. A point of the curve whose way down meets a body rests on it, the section's reach above it. The route is then made through those points (by the same router: around bodies, within the bend radius), and again, up to three times, asking for what it lacked of the fixed length, until it is within 0.1 % of it (at least 0.01 mm) or stops growing (the slack lies on what is below; `slack` then says how much is left). Stretches on faces do not hang. The direction is the design's in the feature's component's coordinates; the item is evaluated again when it changes.
