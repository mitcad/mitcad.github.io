# `sheet_bend`

Bend joins two straight boundaries of sheet panels with a bend: two panels of one body at a shared coplanar seam, two separate sheet bodies whose ports are already placed, or two parallel panels of…

A feature definition of type `sheet_bend` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_bend](../topics/feature-definitions.md#sheet_bend).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 1.5707963267948966,
    "body": "F3.b0",
    "moving": {
      "curve": {
        "segment": "c4[c3,c1]",
        "sketch": "F4",
        "type": "sketch"
      },
      "panel": {
        "feature": "F5",
        "slot": 0
      }
    },
    "moving_body": "F5.b0",
    "port_mode": "tangent_ports",
    "stationary": {
      "curve": {
        "segment": "c2[c1,c3]",
        "sketch": "F2",
        "type": "sketch"
      },
      "panel": {
        "feature": "F3",
        "slot": 0
      }
    },
    "type": "sheet_bend"
  }
}
```

## In the reference

Bend joins two straight boundaries of sheet panels with a bend: two panels of one body at a shared coplanar seam, two separate sheet bodies whose ports are already placed, or two parallel panels of separate bodies by a jog of two opposite bends (a double bend). It is an ordinary feature (`add_feature`, `edit_feature`, parameters, preview, Undo, saved with the design) and works on a valid sheet, as the other folded sheet features do ([Sheet-metal bodies](../topics/sheet-metal-bodies.md)).

```json
{"type":"sheet_bend","body":"F3.b0","moving_body":"F5.b0",
 "stationary":{"panel":{"feature":"F3","slot":0},
               "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "moving":{"panel":{"feature":"F5","slot":0},
           "curve":{"type":"sketch","sketch":"F4","segment":"c4[c3,c1]"}},
 "angle":1.5707963267948966,"port_mode":"tangent_ports"}
```

```json
{"type":"sheet_bend","body":"F3.b0","moving_body":"F5.b0",
 "stationary":{"panel":{"feature":"F3","slot":0},
               "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "moving":{"panel":{"feature":"F5","slot":0},
           "curve":{"type":"sketch","sketch":"F4","segment":"c4[c3,c1]"}},
 "angle":0.7853981633974483,"port_mode":"double","fixed":"stationary"}
```

| Field | Meaning |
|---|---|
| `body` | The stationary sheet body. |
| `moving_body` | The moving sheet body; omitted: `body`. |
| `stationary`, `moving` | The two straight boundaries, in the boundary form `{panel, curve}` (with `piece`, `range`, `at` where needed), as `sheet_reference` answers a picked edge. |
| `angle` | The signed bend angle, nonzero and at most 180 degrees (`sheet bend angle must be nonzero and at most 180 degrees`); a double bend's at most 90 degrees. |
| `port_mode` | `virtual_sharp`, `tangent_ports` or `double`; omitted: resolved from the two bodies and saved. |
| `radius` | Overrides the rules' inside radius. |
| `relief` | A bend relief as a flange takes it, `slit` (Tear) included; it cuts nothing, as no end of a Bend's bend lies inside material. |
| `allowance` | The bend's own allowance in place of the rules': any of the [allowance methods](../topics/sheet-process-profiles.md#allowance-methods), its slots under `allowance.`; a `crease_table` without rows picks the rules' rows in its own `direction` (and `flute`) ([A fold's own allowance](../topics/sheet-process-profiles.md#a-folds-own-allowance)). |
| `fixed` | Double bend only: the boundary whose panel stays whole, `stationary` (default) or `moving`. |
| `shape` | Double bend only: `angle` (default), `fix_edges`, `degrees_45`, `degrees_90`, `full_radius`. |
| `extend` | Double bend only: `aligned` or `perpendicular`, for boundaries of different spans. |

`fixed`, `shape` and `extend` are refused without `port_mode` `double` (`… Extend is chosen only for a double bend`).

**One body, `virtual_sharp`.** The bend inserts the finite allowance strip at a full shared coplanar seam and moves the unique detachable branch.

**Separate bodies, `tangent_ports`.** Their already placed full-span ports must agree with the requested radius, angle and material sides. Both bodies must have the same owner and the same rules reference. Success keeps the stationary body's id and consumes the moving body once; a failure keeps both. Graph cycles, another path to the stationary domain, incompatible ports or too little material fail. A Bend whose moving panel an earlier bend already joins to the stationary panel (both halves of one bend) is refused naming that earlier feature, as Fold refuses it ([sheet_fold](../topics/feature-definitions.md#sheet_fold)).

#### Bend: double bend

Port mode `double` joins two parallel panels of separate bodies by a jog: two opposite bends of `|angle|` each (more than 0, at most 90 degrees, inside radius `radius` or the rules') and a straight panel between them. The two straight boundaries face each other (their panels' material on either side, outward directions opposite), and their panels lie in parallel planes `h` apart. The first bend starts on the `fixed` boundary, whose panel keeps all its material, and turns towards the other panel's plane. With the middle radius `rm = r + t/2` the straight between the bends is `(h - 2 rm (1 - cos angle)) / sin angle` long and the second bend ends `2 rm sin angle + straight cos angle` from the fixed boundary, where the other panel is cut back to (through the bends seamed to it along the cut, developed, as a flange's trim does).

The shapes (`shape`):

- `angle` (the default): two bends of the bend's `angle` and a straight between them; the panel that is not whole is cut back to where the second bend ends. A typed `angle` that leaves no straight is refused.
- `fix_edges`: both boundaries stay where they are and neither panel is cut back; the two bends' angle follows from how far apart the boundaries are, `h` across the panels and `g` along them: the straight between the bends is a common tangent of their middle circles through the point halfway between the boundaries, `(h/2 - rm) cos a - (g/2) sin a = -rm` (`fixed_edges_angle`). Refused when no angle of more than 0 and at most 90 degrees with a straight of no negative length solves it (`… no double bend of at most 90 degrees reaches from one to the other …`).
- `degrees_45`, `degrees_90`: two bends of 45 or 90 degrees, `angle` not used.
- `full_radius`: two bends of 90 degrees with no straight between them, their inside radius `(h - t) / 2` (the bend's own `radius` not used); refused when the faces lie no more than the thickness apart.

A shape other than `angle` whose bends rise the whole distance leaves no straight: the second bend then starts at the first one's moving tangent line, as a hem's next bend does (no jog panel). `shape` is left out of a saved definition when not used.

A moving body whose front surface lies on the other side of the stationary body's takes the stationary body's front and back (its charts keep their material coordinates); such a moving body with bends of its own is refused. The jog's panel is `{feature, slot 0}`, its bends slots 0 and 1 of the feature. Unfold, Refold and the Flat Pattern develop the jog like any other bends.

Refused: a straight that would be zero or negative (the panels too close for the bends), a second bend ending short of the other panel, panels in one plane, and a jog between panels of one body (it would close a loop of material, which the sheet model does not develop).

#### Bend: Extend of a double bend

The two boundaries of a double bend cover the same interval along the bend, or, with `extend`, different but overlapping ones. Without `extend`, different spans are refused (`The two edges of the double bend cover different lengths along the bend. Choose Extend Aligned or Perpendicular …`); boundaries that do not overlap are refused with or without it (`… do not lie side by side along the bend …`). Boundaries of the same span build the same with `extend` or without it.

With `extend`, at each end of the span (from the lower of the two boundaries' starts to the higher of their ends) the face whose boundary falls short is extended in its own plane to that end, so that both bends run over the whole span. Each face may fall short at one end and the other face at the other.

- **The extension** at an end runs from the span's end on the boundary's line to the boundary's end, along the face's own side there, and back along an added side from the span's end. The face's side there must be straight; a curved side, a side a bend or another domain is joined to, or a face that goes on along the bend line past its boundary's end is refused in words. `perpendicular`: the added side at right angles to the face's boundary. `aligned`: parallel to the side of the face that reaches that end (its side at that end of its boundary, straight and running away from the bend; else refused, `Extend Aligned follows the side of the longer face … choose Perpendicular.`). The added side runs as deep as the face's own side reaches back from the boundary and is closed across to it there; where the two sides meet sooner, the extension ends at their crossing (a triangle).
- **One sheet**: each extension is united with the face's chart through the thickness (`trim` `union`; its curves are the feature's generated curves 60 to 63 and 64 to 67 on the fixed face, 70 to 73 and 74 to 77 on the cut face), after a check that it does not run into other material of the face's body (the kernel's interference query, as Extend's strip). The pieces then on the bend line are joined into one edge, the generated curve 68 (fixed face) or 78 (cut face), whose lineage keeps the pieces it replaces as aliases; the bend's seam takes it as one port. Unfold, Refold and the Flat Pattern develop the added material with the rest.
- **Order**: the fixed face is extended before the bends are built on it; the face that is cut back (shapes `angle`, `degrees_45`, `degrees_90`, `full_radius`) is cut first and extended at its cut boundary, where the second bend ends (with `fix_edges`, at its edge).
- The extension is recomputed with the faces: a face made wider or narrower along the bend moves the span, and the extension follows.

#### Bend: in the application and tests

The Bend panel's **Extend** row: app/COMMANDS.md.
