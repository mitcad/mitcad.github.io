# `nest_wing_production`

Nests the flat parts of a Wing Structure on sheets, one nest for each material, thickness and grain, named by them; the grain runs along the sheet's width. Run again after an edit it nests the same nests again and deletes those of groups that are gone.

A command of [Wing parts](../topics/wing-parts.md). Run as `{"cmd": "nest_wing_production", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `height` | number or string | mm |  | yes | The sheets' height, mm or an expression |
| `uid` | string |  |  | yes | The Wing Structure, by uid (F2) |
| `width` | number or string | mm |  | yes | The sheets' width, along the grain, mm or an expression |
| `edge` | number or string | mm |  | no | Between a part and the sheet's edge; 10 mm when left out |
| `spacing` | number or string | mm |  | no | Between parts; 6 mm when left out |

## Example

```json
{
  "cmd": "nest_wing_production",
  "height": 300,
  "uid": "F2",
  "width": 1000
}
```

## Result

nests (each as nest_parts gives it, with name and marks) and removed (names).

## In the reference

| Query | Fields | Answer |
|---|---|---|
| `wing_production` | `uid`, a computed Wing Structure | `structure` (its name), `parts`, `groups`, `stock`, `totals` and `left_out`, below. Nothing changes in the design |

```json
{"query": "wing_production", "uid": "F2"}
```

It lists the bodies the structure has now, so an edit leaves no part of before:

- `parts`: `mark`, `name`, `body`, `kind` (`rib`, `spar`, `joined`, `edge`, `skin`, `joint`, `control`, `hinge`), `side` (`left`, `right`, seen from the seat, or `both`), `panel`, `quantity` (how often the design places it), `material` and `material_name` (null without one), `form`, `size` (`12 x 1 mm`), `thickness`, `length`, `end_angles` (radians), `grain`, `volume`, `mass` (kg; null without a material), `output` (`dxf`: cut from its outline, or `3d`) and `reason`, why it has no outline;
- `groups`: the flat parts by `material`, `thickness` and `grain`, with `material_name`, `marks` and `quantity`;
- `stock`: bars, rods, tubes and blocks by `material`, `form` and `size`, with `marks`, `lengths` and `total_length`;
- `totals`: `parts`, `volume`, `mass` and `without_material`, the marks of the parts whose mass is not counted;
- `left_out`: the wing that is only the shape, and bodies that a later feature used up.

The **mark** is made of the rib's or the part's key and its side, `R1-P1.3-L`, so it stays with its part when others come and go, and two ribs of one size have two.

```json
{"cmd": "export_wing_production", "uid": "F2", "directory": "wing"}
```

`export_wing_production` writes into a folder that is there: a DXF in millimeters of each flat part, with its openings and its mark as a text on the layer `LABEL`; a STEP file of each other part; and `<structure> Parts.csv`, the list with every part's file. `marks` takes only some of them. A file that is there is written over only with `"replace": true`. The answer has `files` (`name`, `kind`, `mark`, `body`), `stale` (files that the folder's earlier list names and the wing no longer has; they are not deleted) and `warnings`.

```json
{"cmd": "nest_wing_production", "uid": "F2", "width": 1000, "height": 300}
```

`nest_wing_production` nests the flat parts on sheets of `width` along the grain and `height`, a nest for each group, with `spacing` and `edge` as `nest_parts` has them. Called again after an edit it nests the same nests again and deletes those of groups that are gone. The answer: `nests`, each as `nest_parts` gives it with `name` and `marks`, and `removed`. One undo step.
