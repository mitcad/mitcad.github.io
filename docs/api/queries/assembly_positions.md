# `assembly_positions`

Lists the assembly's saved Positions in their order: each one's id, name, the joint values and parameter values it keeps, and the sketches whose projections see their sources in it. Nothing changes.

A query of [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly). Asked as `{"query": "assembly_positions", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "assembly_positions"
}
```

## Result

`{"positions": […]}`: every Position in its order, each as a command gives it

## In the reference

- **File:** `assembly_positions` (`id`, `name`, `joints`: `{"joint", "motion", "value"}`, `parameters`: `{"name", "value"}` or `{"name", "text"}`), left out without Positions.

## Also described in

- [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly)
- [Assembly poses and positions › Positions of an assembly › Positions with flexible occurrences](../topics/assembly-poses-and-positions.md#positions-with-flexible-occurrences)
