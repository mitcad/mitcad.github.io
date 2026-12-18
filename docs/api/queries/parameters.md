# `parameters`

Lists the document's parameters (user parameters, the features' model parameters and the values of driven dimensions) with their expressions, values, units and comments.

A query of [Queries](../topics/queries.md). Asked as `{"query": "parameters", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "parameters"
}
```

## Result

`name`, `expression`, `unit` (`""` for unitless), `value` (mm or rad), `text` (the value in its unit, `"12.5 mm"`), `number_text` (the same without the unit, `"12.5"`; a text parameter's text), `shown_expression` (the expression as the parameters table shows it: the number alone when the expression is one literal in the parameter's own unit, `"10"` for `10 mm` in a millimeter parameter, else the expression as written), `comment`, `kind` (`user`, `model`, `reference`: a driven dimension's, read-only), `owner` (the feature of a model or reference parameter), `dependencies` (names its expression and its limits use), `favorite` and `published`, `type`, and when set `published_own`, `type_set`, the form fields, `overridden` (Parameter forms), `group` (a user parameter's group, only when it is in one; Parameter groups); for a user parameter something uses `used_by` (what keeps `delete_parameter` from deleting it, in words: features, bindings, CAM setups and operations, `the rule <name>`, `the configurations`, and the parameters whose expressions use it, a feature's as `d1 of the feature Extrude1`); with limits also `limits`, `unclamped`, `unclamped_text`, `unclamped_number_text` (without the unit), `limited`, `limit_message`, `limit_references`, and `intrinsic` for a feature's own limits (Parameter limits)

## Also described in

- [Values](../topics/values.md)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Sketch commands](../topics/sketch-commands.md)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Joints › Commands and queries](../topics/joints.md#commands-and-queries)
- [Assembly constraints](../topics/assembly-constraints.md)
- [Import and export › .f3d import with the timeline](../topics/import-and-export.md#f3d-import-with-the-timeline)
- [Import and export › FreeCAD import (.FCStd)](../topics/import-and-export.md#freecad-import-fcstd)
- [Import and export › .ipt import](../topics/import-and-export.md#ipt-import)
- [Import and export › .iam import](../topics/import-and-export.md#iam-import)
- [Move to User Parameters: a model parameter of a feature or a sketch › `move_to_user_parameters`](../topics/move-to-user-parameters-a-model-parameter-of-a-feature-or-a-sketch.md#move_to_user_parameters)
- [Which components have options](../topics/which-components-have-options.md)
- [Mirror and patterns in a 3D sketch](../topics/mirror-and-patterns-in-a-3d-sketch.md)
- [A part cut to length offers its length at every library version](../topics/a-part-cut-to-length-offers-its-length-at-every-library-version.md)
- [A design with components cut to length offers its length too](../topics/a-design-with-components-cut-to-length-offers-its-length-too.md)
- [Casework](../topics/casework.md)
- [Radius and diameter switched in place](../topics/radius-and-diameter-switched-in-place.md)
- [Designs without bodies linked for their sketches and construction geometry](../topics/designs-without-bodies-linked-for-their-sketches-and-construction-geometry.md)
- [A cabinet's drawers](../topics/a-cabinets-drawers.md)
- [A new linked subassembly starts Flexible](../topics/a-new-linked-subassembly-starts-flexible.md)
