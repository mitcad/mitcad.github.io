# `remove_unused_resources`

Removes items the design keeps that nothing in it uses, as the unused_resources query lists them, in one undo step (Optimize Design) that recomputes nothing. Each item is checked again: one in use (other than by the items removed with it), an unknown kind or id, or no item at all is refused and nothing is removed. A material takes its hand-set purge volumes with it.

A command of [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md). Run as `{"cmd": "remove_unused_resources", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `items` | array of object |  |  | yes | The items to remove |

## Example

```json
{
  "cmd": "remove_unused_resources",
  "items": [
    {
      "id": "oak_copy",
      "kind": "material"
    },
    {
      "id": "wood_walnut",
      "kind": "library_texture"
    }
  ]
}
```

## Result

removed (kind, id) and bytes, what they added to the design file.

`removed` (`{"kind", "id"}` in the kinds' order) and `bytes`, what they added to the file as the query counts it for these items; one undo step `Optimize Design` that recomputes nothing

## Refusals and errors

- Each item is checked again: one in use (other than by the items removed with it), an unknown kind or id, or no item at all is refused and nothing is removed.

## In the reference

```json
{"cmd": "remove_unused_resources", "items": [{"kind": "material", "id": "oak_copy"},
                                              {"kind": "library_texture", "id": "wood_walnut"}]}
```

## Also described in

- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Library textures](../topics/library-textures.md)
- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
