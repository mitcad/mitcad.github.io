# `symmetry_check`

Checks whether solid bodies are symmetric about a plane given by one plane, two parallel planar faces or two points: each face is symmetric, asymmetric or unique within a tolerance, with the class areas and shares per body and in total. Nothing changes.

A query of [Symmetry Check](../topics/symmetry-check.md). Asked as `{"query": "symmetry_check", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (every solid body at the marker but a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) when empty or left out) |
| `mode` |  |  |  |  |  |
| `references` |  |  |  |  |  |
| `occurrences` |  |  |  |  | `tolerance` as above |
| `deviation` | value | mm |  |  | (mm; the 3MF export's 0.03 when left out) |
| `triangles` |  |  |  |  | (true; false: the faces and areas only) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "mode": "faces",
  "query": "symmetry_check",
  "references": [
    {
      "body": "F2.b0",
      "face": "F2:end_a"
    },
    {
      "body": "F2.b0",
      "face": "F2:end_b"
    }
  ],
  "tolerance": 0.01,
  "triangles": false
}
```

## Result

`plane` {`origin`, `normal`}, `tolerance`, `bodies`: [{`body`, `name`, `faces`: [{`face` (its name, or null), `class`, `area`}], `area`, `symmetric_area`, `asymmetric_area`, `unique_area` (mm²), `symmetric_share`, `asymmetric_share`, `unique_share` (0 to 1), `symmetric` (every face `symmetric`), `triangles`: {`symmetric`, `asymmetric`, `unique`: [[x, y, z, x, y, z, x, y, z], …]}}], and `area`, the three areas and shares of all the bodies together (weighted by their areas) and `symmetric` (every body's)

## In the reference

In the application: Inspect › Symmetry Check (app/COMMANDS.md "Symmetry Check").

## Also described in

- [Symmetry Check](../topics/symmetry-check.md)
- [The symmetry test of mirrored components](../topics/the-symmetry-test-of-mirrored-components.md)
