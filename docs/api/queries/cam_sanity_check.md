# `cam_sanity_check`

Checks a setup before its program is posted, as flags and one HTML page: toolpaths out of date or failed, unsuitable coolants, plunges into solid stock, stock left above the part, loose pieces, heights and pictures; also compares the reviewed program with the saved file. Nothing changes.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_sanity_check", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `design` |  |  |  |  |  |
| `version` |  |  |  |  |  |
| `labels` |  |  |  |  |  |
| `resolution` |  |  |  |  |  |
| `max_nodes` |  |  |  |  |  |
| `leftover` |  |  |  |  |  |
| `tolerance` |  |  |  |  |  |
| `reviewed` |  |  |  |  |  |
| `posted` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "design": "Bracket",
  "query": "cam_sanity_check",
  "setup": 1
}
```

## Result

`{setup, title, html, passed, flags, compare, reviewed}`: the setup's report before posting, and the saved file against the reviewed program ([Sanity Check](../topics/cam-the-sanity-check.md))

## Also described in

- [CAM: the Sanity Check](../topics/cam-the-sanity-check.md)
