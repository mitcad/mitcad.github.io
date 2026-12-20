# `accessibility_analysis`

Analyzes which faces of bodies a tool reaches from a direction or a plane, with the rest of the design in the way and an optional tool radius, and gives each face as accessible, partly accessible or not accessible with the areas.

A query of [Accessibility analysis](../topics/accessibility-analysis.md). Asked as `{"query": "accessibility_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (all at the marker when empty or left out) |
| `method` |  |  |  |  |  |
| `direction` |  |  |  |  |  |
| `plane` |  |  |  |  |  |
| `occurrence` |  |  |  |  |  |
| `flip` |  |  |  |  |  |
| `tool_radius` |  |  |  |  | (0) |
| `obstacles` |  |  |  |  | (every shown body when left out or null) as above |
| `deviation` | value | mm |  |  | (mm; the 3MF export's 0.03 when left out) |
| `triangles` |  |  |  |  | (true; false: the numbers and faces only) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "direction": "z",
  "method": "direction",
  "query": "accessibility_analysis",
  "triangles": false
}
```

## Result

`direction` (unit, design coordinates) or `plane` {`origin`, `normal`}, `method`, `tool_radius`, `obstacles` (how many placed bodies are in the way), `bodies`: [{`body`, `name`, `area`, `accessible_area`, `partial_area`, `inaccessible_area` (mm²), `accessible_share`, `partial_share`, `inaccessible_share` (0 to 1), `reached_area`, `reached_share`, `faces`: [{`face` (its topological name; null for a mesh body), `index` (in the kernel's order), `class`, `area`, `reached_share`, `min`, `max` (the box around it, design coordinates)}], `triangles`: {`accessible`, `partial`, `inaccessible`: [[x, y, z, x, y, z, x, y, z], …] (each face's triangles in its face's class)}}], and `area`, the three classes' areas and shares, `reached_area` and `reached_share` of all of them

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
