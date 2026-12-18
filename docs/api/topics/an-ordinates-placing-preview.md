# An ordinate's placing preview

`drawing_snap`'s answer to an ordinate's placing click (`add_drawing_annotation` with `"type": "ordinate"` and `at`) gives, beside its `type`, `along`, `label` and `value`, the ordinate it makes as a linear dimension's answer does: `ends`, its origin and the point it dimensions (sheet mm), and `direction`, the axis it measures along (a unit vector on the sheet: the view's x for `horizontal`, its y for `vertical`, as turned with its view). The axis is always its `along` (Horizontal when left out), never where the click lies: the click only places its value, at the level its `line_offset` gives. So the application previews the ordinate as it will be drawn: its line from the point across the axis to the click's level.

Several ordinates from one origin are separate `add_drawing_annotation` commands with the same first pick: each its own undo step, its own `along` and its own signed value, kept as placed when later ones are added along another axis.
