# A length's line dragged

`drawing.line_reach` of a length with a planar pick says how its lines go on when `line_offset` changes, so that a drag shows what the edit then makes. It is in mm along the plane's `y` from the zero in use, the place `line_offset` is measured from:

| Field | Meaning |
|---|---|
| `sides` | `[against, along]`: the zero of a line on the side against `y` (a negative `line_offset`) and of one along it; the one in use is 0. Between two planes these are their edges on each side. |
| `outlines` | per pick `[low, high]`, how far its face's outline reaches against `y` and along it; `null` where the extension line leaves the zero (an edge, a vertex). |

A length without a planar pick has no `line_reach`: both zeros are at its ends. The line dragged across alone is one `edit_annotation` with the `line_offset` from the zero of the side it is released on; released between the two zeros it goes to the nearer one. Moving a length's text with its line is one `edit_annotation` with `line_offset` and `text_offset`; each can still be set alone:

```json
{"cmd": "edit_annotation", "name": "Offset1", "line_offset": 18, "text_offset": [4, 0]}
```

Code: `LineReach`, `movedLength`, `movedLengthLine`.
