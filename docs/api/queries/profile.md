# `profile`

Gives the region a profile reference means now, also after its sketch changed, with the current keys of every region it means.

A query of [Folded sheet features › A flange's profile sketch](../topics/folded-sheet-features.md#a-flanges-profile-sketch). Asked as `{"query": "profile", …}`.

## Fields

The reference's text below describes its fields.

## Example

The reference has no example of it.

## Refusals and errors

- The flange keeps one bend: a `profile` takes no `offsets`, `width`, `hem` or `corner` (refused in words), and its `length` is not used.
- A region across the bend line, none or more than one with a side on it, a side on the line in more than one place, or one past the boundary's ends is refused in words without ids, as `The flange's profile crosses the bend line; the wall's outline must stay on the wall's side of it.` Editing the sketch updates the flange, Unfold and the Flat Pattern; the profile's 2D outline is used wherever the sketch lies.
- For a `def` that has a `profile` already, the command makes that profile's plane a `flange_wall` plane (a fixed plane of an earlier design) with its stored frame where the definition's angle, radius and position put the wall (`Move Plane1 onto the flange's wall`; nothing when it is such a plane there already; a sketch that is not on a fixed or `flange_wall` plane of its own is refused).

## In the reference

The sketch is read in the wall's own sketch frame: its origin on the wall's root line (the bend's moving tangent line) at the middle of the selected boundary, `x` along that line (against the boundary's canonical axial direction `e`) and `y` along the wall away from the bend, on the wall's front surface. Its `x` axis is the bend line:

- the wall is the one region of the sketch with a straight side on the bend line and its material above it (holes in it stay holes; regions away from the line are not used). That side, drawn by one line or by several in a row, is the bend's span: it lies within the boundary (from `-L/2` to `L/2` for a boundary `L` long), and the flange's `offsets` are where it leaves the boundary free, with the reliefs a flange with offsets gets;
- the rest of the outline may slant, taper, curve (lines, arcs, circles, ellipses and splines) or pass the boundary's ends beside the bend (an overhang, as a width from the middle makes one; it starts at the bend's moving tangent line);
- the outline's curves name the wall's edges (`{"type":"sketch", "sketch":"F5","segment":…}`), its side on the bend line is the flange's generated curve 53, as the rectangular wall's root.

The flange keeps one bend: a `profile` takes no `offsets`, `width`, `hem` or `corner` (refused in words), and its `length` is not used. A region across the bend line, none or more than one with a side on it, a side on the line in more than one place, or one past the boundary's ends is refused in words without ids, as `The flange's profile crosses the bend line; the wall's outline must stay on the wall's side of it.` Editing the sketch updates the flange, Unfold and the Flat Pattern; the profile's 2D outline is used wherever the sketch lies.

After the sheet's edge moves (a base sketch's dimension changed) or the flange's angle, radius or position changes, the sketch lies on the wall when it is opened and shown; its curves stay where they are in the wall's frame. Until a flange names the sketch (while a new flange's profile is drawn) the plane is the frame stored with it. A design from an earlier version whose profile sketch lies on a fixed construction plane of its own (one no other feature refers to) gets the `flange_wall` plane when it is opened, with the same frame, so nothing moves in the wall's frame. A flange whose sketch the user put on another plane, and that no longer lies on its wall, warns `The flange's profile sketch no longer lies on its wall; Edit Profile in the Flange panel puts it back there.`

```json
{"cmd":"sheet_flange_profile",
 "def":{"type":"sheet_flange","body":"F3.b0",
        "boundary":{"panel":{"feature":"F3","slot":0},
                    "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
        "angle":1.5707963267948966,"length":{"mode":"tangent","value":15},
        "position":"inside"}}
```

`sheet_flange_profile` makes a flange's profile sketch from its definition `def` (as `add_feature` takes it; its values may be expressions), read against the sheet at the timeline marker (while a Flange is edited the marker stands just before it): a hidden `flange_wall` construction plane on the wall and a sketch on it (`Plane1`, `Sketch2`), both at the marker, before the flange, in one undo step `Add Sketch2 as a flange's profile`. The sketch holds the wall the flange's length and width give now: a rectangle over the part of the boundary the bend covers (an overhang past the boundary's ends is left to the sketch), its two corners on the bend line fixed there, its sides vertical, its far side horizontal and its length along the wall a dimension (a flange without a wall starts with 10 mm). For a `def` that has a `profile` already, the command makes that profile's plane a `flange_wall` plane (a fixed plane of an earlier design) with its stored frame where the definition's angle, radius and position put the wall (`Move Plane1 onto the flange's wall`; nothing when it is such a plane there already; a sketch that is not on a fixed or `flange_wall` plane of its own is refused). Once the flange is in the timeline, the plane follows the flange as it is there. It answers `{"sketch":"F5","plane":"F4","added":2}` (`added`: the features it put before the flange, 0 when it moved the plane). The flange then names the sketch: `"profile":"F5"`.

## Also described in

- [Feature definitions › Profile selections](../topics/feature-definitions.md#profile-selections)
- [Saving a component as a design](../topics/saving-a-component-as-a-design.md)
- [Import and export › .f3d import with the timeline › From the dump IR](../topics/import-and-export.md#from-the-dump-ir)
- [Sheet Parts options: picked flange sizes, corner shapes, double bend shapes, chamfer by angle](../topics/sheet-parts-options-picked-flange-sizes-corner-shapes-double-bend-shapes-chamfer-by-angle.md)
- [Portions of sketch curves and profiles assembled across sketches](../topics/portions-of-sketch-curves-and-profiles-assembled-across-sketches.md)
- [Router Edge and router bits](../topics/router-edge-and-router-bits.md)
- [Sketch profiles of another component](../topics/sketch-profiles-of-another-component.md)
- [A whole sketch text as one profile](../topics/a-whole-sketch-text-as-one-profile.md)
- [Folded sheet features › A flange along a straight run](../topics/folded-sheet-features.md#a-flange-along-a-straight-run)
- [Folded sheet features › A flange on several edges](../topics/folded-sheet-features.md#a-flange-on-several-edges)
- [Sheet Unfold, Refold and Flat Pattern › A lip on the top edge of a wall](../topics/sheet-unfold-refold-and-flat-pattern.md#a-lip-on-the-top-edge-of-a-wall)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: timber construction › Lists](../topics/build-timber-construction.md#lists)
- [BUILD: timber construction › Profiled boards](../topics/build-timber-construction.md#profiled-boards)
- [Motion links](../topics/motion-links.md)
- [Pulleys](../topics/pulleys.md)
- [Print profiles](../topics/print-profiles.md)
- [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive)
- [Flex › The `flex` feature](../topics/flex.md#the-flex-feature)
- [Flex › Commands](../topics/flex.md#commands)
