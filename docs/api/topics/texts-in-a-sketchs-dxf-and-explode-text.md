# Texts in a sketch's DXF and Explode Text

A sketch text (and a QR code, a text with `code`) is no sketch geometry: the sketch keeps it in `texts` and lays its outlines out at every solve. Its glyph contours bound profiles, but they are no entities that Trim, Offset and the other sketch tools take. The outline pieces are straight lines and quadratic or cubic Bézier curves; each is exactly a sketch `line` or a `spline` of degree 2 or 3 by its control points with the default clamped knots on [0, 1], so both of the following lose nothing. The mapping is one (`piece`).

**The DXF export.** `export_sketch` writes each text's and QR code's outlines with the sketch's curves: every piece a LINE or a SPLINE (degree 2 or 3) on the layer `0`, so a cutting file has the letters and Insert DXF (`sketch.import_dxf`) reads them back as curves. `entities` counts them. A sketch that holds only a text is no longer an empty drawing.

**Explode Text.** `sketch.explode_text` replaces a text by plain sketch curves where it is laid out now:

| Command | Fields | Result |
|---|---|---|
| `sketch.explode_text` | `sketch`, `text` (`t5`; a text or a QR code) | the editing commands' fields (`entities`: the new points and curves; `removed`: the text), `made` (the new curves in order: contour by contour, piece by piece), `rewritten` (`{"uid", "name"}` of each later feature whose names of the text's pieces were rewritten), `warnings` |

- One `line` per straight piece and one `spline` per Bézier piece (its control points as points). The pieces of a contour share their end points, so each contour stays a closed chain and the same profile regions come out (the same areas). The curves are unconstrained and not construction. A text's frame rectangle or path curve stays as it is. A contour whose pieces do not join (the sketch's "not closed" warning) is left out, with a warning.
- A text that follows a text parameter is exploded with its current string; the parameter stays in the design (only the text's link to it goes).
- One undo step `Explode Text in Sketch1` and a work step `explode_text` ([work steps](../topics/the-work-steps-of-a-sketch.md)). The app logs `Exploded text t2 in Sketch1: 46 curves`.
- **Later features keep working.** The names later features use for the text's pieces are rewritten to the new curves' ids, as the 3D sketch conversion rewrites later features' paths: a profile region whose key names the text's contours (`r{t5.g2.c0}`, in a feature's profile of this sketch) takes the key of the region with the same area and centre after the explode; the faces, edges and vertices of the features that sweep the sketch's profiles take the new segments (`F3:side(t5.g2.c0)` becomes `F3:side(c12[c11,c13])`, `F3:end(r{t5.g2.c0})` the new region's cap; names in keys, a fillet's edge, the same way). A side face numbered `#k` among the pieces of one contour (the pieces of a split face are numbered in geometric order) takes the piece whose middle it passes nearest to, on the bodies before the explode. A face without `#k` means every piece: in a list (a fillet's `edges`) it becomes every piece's, and an edge numbered `#k` between such faces is the k-th piece's, in the order the old loop ran. The result's `rewritten` lists the features changed; the rewrite is part of the one undo step.
- A name that cannot be mapped stays as it was and is a warning, as for the other sketch edits that change the name of a region a later feature uses: `Fillet2 uses the edge E{…}, whose name changes: check it`; nothing is refused for it.
- Refused in words for a text that does not exist or has no outlines (a text of spaces).

A stencil font needs no bridges; with another font, lines drawn across an exploded text and trimmed (or a text left whole with bridges drawn over it) split its letters into separate profiles.
