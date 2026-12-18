# `set_body_appearance`

Sets a body's appearance (an appearance outside its material's list joins it).

A command of [Appearances](../topics/appearances.md). Run as `{"cmd": "set_body_appearance", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body |
| `appearance` | string or null |  |  | no | An appearance of the library or the document by id; null or left out: the default look |
| `expression` | string |  |  | no | Instead of appearance: an expression whose text names it, which it then follows (model_reference {"section": "Bindings: values from expressions"}); "" removes it |

## Example

```json
{
  "appearance": "paint_black",
  "cmd": "set_body_appearance",
  "uid": "F2.b0"
}
```

## Result

`{}`; undo step `Set Appearance of Body1`; an appearance outside the list of the design's material the body is made of joins that list in the same step ([A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material))

## Also described in

- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Bodies › New bodies take their source's material and appearance](../topics/bodies.md#new-bodies-take-their-sources-material-and-appearance)
- [Import and export › .f3d import with the timeline › Appearances and materials of an .f3d file](../topics/import-and-export.md#appearances-and-materials-of-an-f3d-file)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Appearances › Appearances of faces](../topics/appearances.md#appearances-of-faces)
- [Materials › A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)
