# Picks on the legs of an angled section

An angled section draws each leg of its line turned into the first one's plane, so an edge that runs across a bend is drawn once on each. A pick on such a view has `leg`, the leg it was picked on: 1 for the leg after the first bend, 2 for the next; left out for the first leg, and on every other view.

```json
{"body": "F4.b0", "edge": "E{F4:side(c2)|F4:end(c2)}", "leg": 1}
```

`drawing_pick` gives it, and an annotation keeps it. A pick given without it is the first leg's that shows what it names; where the leg of a kept pick no longer shows it (the section's line was moved), the first leg that does stands in. An offset section draws the model once, unturned: its picks have no `leg`.
