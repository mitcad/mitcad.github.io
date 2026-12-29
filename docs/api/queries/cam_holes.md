# `cam_holes`

Lists the holes and bosses of a milling setup's bodies along its Z: their faces, centers, diameters, tops, bottoms and steps, whether through, partial, countersunk or open from the setup's side, and the groups of alike holes; with a drilling, the holes it picks and its Hole Selection adds.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_holes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (a milling setup) |
| `operation` |  |  |  |  | (a drilling edited) |
| `changes` |  |  |  |  | (its fields as `cam_operation_edit` takes them; a new one's with `kind` and `tool`) |
| `tool_search` |  |  |  |  | (`{smaller, larger, skip}`: the drill for the holes) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "cam_holes",
  "setup": 1
}
```

## Result

`{holes, groups}`, with a drilling also `drilled`, with `tool_search` also `tool`; the design unchanged. Refused on a lathe setup ([the holes of a setup's bodies](../topics/cam-drill-and-holes.md#the-holes-of-a-setups-bodies))

## Refusals and errors

- Refused on a lathe setup ([the holes of a setup's bodies](../topics/cam-drill-and-holes.md#the-holes-of-a-setups-bodies))

## Also described in

- [The thread of a body scaled after it](../topics/the-thread-of-a-body-scaled-after-it.md)
- [CAM: Drill and holes › The holes of a setup's bodies](../topics/cam-drill-and-holes.md#the-holes-of-a-setups-bodies)
- [CAM: Drill and holes › Hole Selection on Drill](../topics/cam-drill-and-holes.md#hole-selection-on-drill)
- [CAM: Drill and holes › Make Hole Operations](../topics/cam-drill-and-holes.md#make-hole-operations)
- [The threads CAM reads from the design](../topics/the-threads-cam-reads-from-the-design.md)
