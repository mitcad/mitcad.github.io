# CAM: Reverse Z on a lathe setup

A part turned round in the chuck for its second operation is turned from its other end. A lathe setup's `lathe` takes `reverse_z` (true): the work Z points the other way along the spindle axis (`wcs.z`, or the design's Z when left out), whatever direction the picked axis, face or edge has of its own.

```json
{"cmd": "cam_setup_edit", "setup": 2, "changes": {
  "lathe": {"program_number": 2002, "reverse_z": true}}}
```

The direction is decided where the setup's frame is built, before anything is derived from it, so:

- the part's **front** is the end that was its back: the work zero's default place (`wcs.origin` a stock point) is there;
- a work zero picked on the part (`wcs.origin` a point) stays where it was picked, with Z the other way through it;
- the stock's `top` margin (or a bar's length, measured from its face) is in front of the new front, `bottom` behind the new back;
- the turned profile, the paths, the program, the lathe check and the simulation all read that frame (`cam_setups`, `cam_toolpaths` and `cam_simulate` give the same `work`).

`reverse_z` is written only when set; a setup without it is turned with Z away from the chuck. It belongs to the setup's definition, so setting or clearing it puts the setup's operations out of date. On a milling machine's setup it changes nothing.
