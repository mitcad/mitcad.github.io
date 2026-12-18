# Physical Properties in metric or imperial units

The `properties` query gives, besides its fields above:

| Field | Meaning |
|---|---|
| `units` | The design's unit system, `metric` or `imperial` (inches, feet, yards, miles and mils make a design imperial): the units the Properties window shows by default |
| `material_properties_by_units` (each body with a material) | `{metric: [...], imperial: [...]}`: the rows of `material_properties` (`{key, name, group, text}`) written in each unit system, temperatures in the query's `temperature` (the preferred unit) in both; `material_properties` itself stays in the design's system |

The values themselves (`volume` mm³, `area` mm², `mass` kg, `density` g/cm³, `principal_moments` kg mm², points and boxes in mm) are the model's as before; the window converts them for its Units choice (app/COMMANDS.md *Physical Properties*), so a choice never asks the model again and changes nothing in the design.
