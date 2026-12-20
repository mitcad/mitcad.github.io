# Cosmetic threads on a sheet shown flat

While a sheet-metal body is shown flat (its Flat Pattern item `shown` and `valid`: the view shows the developed solid in the folded body's place), the `threads` query also gives each of its threads where the Flat Pattern puts it: `flat` with its `start` and `end` on the developed solid, in the body's coordinates as `start` and `end` are. The thread's axis is carried with the planar panel whose material it crosses, as that panel is laid out flat (its chart coordinates and depth on the folded panel give the same point of the developed panel), so a tapped hole square to a flange lies at the hole in the flat sheet. `flat` is null where the Flat Pattern has no place for the thread: the material around it (5 % past a tapped hole's wall, inside a shaft's) is not all on one planar panel (a thread on a bend, or across a panel's edge), it runs along the sheet, or the pattern is laid flat by triangulation, whose points have no exact place. A body not shown flat (no Flat Pattern, one not shown or not valid) has no `flat`, and its threads are as before.

```json
{"query": "threads", "cosmetic": true}
```

```json
[{"feature": "F5", "body": "F3.b0", "face": "F5:hole0.wall", "start": [5, 10, 10],
  "end": [3, 10, 10], "flat": {"start": [12.654866776461628, 10, -2],
  "end": [12.654866776461628, 10, 0]}}]
```

(the other fields of a thread left out). The view draws a thread's rings on a body shown flat from `flat` (none where it is null), at every placement of the body, and from `start` and `end` on a folded body; its log line `Cosmetic thread rings …` ends `, on the Flat Pattern` for rings drawn there. Modelled threads, punched forms on the Flat Pattern, drawings' Flat Pattern views and the Flat Pattern's geometry and DXF are unchanged. A body developed by Unfold in the timeline is measured on the body at the marker, as before: its threads are where their faces are found there.
