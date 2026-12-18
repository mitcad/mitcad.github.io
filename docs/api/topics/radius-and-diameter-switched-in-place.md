# Radius and diameter switched in place

GitHub mitcad/. `sketch.set_diameter` makes a placed `radius` dimension a `diameter` (`"diameter": true`, the default) or a `diameter` a `radius` (`false`):

```json
{"cmd": "sketch.set_diameter", "sketch": "F1", "dimension": "k3", "diameter": false}
```

The dimension keeps its id, its curve (a circle or an arc), its `text` position and whether it drives; the sketch keeps its size. One undo step, `Make Diameter in Sketch1` or `Make Radius in Sketch1`; switching to what it is already changes nothing; any other kind of dimension is refused ("the dimension is not a radius or a diameter").

- A driving dimension's value is scaled: a plain number by 2 or 0.5 (`10 mm` becomes `20 mm`), an expression wrapped as `2 * (…)` or `0.5 * (…)` (`base + 2 mm` becomes `2 * (base + 2 mm)`), a bare parameter name as `2 * name`. The definition's `"switched": true` says the switch put the factor there: switching back takes off only that factor (`2 * (base + 2 mm)` back to `base + 2 mm`), never one of the user's own (`2 * (w)` typed for a radius becomes `2 * (2 * (w))` and back `2 * (w)`), and never two stacked. A new value set for the dimension (`sketch.set_dimension`) or Make Driven clears it.
- What uses the dimension's parameter keeps the value it had, at its own scale. When anything else uses the parameter (another parameter's expression, another dimension or feature, a binding, the form, CAM, the configurations), the dimension takes a new parameter of its own with the new value (result `parameters`), and the old one becomes `0.5 * d2` (or `2 * d2`) of it, so that it follows the dimension: with `d1 = base + 2 mm` (10 mm) and `dep = d1 + 5 mm`, the diameter is `d2 = 2 * (base + 2 mm)` (20 mm), `d1 = 0.5 * d2` and `dep` stays 15 mm, and after `base` changes to 10 mm the diameter is 24 mm and `dep` 17 mm. Switching back finds that parameter (the sketch's, not in a slot, its expression exactly `0.5 * d2`), gives it the expression again (`d1 = base + 2 mm`) and makes it the dimension's; the new one goes when nothing uses it. Otherwise the dimension keeps its parameter and name, and a comment such as `Sketch1 radius` follows the kind.
- A parameter that is not the sketch's (a user parameter the dimension uses by name) is never changed, so its other users keep its value: the dimension takes an expression of it of its own (`2 * r`), and switching back uses `r` itself again.
- A driven dimension stays driven and measures the other size; its reference parameter takes the new measure. When something uses the reference, the dimension gets a new reference and the old one becomes `0.5 * d3` of it (a model parameter of the sketch), so that its users keep their scale as the curve changes; switching back makes it the reference again.

In the application: Make Diameter / Make Radius in a placed dimension's context menu, the value editor's R/Ø switch and Preferences › Sketch › Circle and arc dimensions ("Circle and arc dimensions: radius or diameter").
