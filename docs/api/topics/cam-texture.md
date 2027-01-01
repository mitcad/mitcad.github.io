# CAM: Texture

`{"type": "texture", "min_depth", "max_depth", "min_length", "max_length", "max_overlap", "variation", "angle", "boundary_offset", "seed", "picked_curves", "follow_surface", "skip_air"}`, mills only ("A Texture is cut on a mill."): many short strokes of a ball end mill or a V-bit that scoop into the surface and out again (docs/cam.md "Texture"). The same operation gives the same moves each time and on every platform.

- Inputs: level faces, regions, closed edges and curves, sketch texts and whole sketches, filled with rows; none: the stock's outline. With `picked_curves` the curves themselves, open or closed, each one stroke; at least one is needed to generate.
- Left out: `min_depth` 0.5 mm, `max_depth` 1.5 mm, `min_length` 10 mm, `max_length` 30 mm, `max_overlap` 50 and `variation` 50 (percent), `angle` 0 (degrees from the work's X), `boundary_offset` 0 mm, `seed` 1, the three switches false. `stepover` is 40 % of the tool's diameter.
- `max_overlap` is from 0 to less than 100, `variation` from 0 to 100, `boundary_offset` 0 or more, `seed` a whole number from 0 to 4294967295. A least value must not be more than its most, and `max_depth` at most half of `min_length`.
- `max_overlap`, `variation`, `angle`, `boundary_offset` and `stepover` are the rows' and not used with `picked_curves`.
- `follow_surface`: the depths go down from the bodies' surfaces, not from `depths.top`, and faces of any shape can be inputs. It needs a body.
- `skip_air`: strokes that would cut nothing of what the setup's earlier operations left are left out; the others stay as they are.
- No `depths.bottom` or `stock_to_leave` ("A Texture has no Bottom or Stock to Leave: its Cut Depths set how deep it goes."), and no ramp or helix as `entry`. `depths.step_down` is the deepest single pass, the calculator's when left out: a deeper `max_depth` is refused.
- The tool: a ball end mill, an engraving cutter or a chamfer mill.
- `cam_operation_auto` gives each value as `texture_min_depth`, `texture_max_depth`, `texture_min_length`, `texture_max_length`, `texture_max_overlap`, `texture_variation`, `texture_angle` and `texture_boundary_offset`.
- A MitCad from before Texture does not know this kind.

```json
[
  {"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "texture", "seed": 7}, "tool": 2}},
  {"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "texture", "picked_curves": true, "min_depth": 1, "max_depth": 1}, "tool": 2, "inputs": [{"kind": "curves", "sketch": "F3", "curves": ["c1"]}]}}
]
```
