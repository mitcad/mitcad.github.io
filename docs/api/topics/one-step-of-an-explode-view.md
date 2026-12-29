# One step of an explode view

A base view with an explode view shows every step done. `explode_step` of `add_drawing_view` and `edit_drawing_view` shows one of its steps alone, as the design is put together:

```json
{"cmd": "add_drawing_view", "drawing": "D1", "type": "base", "direction": "iso",
 "explode": "Explode1", "explode_step": 1}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 1, "explode_step": 0}
```

- **The number.** Things are put in place in the opposite order to the explode view: 1 is its last step, and an explode view of `n` steps has the numbers 1 to `n`. Left out, every step is done, as before; in `edit_drawing_view` 0 shows every step again. A number the view has no step for, and one without an explode view, are refused in words. Another `explode` shows every step done unless `explode_step` is given with it.
- **What it shows.** What is in place before the step at its place, and what the step moves where the step leaves it. A component moved in several steps appears at the first number that moves it and is in its place after the last; until then it stays where its remaining steps have it. What comes later is left out. A turn is shown as the explode view shows it.
- **How it looks.** Unless `style` is given the view is shaded with its edges, also when `edit_drawing_view` turns a step on. What the step adds is in its display color with wide edges, what is in place in light shades with thin edges, so that they are told apart in black and white too. A line whose width was chosen in the view keeps it. The step's trail lines end in an arrowhead at the place the part goes to.
- **What follows it.** Its projected, section and detail views show the same step; giving one of them `explode_step` is refused.
- **The step is kept, not its number.** The view keeps the step's identity (`explode_step_id` in the `drawing` query, `id` in `explode_views`): a step added, moved or removed elsewhere changes the view's number, not what it shows. Once its step is removed, the view shows the design assembled and says so in its `warnings`.

In the `drawing` query a view has `explode_step`, the number now, null for every step.
