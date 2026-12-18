# `suppress_feature`

Suppresses a feature, takes the suppression away, or makes it follow a condition. With dependents, the result lists in suppressed the features whose suppression changed (uids in timeline order).

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "suppress_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The feature |
| `dependents` | boolean |  | `false` | no | When suppressing: also suppress the active features that depend on it, in the same undo step; one whose suppression follows a condition is left to it. Not with suppressed false or expression |
| `expression` | string |  |  | no | Instead of suppressed: a condition the suppression follows (Holes = 'No'); "" removes it |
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
  "suppressed": false,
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

with `dependents` `suppressed`: the uids whose suppression changed, in timeline order

`expression`: a condition: suppressed while it holds (`Holes = 'No'`)

Undo step: `Suppress Extrude2 When`

## In the reference

- **Values follow.** Every command settles the bound values after its edit, in the same undo step: changing `Color` in Change Parameters, a configuration row, a CSV import or undo all switch the look. The value is stored next to the expression, so readers that ignore bindings (the exports, older versions) see the value as if it were set by hand.
  - A changed suppression recomputes from that feature on, as `suppress_feature` does; the features before it keep their results.
  - Appearance, material and visibility recompute nothing.
  - A material that follows an expression gives the body the new material's appearance by the rule of [Materials](../topics/materials.md): unless the body's appearance was set by hand or follows an expression of its own.

## Also described in

- [Commands](../topics/commands.md)
- [Commands › Timeline and parameters › Suppressing with the dependents](../topics/commands.md#suppressing-with-the-dependents)
- [Failed features in command results](../topics/failed-features-in-command-results.md)
- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
