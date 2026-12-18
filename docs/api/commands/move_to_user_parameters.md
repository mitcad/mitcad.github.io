# `move_to_user_parameters`

Moves model parameters (a feature's value, a sketch dimension's) to the user parameters in one undo step that recomputes nothing: each keeps its name, expression and value, and the value that used it uses it by name. Refused for a user parameter, a measured value (a driven dimension's) or a parameter more than one value uses.

A command of [Move to User Parameters: a model parameter of a feature or a sketch › `move_to_user_parameters`](../topics/move-to-user-parameters-a-model-parameter-of-a-feature-or-a-sketch.md#move_to_user_parameters). Run as `{"cmd": "move_to_user_parameters", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `names` | array of string |  |  | yes | The model parameters |

## Example

```json
{
  "cmd": "move_to_user_parameters",
  "names": [
    "depth"
  ]
}
```

## Result

user_parameters (name, feature, feature_name, slot).

## Refusals and errors

- Refused, with nothing moved, in words: an unknown name; a user parameter (`gap is a user parameter already`); a measured value (a driven dimension's reference, a bound length's, a measured parameter's: `… is a value the design measures, not one it is given: only a value that is set can be a user parameter`); a parameter more than one value uses, two slots of its feature (two dimensions of a sketch) or another feature's value as well (`depth is used by more than one value (Extrude1; Extrude2): only a parameter that one value uses moves to User Parameters`, a feature using it in several values as `Sketch1: 2 values`); an empty list.
- Refused for a user parameter, a measured value (a driven dimension's) or a parameter more than one value uses.

## In the reference

```json
{"cmd": "move_to_user_parameters", "names": ["depth", "ring_od"]}
```

- `names`: the model parameters (kind `model` in the `parameters` query). Each becomes a user parameter, in no group, with its name, expression, value, unit, limits and comment; its feature or sketch goes on using it (features refer to parameters by id), now by its name as a user parameter, so nothing recomputes and the shape stays as it is. Expressions, configurations, bindings and comments that name it keep it. The result is what `sketch.set_dimension` with the bare own name makes of a dimension's parameter.
- One undo step for all of them, `Move depth to User Parameters` (`Move 2 Parameters to User Parameters`); a name given twice counts once.
- Refused, with nothing moved, in words: an unknown name; a user parameter (`gap is a user parameter already`); a measured value (a driven dimension's reference, a bound length's, a measured parameter's: `… is a value the design measures, not one it is given: only a value that is set can be a user parameter`); a parameter more than one value uses, two slots of its feature (two dimensions of a sketch) or another feature's value as well (`depth is used by more than one value (Extrude1; Extrude2): only a parameter that one value uses moves to User Parameters`, a feature using it in several values as `Sketch1: 2 values`); an empty list.
- Answer: `user_parameters`, for each moved parameter its `name`, the `feature` that owned it (uid) with its `feature_name` (absent for a model parameter no feature owned) and the `slot` of that feature that uses it (`extent.distance`; empty when none does).
- The application runs it from the context menu of a model parameter's row in Edit Parameters (app/COMMANDS.md, "Edit Parameters: Move to User Parameters").

## Also described in

- [Values](../topics/values.md)
