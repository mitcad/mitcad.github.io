# `find_repeated_parts`

Find Repeated Parts: a base feature's copies of one body become occurrences of one component.

A command of [Find Repeated Parts](../topics/find-repeated-parts.md). Run as `{"cmd": "find_repeated_parts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `feature` | string |  |  | yes | The base feature |
| `tolerance` | number | mm |  | no | How far copies may differ, mm; default the design's join tolerance, else 0.01 mm |

## Example

```json
{
  "cmd": "find_repeated_parts",
  "feature": "F1"
}
```

```json
{
  "cmd": "find_repeated_parts",
  "feature": "F1",
  "tolerance": 0.05
}
```

## Result

components (component, name, feature, body, occurrences, copies each), kept.

`components`: `component`, `name`, `feature`, `body`, `occurrences`, `copies`; `kept`; `combines`

## In the reference

```json
{"cmd": "find_repeated_parts", "feature": "F1"}
{"cmd": "find_repeated_parts", "feature": "F1", "tolerance": 0.001}
{"cmd": "import_file", "path": "assembly.step", "repeated_parts": true}
```

## Also described in

- [Find Repeated Parts](../topics/find-repeated-parts.md)
