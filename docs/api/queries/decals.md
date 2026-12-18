# `decals`

Lists the decals with their faces, placements, sizes and files.

A query of [Decals](../topics/decals.md). Asked as `{"query": "decals", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "decals"
}
```

## Result

per decal, in the order they were inserted: `name`, `visible`, `face`, `occurrence` (when it has one), `center`, `angle`, `width`, `height`, `lock_aspect`, `flip`, `opacity`, `file_name`, `format`, `pixels` (`[width, height]`), `sha256` (of the file's bytes), and at the marker `surface` (`plane`, `cylinder` or `cone`), `corners` (top left, top right, bottom right, bottom left, design coordinates) and `mesh`, or `error`

## Also described in

- [Tapers, Emboss offsets and decals on general cones and cylinders](../topics/tapers-emboss-offsets-and-decals-on-general-cones-and-cylinders.md)
