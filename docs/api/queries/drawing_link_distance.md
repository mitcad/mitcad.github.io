# `drawing_link_distance`

Gives the distance of an offset between a sheet's views, or of one to be made, written in the units and format of the space it is measured in, and reads a distance typed there, such as feet and inches.

A query of [Leaders and offsets between a sheet's views › `drawing_link_distance` query](../topics/leaders-and-offsets-between-a-sheets-views.md#drawing_link_distance-query). Asked as `{"query": "drawing_link_distance", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "link": 1,
  "query": "drawing_link_distance",
  "text": "12'6\""
}
```

## Refusals and errors

- Refused for a leader, which has no distance, and where a point is not found.

## In the reference

```json
{"query": "drawing_link_distance", "drawing": "D1", "link": 1, "text": "12'6\""}
{"query": "drawing_link_distance", "drawing": "D1", "sheet": 0,
 "first": {"view": 2, "entity": "2A", "point": [0, 0]},
 "second": {"view": 1, "at": [120, 140]}, "axis": "x"}
```

An offset's distance as the space it is measured in writes it, and one typed as it is read there: of an offset of the drawing (`link`: the distance it holds), or of one to be made (`first`, `second` and `axis` as `add_drawing_link` takes them: the distance there is now). Changes nothing. Answer:

- `distance`: in the offset's own measure, as the commands take it (the drafting's unit from a plan, the model's millimetres from a design view, paper millimetres from the sheet);
- `shown`: written so that it can be typed again: from a plan in the drawing's drafting unit and length format (`12'-6"`), from a design view in the design's length unit and Length Display, from the sheet as decimals of the drawing's Paper Units, else the sheet's Units, else the design's;
- `unit`: the unit a plain number is typed in there (`inches`, `millimeters`, …);
- `typed`, with `text`: the distance typed, in the same measure as `distance`; `null` for a text that is no length. Read as the drafting commands read a length: a number or a fraction in that unit, or feet and inches in any (`12'6"`, `1'-6 1/2"`, `6"`), signed.

Refused for a leader, which has no distance, and where a point is not found.

## Also described in

- [Leaders and offsets between a sheet's views](../topics/leaders-and-offsets-between-a-sheets-views.md)
