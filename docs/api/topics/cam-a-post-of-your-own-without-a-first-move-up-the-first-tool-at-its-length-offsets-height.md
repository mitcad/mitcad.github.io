# CAM: a post of your own without a first move up, the first tool at its length offset's height

- `first_retract_disabled` (`true`): no move at all before the first tool change, not even to the safe height. Empty or missing `first_retract` lines still go up to the safe height in the work offset, as in copies saved before. A post with both is refused: "The post's first move up is disabled but has lines: clear its lines or turn Disabled off."
- `offset_clearance` (a number, mm in the work offset): the height the tool length offset takes the tool to, filled into its lines as `{clearance}` in the program's units. After the first tool's length offset the program writes no move to the safe height: the first operation's first rapid goes across at that height, then down to its entry height. Later tool changes go up to the safe height as before. Refused: `{clearance}` in the length offset without the key ("A line of the post's tool length offset names a value in braces that this part does not have."), the key with no code line of the length offset naming `{clearance}` ("The post's length offset height is where its tool length offset takes the tool: name {clearance} in a code line of the tool length offset."), and `{clearance}` in any other part.

Example (metric, the controller's changer, both keys, `length_offset` `["G43 H{tool} Z{clearance}"]`, `offset_clearance` 50.8):

```
G54
(Contour 1)
T1 M06
G43 H1 Z50.8
S18000 M3
G4 P2.5
G0 X10 Y0
G0 Z5
```

The post editor (*Save as My Post*, a mill): *Disabled* beside *First move up* (`camMyPostFirstRetractDisabled`; its lines unavailable and not saved while it is ticked), *Tool length offset* (`camMyPostLengthOffset`, the `length_offset` lines) and *Length offset height* (`camMyPostOffsetHeight`, mm; empty: none; anything but a number is refused in words before saving). How the settings combine: docs/cam.md "The start of a milling post of your own".
