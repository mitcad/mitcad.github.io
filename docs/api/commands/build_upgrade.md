# `build_upgrade`

Places again by the current rule the slot connectors and fasteners the first placing rule placed, and sets right the fasteners held by a mount frame the wrong way round.

A command of [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands). Run as `{"cmd": "build_upgrade", …}`.

## Fields

No fields besides `cmd`.

## Example

```json
{
  "cmd": "build_upgrade"
}
```

## Result

upgraded, count. model_reference {"section": "BUILD: profile assemblies"} (its Commands and Placement).

`upgraded` (the connectors and fasteners placed again) and `count`: the slot connectors and their fasteners that the first placing rule placed, placed by the current one (*Where a connector goes*), and the fasteners of the current rule held by a mount frame the wrong way round, set right; undo step `Place connectors by the current rule`, none when nothing changes. Then fasteners on a face frame whose source now lists hole frames go into the holes (commands.md, *BUILD: a connector's fasteners in its holes*, undo step `Put connectors' fasteners in their holes`). The application and `mitcad-cli` run it when they open a design; a refusal leaves the design as loaded, with a warning

## Refusals and errors

- The application and `mitcad-cli` run it when they open a design; a refusal leaves the design as loaded, with a warning

## Also described in

- [BUILD: a connector's fasteners in its holes](../topics/build-a-connectors-fasteners-in-its-holes.md)
- [A connector's side and slot: Flip and Slot](../topics/a-connectors-side-and-slot-flip-and-slot.md)
- [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries)
