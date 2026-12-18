# `section_plane`

Gives what `section` gives for a section plane that may be tilted about an axis, and also that axis.

A query of [Section Analysis › section_plane](../topics/section-analysis.md#section_plane). Asked as `{"query": "section_plane", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `plane` |  |  |  |  |  |
| `occurrence` |  |  |  |  |  |
| `offset` |  |  |  |  |  |
| `flip` |  |  |  |  |  |
| `angle` |  |  |  |  |  |
| `axis` |  |  |  |  |  |
| `axis_occurrence` |  |  |  | no | (as a section analysis; the optional ones with its defaults) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "flip": false,
  "occurrence": "O1/O3",
  "offset": -5,
  "plane": "F5",
  "query": "section_plane"
}
```

## Result

the plane of that definition without adding an analysis: design-space `origin`, `normal`, and the resolved `occurrence`; with an axis also `axis` (`{"origin", "direction"}` in design coordinates) and the resolved `axis_occurrence`; for a pick the picked axis as `axis` (without `axis_occurrence`)

## In the reference

```json
{"query": "section_plane", "plane": "F5", "occurrence": "O1/O3", "offset": -5, "flip": false}
```

## Also described in

- [Section Analysis › section_plane](../topics/section-analysis.md#section_plane)
- [Section Analysis › A section through a pick](../topics/section-analysis.md#a-section-through-a-pick)
- [Section Analysis › The section query and the shapes](../topics/section-analysis.md#the-section-query-and-the-shapes)
