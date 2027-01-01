# `copy_components`

Copies components (occurrence paths) as they are now, unsaved edits included, with what is placed in them, their features, parameters and names, for the paste_components command of another design. notes say which features are left out and which components come as bodies. Nothing changes.

A query of [Components copied into another design › copy_components](../topics/components-copied-into-another-design.md#copy_components). Asked as `{"query": "copy_components", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrences` |  |  |  |  | (occurrence paths, uids or names; one inside another chosen one comes with that one only) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "occurrences": [
    "O1"
  ],
  "query": "copy_components"
}
```

## Result

`design` (the chosen components as a design file's text), `folder` (the folder of the design copied from; left out for one never saved), `names` (the chosen occurrences' names), `notes` (what the copy does not have, a line each; left out when there is nothing to say)

## In the reference

```json
{"query": "copy_components", "occurrences": ["O1"]}
```

## Also described in

- [Components copied into another design](../topics/components-copied-into-another-design.md)
- [Components copied into another design › copy_components](../topics/components-copied-into-another-design.md#copy_components)
- [Components copied into another design › paste_components](../topics/components-copied-into-another-design.md#paste_components)
