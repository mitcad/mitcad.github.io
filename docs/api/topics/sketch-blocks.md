# Sketch blocks

A sketch block is sketch geometry saved as a named block of the design; instances of it go into any sketch of the design, each a rigid copy placed and turned by the sketch's constraints and dimensions, and an edit of the block remakes every instance.

```json
{"sketch_blocks": [{"id": 1, "name": "Slot",
  "content": {"version": 1, "base": [0, 0], "entities": [], "constraints": [], "dimensions": []}}]}
{"blocks": [{"id": "k9", "block": 1, "base": "p20", "direction": "c22",
  "entities": {"p3": "p3", "c1": "c1"}, "shape": []}]}
```

- **The block** (the design file's `sketch_blocks`): its `name` (unique), and its `content`, a copied fragment (*Copy and paste of sketch geometry*) in the block's own frame: the base point at the origin, the base direction along +x; its points and curves, the constraints and dimensions between them (a dimension keeps its value and, where it uses other parameters, its expression). Its `instances` are instances of other blocks inside it (nested blocks), in the content's ids; a block holding itself, directly or through others, is refused. Projected and intersected geometry and texts cannot go into a block (refused in words); the sketch's origin and axes are not taken.
- **An instance** (a sketch's `blocks`, `k<n>` with the constraints, dimensions, patterns and offsets): the block's points and curves as ordinary sketch entities (`entities` maps the block's ids to the sketch's), a base point (`base`) and a base direction (`direction`, a construction line from the base point). It keeps the block's entities as it was made from them (`shape`), so the sketch solves on its own: each solve holds every point of the block at its distance and direction from the base point (an arc's end by its direction from its centre), circles and ellipses at their sizes, and the direction line at its length. The instance therefore has three degrees of freedom: where its base point is and its turn. The block's own constraints and dimensions are not in the sketch.
- **Placing it:** its points and curves (its base point and direction line among them) are picked for constraints and dimensions with the sketch's own geometry: a coincident of its base point with a corner, a distance, an angle of its direction line. A constraint or dimension between its own points and curves is refused in words (it keeps its block's shape: explode it first, or edit the block); horizontal and vertical constraints and distances, which turn or place it, are not its own. Trim, Extend, Fillet and Chamfer of its curves are refused the same way. Deleting any of its entities deletes the whole instance. `sketch.remove` with its id (`k9`) deletes it too. Its curves bound profiles and regions as any curves do.
- **Edits of a block** remake every instance, in every sketch and in the blocks that hold it, where each is: the entities it keeps (by the block's ids) keep their sketch ids and the constraints on them; new ones get new ids. A constraint or dimension of a sketch on what the edit removed goes, and the instance keeps it as lost (`lost`: its type and where its geometry was): the sketch warns "a constraint lost its geometry when its block was edited" with those places, and still solves.
- **Edit Block** opens the block: in place (`sketch` and `instance`), its geometry free, the block's constraints and dimensions in the sketch (a turned instance has the block's horizontals and verticals parallel and perpendicular to its direction line; its horizontal and vertical alignments and distances are left out, said in a warning), or, without them, in a sketch made for the edit ("Block Slot", on XY, the base point at the origin). Everything drawn while it is open joins the block; `finish_sketch_block` takes the open geometry, with the constraints and dimensions between it, as the block (instances of other blocks among it nest), and every instance follows; `cancel` leaves the block as it was. A sketch made for the edit goes when it ends. One block is open at a time.
- **Explode Block** (`sketch.explode_block`) turns an instance into plain sketch geometry with its block's constraints and dimensions; nested instances stay instances. Its base point and direction line go unless the sketch's constraints use them.
- **Copy and paste:** a copy of a whole instance (`sketch_fragment`) keeps it as an instance (the fragment's `instances`) and brings the blocks it uses (`blocks`, with those they hold). A paste into the same design makes instances of the same block; into another design, a block of the same name and content is that block, another of the name takes the copy renamed `Slot (2)`, and a missing block is added, in the paste's undo step.
- **Steps:** Create Block, Insert Block, Explode Block and Edit Block are steps of the sketch (`create_block`, `insert_block`, `explode_block`, `edit_block`).

| Command | Fields | Notes |
|---|---|---|
| `add_sketch_block` | `sketch`, `items` (points and curves), `name` (default `Block<n>`), `base` [x, y] (default the first item's first point), `angle` (radians, default 0) | Create Block: the selection becomes block `name` and an instance of it in place, keeping its ids and the sketch's constraints that place it (dropped when the sketch would not solve with them); undo step `Create Block Slot`; result as a sketch edit, with `block`, `name`, `sketch`, `instance` |
| `rename_sketch_block` | `block` (a name or a number), `name` | a name another block has is refused |
| `remove_sketch_block` | `block` | refused in words while it has instances in sketches or blocks |
| `sketch.insert_block` | `sketch`, `block`, `at` ([x, y] or a point, default the origin), `angle` (radians) | Insert Block: an instance, its base point at `at`; refused into the block being edited or a block that holds it; result with `instance` |
| `sketch.explode_block` | `sketch`, `instance` (`k9`) | Explode Block |
| `edit_sketch_block` | `block`, `sketch` and `instance` (in place) | Edit Block: opens it; result with the `sketch` it is open in and the `instance` |
| `finish_sketch_block` | `cancel` (default false) | Finish Block: the open block taken (every instance follows; `warnings` count lost constraints) or left as it was |

| Query | Fields | Notes |
|---|---|---|
| `sketch_blocks` |  | `blocks`: `id`, `name`, `instances` (in sketches and blocks), `holds` (the blocks it holds), `entities`, `outline` (its curves as polylines in its frame, for a preview), `bounds` [x0, y0, x1, y1]; `open`: `sketch`, `instance`, `block` while a block is being edited |
