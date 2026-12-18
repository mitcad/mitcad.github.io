# `set_body_appearance`

Sets a body's appearance (an appearance outside its material's list joins it).

A command of [Commands › Visibility and display](../topics/commands.md#visibility-and-display). Run as `{"cmd": "set_body_appearance", …}`.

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

`expression`: a text: an appearance id, else the name of one appearance (`switch(Color; 'Black'; 'paint_black'; 'White'; 'Paint - White'; 'plastic_white')`)

Undo step: `Set Appearance of Body1`

`{}`; one undo step `Set Appearance of Body1`, with the material's list when the appearance joins it

## In the reference

- **Outside the list.** An appearance a body gets outside the list of the design's material it is made of joins that list for the design, in the same undo step: `set_body_appearance` (the Appearance command; not an `expression`), `set_body_material` and `set_component_material` with an `appearance_id`. A built-in material cannot change in a design: its list stays, and the body's appearance counts as set by hand. The model's own `set_body_appearance` (imports) adds nothing.

## Also described in

- [Commands › Appearances](../topics/commands.md#appearances)
- [Import and export › .f3d import with the timeline › Appearances and materials of the file](../topics/import-and-export.md#appearances-and-materials-of-the-file)
- [New bodies take their source's material and appearance](../topics/new-bodies-take-their-sources-material-and-appearance.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
