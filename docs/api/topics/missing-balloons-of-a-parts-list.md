# Missing balloons of a parts list

A parts list's rows follow the design, its balloons do not: a row added after the list was placed with `"balloons": true` (or after its balloons were placed by hand) has none (Tables on drawing views). `edit_drawing_annotation` on a parts list with `"add_missing_balloons": true` fills the gaps once, on the list's own view; the model never does it on its own when the design changes.

- Its rows are its numbered items, grouped rows once by their number. A part to buy has no body to point at and a Reference has no number: neither is missing.
- A balloon on the list's view covers the row whose number it shows, as the sheet resolves it (the first parts list of the view that lists what it picks), a hidden balloon too; a broken one covers nothing. Balloons on other views and sheets are not counted.
- Each row without one gets one balloon on the first straight edge of its bodies the view sees, a visible one first, as `"balloons": true` chooses it; its circle in the same column right of the view, the highest arrow first, at the first place where it keeps 1 mm clear of every other balloon's circle on the view (hidden ones and the new ones included). On a list without balloons that is where `"balloons": true` would have put them.
- Existing annotations keep their picks, places and visibility; the list's settings do not change.
- The balloons added are one undo step (`Add missing balloon 9 to Drawing1`, `Add 3 missing balloons to Drawing1`); when every row is covered nothing changes and no undo step is made.

The result is `{"drawing", "annotation", "balloons", "unfilled"}`: `balloons` the new balloons' ids, `unfilled` the rows left without one, each `{"item", "reason"}` with its item number and why: `no_edge` (its bodies show no straight edge in the view), `other_list` (a balloon on its bodies would show the number of a parts list before it on the same view) or `no_room` (no place clear of the other circles).

`add_missing_balloons` is given alone (with anything else to change: "add_missing_balloons is given alone: nothing else changes with it"), on a parts list ("only a parts list adds its missing balloons") on a shown view ("the parts list's view is hidden: show it again to add balloons on it"). `false` is an ordinary edit.

```json
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 6, "add_missing_balloons": true}
```

The app's Bill of Materials has **Add Missing Balloons** in its context menu on the sheet (app/COMMANDS.md).
