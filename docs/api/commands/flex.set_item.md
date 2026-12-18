# `flex.set_item`

Sets what a Flex item is: the item written whole or a Flex type's copy (a built-in type by its id: the flex_types query lists them), its section from a sketch, its own bend radii and its fixed length; give the fields that change.

A command of [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries). Run as `{"cmd": "flex.set_item", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `flex` | string |  |  | yes | The Flex item (the feature's uid) |
| `bend_radius` | number or string or null | mm |  | no | The item's own bend radius in place of its type's: a number in mm or text read as an expression (a parameter's name); null takes it away |
| `bend_radius_edge` | number or string or null | mm |  | no | The item's own bend radius over its edge (a section that is not round): a number in mm or text read as an expression (a parameter's name); null takes it away |
| `fixed_length` | number or string or null | mm |  | no | The item's fixed length: its slack hangs toward gravity, or the flex query reports it: a number in mm or text read as an expression (a parameter's name); null takes it away |
| `item` | object |  |  | no | The whole item, as in the flex definition: name, section ({"type": "round", "diameter"}, {"type": "rectangular", "width", "height", "corner_radius"} or {"type": "outline", "loops"}), wall, bend_radius, bend_radius_edge, max_twist, appearance, material, mass_per_length, origin; not with type |
| `library` | string |  |  | no | The library of type: built_in when left out; user or project read a library's folder, which MCP refuses |
| `profile` | object or null |  |  | no | A closed region of a sketch before the item as its section, {"sketch": "F<n>", "region": "r{...}"}; null: the item's own section again |
| `project` | string |  |  | no | The project's folder, for a type of the project's library |
| `type` | string |  |  | no | Instead of item: the id of a Flex type copied into the item (hose-10, cable-6, flat-cable-12, ...) |

- MCP refuses its library form: type with library (user or project) reads that library's folder; leave library out for a built-in type, or write the item whole.

## Example

```json
{
  "cmd": "flex.set_item",
  "flex": "F7",
  "type": "hose-10"
}
```

```json
{
  "bend_radius": 40,
  "cmd": "flex.set_item",
  "fixed_length": "300 mm",
  "flex": "F7"
}
```

## Result

flex, node (the node made or changed), nodes (the ids in order), length, warnings. model_reference {"section": "Flex items"} (Flex types).

no `node` in the answer. MCP refuses the `library` form (it reads a library's folder): a built-in type by its id, or the item written whole

## Refusals and errors

- MCP refuses the `library` form (it reads a library's folder): a built-in type by its id, or the item written whole
