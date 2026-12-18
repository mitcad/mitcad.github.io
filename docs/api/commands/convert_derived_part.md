# `convert_derived_part`

Convert to Features: a derived part becomes features of its own.

A command of [Convert to Features](../topics/convert-to-features.md). Run as `{"cmd": "convert_derived_part", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `check` | boolean |  | `false` | no | Only check: nothing changes, the answer says what it would make (or the refusal why not) |
| `component` | string |  |  | no | Instead of feature: the part's component (C2), its derived part |
| `feature` | string |  |  | no | The derived_part feature |

## Example

```json
{
  "cmd": "convert_derived_part",
  "feature": "F1"
}
```

```json
{
  "check": true,
  "cmd": "convert_derived_part",
  "component": "C1"
}
```

## Result

check, component, features (uid, name), history, bodies, rewritten.

`check`, `component`, `features` (`uid`, `name` of each new feature, in timeline order), `history` (false: the source's bodies have no history, the part became a plain body), `bodies` (each body of the part and the body that took its place), `rewritten` (the features whose references were rewritten, by name)

## Refusals and errors

- `feature` (the `derived_part`) or `component` (the part's component: its derived part); `check` (default false: with true nothing changes, the answer says what it would make, or the refusal why not)

## In the reference

A placed library part (a [`derived_part`](../topics/build-profile-assemblies.md#derived_part), e.g. a BUILD timber member or profile, or a part linked with options) is made of its source evaluated with its configuration row and parameters; its section cannot be edited. `convert_derived_part` replaces it in its component with the source's own features, evaluated with the part's row and values, so that it can be edited like any other part, **with the assembly kept as it is**. One undo step, `Convert to Features`.

```json
{"cmd": "convert_derived_part", "component": "C3"}
{"cmd": "convert_derived_part", "feature": "F7", "check": true}
→ {"check": false, "component": "C3", "history": true,
   "features": [{"uid": "F21", "name": "Sketch4"}, {"uid": "F22", "name": "Extrude3"},
                {"uid": "F23", "name": "mount:end_a"}, ...],
   "bodies": {"F7.b0": "F22.b0"}, "rewritten": ["Joint2", "Constraint1", "Sketch5"]}
```

## Also described in

- [Copied features keep their names](../topics/copied-features-keep-their-names.md)
- [Convert to Features](../topics/convert-to-features.md)
- [BUILD: profile assemblies › derived_part](../topics/build-profile-assemblies.md#derived_part)
