# `annotations`

Lists the annotations kept in the design with their definitions and their values measured at the timeline marker, as `measurements` does.

A query of [Annotations › `annotations`](../topics/annotations.md#annotations-1). Asked as `{"query": "annotations", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `measure_hidden` |  |  |  |  | (false: hidden ones are listed unmeasured) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "measure_hidden": true,
  "query": "annotations"
}
```

```json
{
  "query": "annotations"
}
```

## Result

the annotations in the order added, each in its file form with what it measures and how it is drawn (below)

## In the reference

The `annotations` query lists them as the [`measurements` query](../topics/measurement-objects.md) does (the file form; `values`, `value`, `points` … of a dimension, or `error`; a hidden one unmeasured unless `measure_hidden`), and, where the annotation is not broken:

- `label`: a dimension's value in words — `main` (the own text before, the prefix, the value in the document's length unit — written after the value unless millimetres — or degrees, a symmetric tolerance `±0.1` or a fit code), `upper` and `lower` stacked after it (deviations `+0.2` `-0.1`, a zero as `0`; limits; a fit's deviations with `brackets`; a tolerance with the decimals it needs, up to four, both of a stack with the same, not the value's), `after`, `tolerance` (the tolerance alone in words), `warning`, and `text`, all on one line (`Ø20 H7 (+0.021/0) THRU`, `10.1/9.9`); a note's `lines` and `text` (`Deburr / all edges`, also when broken); a datum's and a frame's as [Datums and feature control frames](../topics/annotations.md#datums-and-feature-control-frames) give them; a hole callout's as [Hole callouts and the reference look](../topics/hole-callouts-and-the-reference-look.md) give them;
- `disagrees: true` (only when so): its own text in place of the value is a number that the geometry does not measure, as a dimension of a STEP file can bring ([Annotations in STEP AP242 files](../topics/annotations-in-step-ap242-files.md)); `label`'s `warning` says both, `the text gives 20.25, the geometry measures 20`;
- `deviations`: `{"upper", "lower"}` of its tolerance (mm or degrees);
- `drawing`, in the design's coordinates: `plane` (`origin`; `x` and `y`, the unit axes `text_offset` is along — a length's dimension line and across it, the tangent at an angle's arc's middle and its radius there, a circle's `across` of its axis and square to it, a note's text and up — and `normal`; a right-handed frame), `line_offset` and `text_offset` (the ones in use: dragging adds to them), `extension_lines` (from a measured point to the dimension line: the application leaves a gap at the point and runs past the line), `dimension_lines` (a length's line, run on under text moved past an end; a radius from the centre or a diameter across, run on to text outside the circle; a note's leader from its text to its point, then its landing), `arcs` (`center`, `radius`, `from`, `to` unit rays, `normal`), `arrows` (`tip` and the unit `direction` it points along: outwards at a length's ends and on a rim, along an angle's arc, at a note's point), `center` (a circle's, for its centre mark), `text` (`at`: its middle on the line, or a note's start; `direction` and `up`, unit vectors in the plane), `text_height` (mm, the design's), and a leader's `align`, `terminator` and `under_lines` ([Hole callouts and the reference look](../topics/hole-callouts-and-the-reference-look.md)). A length's extension line starts at its measured point, or at its bodies' outline on the line's side where its pick is a plane; a length with such a pick also has `line_reach`, how it goes on when its line is dragged ([A length's line dragged](../topics/a-lengths-line-dragged.md)). The application keeps the text readable within its plane (ISO 129-1), sets it `text_height` high in the plane (at least 9 pixels on screen) and sizes arrowheads by it;
- `features`: the features its picks name, as `["F2", "F4"]` (always there; empty for one on the origin's planes and axes alone): those of its picks, of its plane's pick and, for a frame under a dimension, of that dimension's picks (the same set that decides `rolled_back`). Rolled back ones keep it;
- Every body must be shown, each at its pick's `occurrence` (at any placement when the pick names none): a dimension across two bodies needs both, a note on one placement of a component follows that placement. A frame under a dimension follows that dimension's picks (its own pick is only an anchor). A pick without a body (an origin plane, a construction feature's datum) needs nothing. The annotation's own `visible` is independent of it.

```json
{"query": "annotations"}
→ [{"name": "Note1", "kind": "note", "visible": true, "features": ["F2"], …},
   {"name": "Note2", "kind": "note", "visible": true, "features": ["F4"],
    "geometry_hidden": true, …}]
```

The application draws in the model view only the entries without `geometry_hidden` and, while a feature's edit is open, those whose `features` hold the edited feature (as they were listed when the edit began, since the edit rolls them back) and those with no feature (app/COMMANDS.md, "Annotations scoped to the shown bodies and the edited feature"). Drawings bring the model's annotations in by their own light bulbs (a view's `model_annotations`, [The model's items in drawing views](../topics/the-models-items-in-drawing-views.md)).

## Also described in

- [Queries](../topics/queries.md)
- [Notices](../topics/notices.md)
- [Measurement objects](../topics/measurement-objects.md)
- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Drawings in the design › A sheet's setup](../topics/drawings-in-the-design.md#a-sheets-setup)
- [Drawings in the design › What the `drawing` query gives of a drawing](../topics/drawings-in-the-design.md#what-the-drawing-query-gives-of-a-drawing)
- [Drawings in the design › What the `drawing` query gives of a view](../topics/drawings-in-the-design.md#what-the-drawing-query-gives-of-a-view)
- [Copying and pasting drawing items](../topics/copying-and-pasting-drawing-items.md)
- [Views › Hidden views](../topics/views.md#hidden-views)
- [The model's items in drawing views](../topics/the-models-items-in-drawing-views.md)
- [Lines, arcs, texts, centre patterns and edge extensions › Lines, arcs and texts outside the model](../topics/lines-arcs-texts-centre-patterns-and-edge-extensions.md#lines-arcs-and-texts-outside-the-model)
- [Annotations](../topics/annotations.md)
- [Annotations › `add_annotation`](../topics/annotations.md#add_annotation)
- [Annotations › `annotations`](../topics/annotations.md#annotations-1)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Annotations on drawing views › Dimensions › Linear and ordinate dimensions](../topics/annotations-on-drawing-views.md#linear-and-ordinate-dimensions)
- [Annotations on drawing views › Dimensions › A dimension's value](../topics/annotations-on-drawing-views.md#a-dimensions-value)
- [Annotations on drawing views › Lines, arcs, texts, rectangles and hatches](../topics/annotations-on-drawing-views.md#lines-arcs-texts-rectangles-and-hatches)
- [Annotations on drawing views › Colours, letters and hidden annotations](../topics/annotations-on-drawing-views.md#colours-letters-and-hidden-annotations)
- [Weld symbols on drawing views › `propose_drawing_welds`](../topics/weld-symbols-on-drawing-views.md#propose_drawing_welds)
