# `cam_machine_put`

Puts a machine with its tool library into the design, replacing the machine of its id.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_machine_put", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `machine` | object | mm/min |  | yes | The machine: id (letters, digits, _ and -), machine {name, controller (grbl, grblhal, reprapfirmware, millenniumos, mach3, mach4, linuxcnc, carvera, carvera_air, estlcam, haas_pre_ngc), travel {min, max} (mm, machine coordinates), spindle {min_rpm, max_rpm, spin_up_seconds, nose_diameter, nose_length, power_kw}, max_feed, rapid_feed (mm/min), rigidity (router, small, medium, heavy: the speeds and feeds calculator's cut sizes), zones, tool_changer, park, table (optional, drawn in the simulation only: {kind t_slot with slots, pitch, width; or grid_plate with pitch, first [x, y], hole_diameter, counterbore [diameter, depth]; or bed; size [x, y, thickness], position [x, y, z] of its top front left corner in machine coordinates}), lathe}, tools {tools} (model_reference {"section": "CAM: setups, operations and machines"}). A lathe has lathe {turret_stations (1 to 99), chuck_diameter, chuck_length (mm), axes} and a turning controller (fanuc_turning, linuxcnc_turning, linuxcnc_turning_t_station_offset, linuxcnc_turning_t_offset_station; cam_dialects lists them with lathe true); its travel and zones are in the lathe's axes: X the distance from the spindle axis (a radius, Y unused), Z along the spindle (model_reference {"section": "CAM: turning on a lathe"}) |

## Example

```json
{
  "cmd": "cam_machine_put",
  "machine": {
    "id": "router",
    "machine": {
      "controller": "grbl",
      "max_feed": 5000,
      "name": "Router",
      "rapid_feed": 8000,
      "spindle": {
        "max_rpm": 24000,
        "min_rpm": 8000,
        "nose_diameter": 52,
        "nose_length": 60
      },
      "travel": {
        "max": [
          800,
          600,
          0
        ],
        "min": [
          0,
          0,
          -80
        ]
      }
    }
  }
}
```

```json
{
  "cmd": "cam_machine_put",
  "machine": {
    "id": "lathe",
    "machine": {
      "controller": "fanuc_turning",
      "lathe": {
        "chuck_diameter": 160,
        "chuck_length": 50,
        "turret_stations": 12
      },
      "max_feed": 5000,
      "name": "Lathe",
      "rapid_feed": 20000,
      "spindle": {
        "max_rpm": 3000,
        "min_rpm": 50,
        "nose_diameter": 0,
        "nose_length": 0
      },
      "travel": {
        "max": [
          150,
          0,
          200
        ],
        "min": [
          -5,
          0,
          -300
        ]
      }
    }
  }
}
```

## Result

machine (its id).

`{"machine": id}`; replaces the machine of its id; undo `Set CAM Machine`. Refused: a controller MitCad does not write for ("The machine Router has a controller MitCad does not write for."), a dialect of the other kind of machine ("The machine Router is a milling machine; Fanuc (turning) writes for lathes.", "The lathe Lathe needs a lathe controller; grbl writes for milling machines."), two tools of one number. A design file's machine whose controller MitCad does not write for (a design made in another build) is read and kept as it is: the design opens with its setups and toolpaths, and `cam_post` refuses in words

## Refusals and errors

- Refused: a controller MitCad does not write for ("The machine Router has a controller MitCad does not write for."), a dialect of the other kind of machine ("The machine Router is a milling machine; Fanuc (turning) writes for lathes.", "The lathe Lathe needs a lathe controller; grbl writes for milling machines."), two tools of one number.
- A design file's machine whose controller MitCad does not write for (a design made in another build) is read and kept as it is: the design opens with its setups and toolpaths, and `cam_post` refuses in words

## Also described in

- [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the Y axis, the B head and the sub-spindle](../topics/cam-the-y-axis-the-b-head-and-the-sub-spindle.md)
- [CAM: live tools on the sub-spindle](../topics/cam-live-tools-on-the-sub-spindle.md)
- [CAM: the sub-spindle's body, its moving zones and a Z-only control](../topics/cam-the-sub-spindles-body-its-moving-zones-and-a-z-only-control.md)
- [CAM: the sub-spindle drawn in Simulate, the turret's body against it, its own profile](../topics/cam-the-sub-spindle-drawn-in-simulate-the-turrets-body-against-it-its-own-profile.md)
- [CAM: the zones and the turret drawn in Simulate, the turret against the main chuck and the fixed zones](../topics/cam-the-zones-and-the-turret-drawn-in-simulate-the-turret-against-the-main-chuck-and-the-fixed-zones.md)
- [CAM: a lathe's tool change position by G30](../topics/cam-a-lathes-tool-change-position-by-g30.md)
- [CAM: posts of your own and the changed lines of a repeat post](../topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md)
- [CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)
- [CAM: machine libraries edited in place and tool tables](../topics/cam-machine-libraries-edited-in-place-and-tool-tables.md)
