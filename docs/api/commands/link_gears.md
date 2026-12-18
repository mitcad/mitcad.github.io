# `link_gears`

Links a gear with the gear it meshes with: the motion link of their joints worked out from the gears.

A command of [Gears › gear](../topics/gears.md#gear). Run as `{"cmd": "link_gears", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `gear` | string |  |  | yes | The gear feature that meshes with another |
| `name` | string |  |  | no | The link's name |

## Example

```json
{
  "cmd": "link_gears",
  "gear": "F3"
}
```

## Result

as add_motion_link.

as `add_motion_link`: a motion link between the joints the two gears' components' occurrences turn on (a rack's slides on), the mate's joint driving: `gear` (`internal` with a ring) by their pitch radii, or `rack_pinion` by the pinion's; `reverse` when a joint's axis runs against its gear's. Refused when a gear has no such joint, a joint's axis is not along its gear's, or the two are linked already, and for a hypocycloid disc and its pin ring (the disc's centre circles the ring's axis, which no joint's turn follows)

## Refusals and errors

- Refused when a gear has no such joint, a joint's axis is not along its gear's, or the two are linked already, and for a hypocycloid disc and its pin ring (the disc's centre circles the ring's axis, which no joint's turn follows)

## In the reference

- **Meshes:** the gears must share the module, the pressure angle and the helix angle; external helical gears have opposite hands, a ring and its pinion or a rack and its pinion the same. The centre distance takes the profile shifts' working pressure angle; a rack's reference line lies r + x m from its pinion's axis. A bevel gear meshes only through `pair`; two rings or two racks do not mesh. Cycloidal teeth mesh only with cycloidal teeth, without the pressure angle, when each gear's addendum circle is the other's dedendum circle (the circle rolls on both pitch circles and traces both flanks); the centre distance is the pitch radii's sum (a ring's: their difference, the pitch diameters then at least the pinion's two circles' diameters apart, or its tips foul the ring's). A worm meshes only with a worm wheel of its module, pressure angle, lead angle and hand, at 90 degrees and r1 + r2: a worm meshing a wheel lies in the wheel's middle plane in the direction `mesh_with.angle` from its axis, its length's middle on the line of centres, its frame's x axis towards the wheel; a wheel meshing a worm lies in the direction `mesh_with.angle` from the worm's axis (from its plane's x axis), its middle plane through the worm's axis; each turned so that the wheel's tooth lies in a space between the threads. They are placed by their mesh alone (not by `at`), and `link_gears` couples them by their teeth. Gear Pair does not make them (their axes cross). A crown gear meshes only with a spur gear of its module, pressure angle and pinion teeth, without profile shift and with involute teeth: a pinion meshing a crown gear lies along the crown's radius in the direction `mesh_with.angle`, its axis its pitch radius above the crown's pitch plane, its face centred on the crown's teeth, its frame's x axis towards the crown's back; a crown gear meshing a pinion lies in the direction `mesh_with.angle` about the pinion's axis (from its plane's x axis), its axis crossing the pinion's under the middle of the pinion's face, its frame's x axis along the pinion's axis; each turned so that the crown's tooth lies in the pinion's space. They too are placed by their mesh alone; Gear Pair makes crown pairs by its `kind: crown` ([Gear Pair](../topics/placement-by-picked-geometry.md#gear-pair)). A lantern gear meshes only with a spur gear with lantern teeth made for its module, pins and pin diameter, on parallel axes as external gears do, r + R apart; the driver is no wider than the pins are long between the discs, and its tips stay outside the lantern's bore (and its keyway's depth). Placed by `at` and turned by the mesh, a driver not between the discs along the axes warns (`the driver does not lie between the lantern gear's discs along their axes: its teeth run into a disc`). Gear Pair makes lantern pairs (`tooth_form: lantern`). A hypocycloid disc meshes only with a lantern gear of its module, its lobes and one more as pins and its pin diameter, its pins at least as long between the discs as the disc is wide, and not when the disc makes its own pin ring: a disc meshing a lantern gear lies the eccentricity from the lantern's centre in the direction `mesh_with.angle`, a lantern gear meshing a disc the eccentricity from the disc's centre in that direction, in the mate's plane; each turned so that the lobes lie between the pins (the disc turned back by the direction's angle from pin 1 over z, a valley facing pin 1 when its centre lies towards it). Their `centre_distance` is the eccentricity, their `ratio` the disc's lobes (the drive's reduction: the input's turns to one of the disc in fixed pins). They are placed by their mesh alone, `link_gears` does not link them (the disc's centre circles the ring's axis), and Gear Pair does not make them. A gear's result keeps its frame as the mount `gear` (x, y and the axis as columns).
- **Joints and links:** gears made as components (`new_component`) turn on joints of their occurrences; `link_gears` couples two meshed gears' joints.

## Also described in

- [Gears › gear](../topics/gears.md#gear)
