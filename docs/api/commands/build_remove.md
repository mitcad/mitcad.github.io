# `build_remove`

Removes a placed part and what it adds.

A command of [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands). Run as `{"cmd": "build_remove", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The part's component (uid or name) |
| `set` | boolean |  | `false` | no | The whole spacing set it is in |

## Example

```json
{
  "cmd": "build_remove",
  "component": "C2"
}
```

## Result

removed (components, features, detached, freed), notices. model_reference {"section": "BUILD: profile assemblies"} (its Commands and Placement).

`removed`: `components` (it and what it `adds`), `features` (its bound lengths, its holes in other parts, and what depends on them), `detached` (the bound lengths of other parts that end on it or start from it, detached first, so those parts keep their lengths) and `freed` (the parts placed on it, not grounded, that stay where they are, freed of it: their joint to it goes, they keep their pose as a part placed without a joint, their bound lengths to it become typed lengths as `detached` says); the joints of what goes, also those of a part joined to it from outside (a shaft through its hole), go, and what they placed stays where it is, with what is joined to it, a move of it on the timeline taken into account; `notices`: one information per freed part in words ("<part> stays where it was, no longer placed on <removed>.", its occurrence its place) and the cut-scope exclusions it dropped; the ends of profiles along sketch lines whose joints met a removed one's line are left square, one information each ([Joint conditions](../topics/build-profile-assemblies.md#joint-conditions)); the cuts `with` it go out of the other members ([Joinery](../topics/build-timber-construction.md#joinery)); an inward end cap removed alone gives its member its length back ([End caps](../topics/build-profile-assemblies.md#end-caps)); undo step `Remove <name>`, which brings all back

## Refusals and errors

- Nothing is refused and the gone profile's slide parameter goes with it.

## In the reference

A part on the side can be centred in a free stretch and stay centred there:

- When one of the two goes (`build_remove`, a delete, the joint its slide is in deleted), the part keeps its place and is bound to the end of the side nearer its frame: from end A its slide as a number, from end B the target's length less its distance from there (`d12 - 242.5`); its record's `from` is then `a` or `b` and its `gap` goes. Nothing is refused and the gone profile's slide parameter goes with it.

## Also described in

- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Feature definitions › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Flexible subassemblies › Free parts of a flexible occurrence](../topics/flexible-subassemblies.md#free-parts-of-a-flexible-occurrence)
- [Mount Component › Editing and keeping a mount up to date](../topics/mount-component.md#editing-and-keeping-a-mount-up-to-date)
- [Mount Component › A mount dissolved or removed](../topics/mount-component.md#a-mount-dissolved-or-removed)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries)
- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [BUILD: profile assemblies › Joint conditions](../topics/build-profile-assemblies.md#joint-conditions)
- [BUILD: profile assemblies › End caps](../topics/build-profile-assemblies.md#end-caps)
- [BUILD: timber construction › Members along an edge](../topics/build-timber-construction.md#members-along-an-edge)
- [BUILD: timber construction › Spacing sets](../topics/build-timber-construction.md#spacing-sets)
- [BUILD: timber construction › Wood fasteners](../topics/build-timber-construction.md#wood-fasteners)
- [BUILD: timber construction › Joinery](../topics/build-timber-construction.md#joinery)
- [BUILD: timber frames](../topics/build-timber-frames.md)
- [BUILD: choosing and swapping fasteners](../topics/build-choosing-and-swapping-fasteners.md)
- [Panel joints](../topics/panel-joints.md)
- [A frame along sketch lines](../topics/a-frame-along-sketch-lines.md)
- [Deleting Build operations](../topics/deleting-build-operations.md)
