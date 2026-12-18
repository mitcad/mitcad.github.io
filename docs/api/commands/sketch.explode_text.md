# `sketch.explode_text`

Explode Text: a text or QR code becomes plain, unconstrained sketch curves where it is laid out now, one line per straight piece of its outlines and one spline (degree 2 or 3, by its control points) per Bezier piece, the pieces of a contour sharing their end points; its frame or path curve stays. Later features' names of its pieces (regions, side faces, edges) are rewritten to the new curves; a name that cannot be mapped is a warning.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.explode_text", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `text` | string |  |  | yes | The text (t<n>, the sketch query's texts) |

## Example

```json
{
  "cmd": "sketch.explode_text",
  "sketch": "F1",
  "text": "t2"
}
```

## Result

the editing commands' fields, made (the new curves in order), rewritten ({uid, name} of each feature), warnings.

Notes: the text becomes plain, unconstrained lines and splines (degree 2 or 3) where it is laid out, the pieces of each contour sharing their end points; later features' names of its pieces rewritten to them; result `made` (the new curves), `rewritten`, `warnings`; undo step `Explode Text in Sketch1`; see Explode Text

the editing commands' fields (`entities`: the new points and curves; `removed`: the text), `made` (the new curves in order: contour by contour, piece by piece), `rewritten` (`{"uid", "name"}` of each later feature whose names of the text's pieces were rewritten), `warnings`

## Refusals and errors

- A name that cannot be mapped stays as it was and is a warning, as for the other sketch edits that change the name of a region a later feature uses: `Fillet2 uses the edge E{…}, whose name changes: check it`; nothing is refused for it.
- Refused in words for a text that does not exist or has no outlines (a text of spaces).

## In the reference

**Explode Text.** `sketch.explode_text` replaces a text by plain sketch curves where it is laid out now:

- One `line` per straight piece and one `spline` per Bézier piece (its control points as points). The pieces of a contour share their end points, so each contour stays a closed chain and the same profile regions come out (the same areas). The curves are unconstrained and not construction. A text's frame rectangle or path curve stays as it is. A contour whose pieces do not join (the sketch's "not closed" warning) is left out, with a warning.
- A text that follows a text parameter is exploded with its current string; the parameter stays in the design (only the text's link to it goes).
- One undo step `Explode Text in Sketch1` and a work step `explode_text` ([work steps](../topics/the-work-steps-of-a-sketch.md)). The app logs `Exploded text t2 in Sketch1: 46 curves`.
- **Later features keep working.** The names later features use for the text's pieces are rewritten to the new curves' ids, as the 3D sketch conversion rewrites later features' paths: a profile region whose key names the text's contours (`r{t5.g2.c0}`, in a feature's profile of this sketch) takes the key of the region with the same area and centre after the explode; the faces, edges and vertices of the features that sweep the sketch's profiles take the new segments (`F3:side(t5.g2.c0)` becomes `F3:side(c12[c11,c13])`, `F3:end(r{t5.g2.c0})` the new region's cap; names in keys, a fillet's edge, the same way). A side face numbered `#k` among the pieces of one contour (the pieces of a split face are numbered in geometric order) takes the piece whose middle it passes nearest to, on the bodies before the explode. A face without `#k` means every piece: in a list (a fillet's `edges`) it becomes every piece's, and an edge numbered `#k` between such faces is the k-th piece's, in the order the old loop ran. The result's `rewritten` lists the features changed; the rewrite is part of the one undo step.
- A name that cannot be mapped stays as it was and is a warning, as for the other sketch edits that change the name of a region a later feature uses: `Fillet2 uses the edge E{…}, whose name changes: check it`; nothing is refused for it.
- Refused in words for a text that does not exist or has no outlines (a text of spaces).

## Also described in

- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [The work steps of a sketch](../topics/the-work-steps-of-a-sketch.md)
- [Texts in a sketch's DXF and Explode Text](../topics/texts-in-a-sketchs-dxf-and-explode-text.md)
