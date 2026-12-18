# Copies of patterned features take their source's material

Such a copy then shows and weighs as that body: its material and appearance follow the source live until it gets its own.

The `bodies` query gives each body also:

- `material_from`: the body whose material `material` is, when the body has none of its own and takes its source's.
- `default_material` and `default_material_from`: the material the body takes once its own is cleared (`set_body_material` with no material) and the body it comes from, when a body it was made from names one; left out otherwise (it then takes its component's default).
- `appearance_from` and `default_appearance_from`: the same of its appearance (left out: its material's look).

The Material tool reads them: a body with `material_from` has no material of its own (the picker starts on **Default**), and when every picked body has the same `default_material`, the picker's **Default** entry names that material (**Default (Wood - Oak)**), its line the body it comes from, in the place of the root's default; the Appearance tool likewise with `appearance_from` and `default_appearance_from`.
