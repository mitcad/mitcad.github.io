# `draft_analysis`

Analyzes the draft angles of the faces of bodies for a pull direction and gives the areas with too little draft.

A query of [Draft analysis](../topics/draft-analysis.md). Asked as `{"query": "draft_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (all at the marker when empty or left out) |
| `pull` |  |  |  |  |  |
| `occurrence` |  |  |  |  |  |
| `flip` |  |  |  |  |  |
| `angle` |  |  |  |  | (1) as above |
| `deviation` | value | mm |  |  | (mm; the 3MF export's 0.03 when left out) |
| `triangles` |  |  |  |  | (true; false: the areas only) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`pull` (unit, design coordinates), `angle`, `bodies`: [{`body`, `name`, `area`, `positive_area`, `under_area`, `negative_area` (mm²), `positive_share`, `under_share`, `negative_share` (0 to 1), `triangles`: {`positive`, `under`, `negative`: [[x, y, z, x, y, z, x, y, z], …]}}], and `area`, the three areas and the three shares of all of them

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
