# `move_to_user_parameters`

Moves model parameters (a feature's value, a sketch dimension's) to the user parameters in one undo step that recomputes nothing: each keeps its name, expression and value, and the value that used it uses it by name. Refused for a user parameter, a measured value (a driven dimension's) or a parameter more than one value uses.

A command of [Parameter commands and queries › Move to User Parameters](../topics/parameter-commands-and-queries.md#move-to-user-parameters). Run as `{"cmd": "move_to_user_parameters", …}`.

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

`user_parameters`: for each moved parameter its `name`, the `feature` that owned it (uid) with its `feature_name` (absent for a model parameter no feature owned) and the `slot` of that feature that uses it (`extent.distance`; empty when none does); one undo step `Move depth to User Parameters` (`Move 2 Parameters to User Parameters`)

## Refusals and errors

- Refused for a user parameter, a measured value (a driven dimension's) or a parameter more than one value uses.

## In the reference

```json
{"cmd": "move_to_user_parameters", "names": ["depth", "ring_od"]}
```

Moves any model parameter, a feature's or a sketch dimension's, to the user parameters as it is. A sketch dimension's own parameter also moves with `sketch.set_dimension` and its bare name; a feature's value has only this command (`edit_feature` with the bare own name leaves the slot as it is; [Values](../topics/values.md)).

## Also described in

- [Values](../topics/values.md)
- [Parameter commands and queries › Move to User Parameters](../topics/parameter-commands-and-queries.md#move-to-user-parameters)
