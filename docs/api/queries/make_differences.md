# `make_differences`

Lists the bodies whose material or print settings differ from their component's.

A query of [Bodies that differ from their component](../topics/bodies-that-differ-from-their-component.md). Asked as `{"query": "make_differences", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "make_differences"
}
```

## Result

the bodies that differ, each `{body, name, material, print}`: `material` the name of the body's own material when it is not the one its components give it in one of its placements (the nearest component's default up the occurrence path, else the root's, else the built-in default, as `body_material` takes it), null when it has none of its own or the same; `print` what the body itself sets of its print settings, in its property sets' order: a printer or process value by its plain name (`Walls`), a profile choice as `Printer profile` or `Process profile`, a slicer's own key with the slicer's name (`Print Filament` is the material's and is not listed). A body with neither is left out; a design without such bodies gives `[]`

## In the reference

```json
{"query": "make_differences"}
→ [{"body": "F2.b0", "name": "Body1", "material": "ABS",
    "print": ["Walls", "Process profile", "gcode_comments (PrusaSlicer)"]}]
```

The values a body sets are those of [A body's own values from the Make tab](../topics/print-profiles.md).

## Also described in

- [Print profiles › The Print property sets](../topics/print-profiles.md#the-print-property-sets)
- [Bodies that differ from their component](../topics/bodies-that-differ-from-their-component.md)
