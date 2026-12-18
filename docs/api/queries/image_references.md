# `image_references`

Lists the image references with their planes, placements, sizes and files.

A query of [Image references](../topics/image-references.md). Asked as `{"query": "image_references", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "image_references"
}
```

## Result

per image, in the order they were inserted: `name`, `visible`, `plane`, `occurrence` (when it has one), `center`, `angle`, `flip`, `scale`, `opacity`, `through`, `file_name`, `format`, `pixels` (`[width, height]`), `size` (mm), `sha256` (of the file's bytes: the same image, the same digest), and `corners` (top left, top right, bottom right, bottom left, design coordinates) at the marker or `error`
