# `contour_roll_join`

Gives the sheet-metal body a Contour Roll would join when its profile is the given sketch curves: one line along a free straight edge of a flat face of that sheet, from one end of the edge to the other. Nothing changes.

A query of [Queries › contour_roll_join](../topics/queries.md#contour_roll_join). Asked as `{"query": "contour_roll_join", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "curves": [
    "c6"
  ],
  "query": "contour_roll_join",
  "sketch": "F5"
}
```

## In the reference

```json
{"query": "contour_roll_join", "sketch": "F5", "curves": ["c6"]}
```

Which sheet body a [sheet_contour_roll](../topics/feature-definitions.md#sheet_contour_roll) with this profile (`sketch`, `curves`) would join: `{"body": "F3.b0"}`, or `{"body": null}` when the profile is not one line or lies along no free straight edge of a flat face of a valid sheet, on the edge's end face from one end of the edge to the other (a sheet of a contour roll or a lofted flange is not offered). The Contour Roll panel asks it when the profile is picked and gives the roll that `body`.
