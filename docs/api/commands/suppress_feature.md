# `suppress_feature`

Suppresses a feature, takes the suppression away, or makes it follow a condition. With dependents, the result lists in suppressed the features whose suppression changed (uids in timeline order).

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "suppress_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The feature |
| `dependents` | boolean |  | `false` | no | When suppressing: also suppress the active features that depend on it, in the same undo step; one whose suppression follows a condition is left to it. Not with suppressed false or expression |
| `expression` | string |  |  | no | Instead of suppressed: a condition the suppression follows (Holes == 'No'); "" removes it |
| `suppressed` | boolean |  | `true` | no | true suppresses, false takes the suppression away |

## Example

```json
{
  "cmd": "suppress_feature",
  "uid": "F3"
}
```

```json
{
  "cmd": "suppress_feature",
  "expression": "Holes == 'No'",
  "uid": "F3"
}
```

```json
{
  "cmd": "suppress_feature",
  "dependents": true,
  "uid": "F2"
}
```

## Result

with `dependents` `suppressed`: the uids whose suppression changed, in timeline order; undo step `Suppress Extrude2`, `Unsuppress Extrude2`, with an expression `Suppress Extrude2 When` (an empty one: `Clear Suppress When of Extrude2`)

## Also described in

- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Commands](../topics/commands.md)
- [Commands › Timeline and parameters › Suppressing with the dependents](../topics/commands.md#suppressing-with-the-dependents)
- [Failed features in command results](../topics/failed-features-in-command-results.md)
