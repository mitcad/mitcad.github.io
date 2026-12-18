# `cam_machines_put`

Puts several machines with their tool libraries into the design as one undo step, each replacing the machine of its id, or none when one is refused; the operations on a machine that cut with a renumbered tool follow it to its new number.

A command of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Run as `{"cmd": "cam_machines_put", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `machines` | array of object |  |  | yes | The machines, each as cam_machine_put takes it: id, machine, tools |
| `renumbered` | array of object |  |  | no | Tools given another number: {machine (its id), from, to}; the operations that cut with the tool follow it |
| `take_waiting` | array of integer |  |  | no | Numbers whose operations wait for a tool (none has the number) and take the tool renumbered to it |

## Example

```json
{
  "cmd": "cam_machines_put",
  "machines": [
    {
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
      },
      "tools": {
        "tools": [
          {
            "diameter": 6,
            "flute_length": 18,
            "length": 25,
            "name": "6 mm flat",
            "number": 5,
            "shape": {
              "kind": "flat"
            }
          }
        ]
      }
    }
  ],
  "renumbered": [
    {
      "from": 1,
      "machine": "router",
      "to": 5
    }
  ]
}
```

## Result

machines (their ids). A renumber is refused when an operation that does not follow uses its new number, unless that number is in take_waiting (model_reference {"section": "CAM: machine and tool libraries"})

`{machines: [ids]}`: every machine put, each replacing the one of its id, as one undo step `Set CAM Machines`, or none when one is refused. The operations of the setups on a machine that cut with a renumbered tool (`tool`, a rest machining's `from_tool`) follow it to its new number. Refused: a renumber whose new number an operation uses that does not follow ("An operation uses a number a renumbered tool would take: it would then cut with that tool. Choose other numbers."), unless that number is in `take_waiting` (the user was asked); a `to` the machine has no tool of; one tool renumbered twice; the same machine twice

## Refusals and errors

- `{machines: [ids]}`: every machine put, each replacing the one of its id, as one undo step `Set CAM Machines`, or none when one is refused.
- Refused: a renumber whose new number an operation uses that does not follow ("An operation uses a number a renumbered tool would take: it would then cut with that tool. Choose other numbers."), unless that number is in `take_waiting` (the user was asked); a `to` the machine has no tool of; one tool renumbered twice; the same machine twice
- Puts several machines with their tool libraries into the design as one undo step, each replacing the machine of its id, or none when one is refused; the operations on a machine that cut with a renumbered tool follow it to its new number.
- A renumber is refused when an operation that does not follow uses its new number, unless that number is in take_waiting (model_reference {"section": "CAM: machine and tool libraries"})

## Also described in

- [CAM: posts, machines and tool libraries › CAM: machine and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md#cam-machine-and-tool-libraries)
