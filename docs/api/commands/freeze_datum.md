# `freeze_datum`

Freeze in Place: a construction plane, axis or point that references other components' geometry is fixed where it is now and keeps no reference to them, so it stays when they are deleted. One undo step.

A command of [Datums and patterns of components in an assembly › Freeze a datum in place](../topics/datums-and-patterns-of-components-in-an-assembly.md#freeze-a-datum-in-place). Run as `{"cmd": "freeze_datum", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `feature` | string |  |  | yes | The construction plane, axis or point (F4) |

## Example

```json
{
  "cmd": "freeze_datum",
  "feature": "F4"
}
```

## Result

feature.

`feature`

## In the reference

```json
{"cmd": "freeze_datum", "feature": "F4"}
```

## Also described in

- [Datums and patterns of components in an assembly › Freeze a datum in place](../topics/datums-and-patterns-of-components-in-an-assembly.md#freeze-a-datum-in-place)
