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

upgraded, count (and warnings and clashes when their fasteners touch). model_reference {"section": "BUILD: profile assemblies"} (its Commands and Placement).

`upgraded` (the connectors and fasteners placed again) and `count`: the slot connectors and their fasteners that the first placing rule placed (records without `rule: 2`), placed by the current one (*Where a connector goes* below), and the fasteners of the current rule held by a mount frame the wrong way round, set right; undo step `Place connectors by the current rule`, none when nothing changes. Then the fasteners of a connector of the current rule that sit on a face frame its source lists hole frames for go into the holes ([A connector's fasteners in its holes](../topics/build-profile-assemblies.md#a-connectors-fasteners-in-its-holes); undo step `Put connectors' fasteners in their holes`). The application and `mitcad-cli` run it when they open a design; a refusal leaves the design as loaded, with a warning

## Refusals and errors

- The application and `mitcad-cli` run it when they open a design; a refusal leaves the design as loaded, with a warning

## Also described in

- [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries)
- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [BUILD: profile assemblies › A connector's fasteners in its holes](../topics/build-profile-assemblies.md#a-connectors-fasteners-in-its-holes)
- [BUILD: profile assemblies › A connector's side and slot: Flip and Slot](../topics/build-profile-assemblies.md#a-connectors-side-and-slot-flip-and-slot)
- [A sketch's region as a profile's section › A connector's fasteners keep clear of each other](../topics/a-sketchs-region-as-a-profiles-section.md#a-connectors-fasteners-keep-clear-of-each-other)
