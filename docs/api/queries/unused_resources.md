# `unused_resources`

Lists what the design keeps that nothing in it uses (texture sets of library appearances, appearances, materials, print profiles, sketch blocks, property types, CAM machines, posts and holders, tables and user parameters) by kind, with the bytes each adds to the design file. Nothing changes.

A query of [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md). Asked as `{"query": "unused_resources", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "unused_resources"
}
```

## Result

`{"kinds": [{"kind", "items": [{"id", "name", "bytes", "freed_by"}], "bytes"}], "bytes"}`, the kinds in the order below, a kind without unused items left out

## In the reference

```json
{"query": "unused_resources"}
```

## Also described in

- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
