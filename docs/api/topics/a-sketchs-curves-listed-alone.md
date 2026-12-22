# A sketch's curves, listed alone

The `sketch_curves` query lists a sketch's curves and nothing else: what the Browser shows under a sketch's row while a command's input takes sketch curves. The `sketch` query answers far more (the sketch solved, its regions and dimensions); a sketch with projections is solved again for it, which takes long for a dense sketch.

```json
{"query": "sketch_curves", "uid": "F3"}
```

| Query | Fields | Result |
|---|---|---|
| `sketch_curves` | `uid` (a 2D sketch) | `uid`, `curves`: each `{"id": "c5", "type": "line"}`, with `"construction": true` for a construction curve and `"centerline": true` for a centre line; the curves the sketch's last evaluation solved, in the order of its definition, without its points and the lines that stand for its axes; none for a sketch that is not evaluated. A 3D sketch is refused (the `sketch3d` query lists its curves) |

- The curves are those of the `sketch` query's `entities` that have `geometry` there, with the same `id` and `type`; linked projections where their sources are now.
- Read from the evaluation: nothing is solved again.
