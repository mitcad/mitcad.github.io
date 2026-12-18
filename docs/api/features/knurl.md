# `knurl`

`knurl` (Solid › Modify › Knurl, app/COMMANDS.md "Knurl"): a knurled band of DIN 82 / ISO 13444 on cylindrical faces, modelled into the geometry.

A feature definition of type `knurl` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Knurls](../topics/knurls.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `faces` |  |  |  |  | cylindrical faces on the outside of their bodies (`{body, face}`), one or more, of one body or several; a hole's wall and a face that is not cylindrical are refused. |
| `form` | value | ° |  |  | `straight` (RAA, grooves along the axis), `diagonal_left` (RBL) and `diagonal_right` (RBR, grooves winding as a left-hand or right-hand thread's, at 30 degrees to the axis), `crossed_raised` (RGE:… |
| `pitch` | value | mm |  |  | across the grooves on the face, a length above 0 (the standard's series 0.5, 0.6, 0.8, 1.0, 1.2, 1.6 mm, or any other). |
| `length`, `offset`, `location` |  |  |  | no | (`high_end`, the default, or `low_end`): a band of each face as a thread's part, `length` from `offset` measured from the end the axis of the face's cylinder points to, or the other; without `length` the whole face. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "faces": [
      {
        "body": "F1.b0",
        "face": "F1:side0"
      }
    ],
    "form": "crossed_raised",
    "length": "10 mm",
    "location": "low_end",
    "offset": "5 mm",
    "pitch": "1 mm",
    "type": "knurl"
  }
}
```

## In the reference

`knurl` (Solid › Modify › Knurl, app/COMMANDS.md "Knurl"): a knurled band of DIN 82 / ISO 13444 on cylindrical faces, modelled into the geometry.

```json
{"type": "knurl", "faces": [{"body": "F1.b0", "face": "F1:side0"}],
 "form": "crossed_raised", "pitch": "1 mm", "length": "10 mm", "offset": "5 mm",
 "location": "low_end"}
```

- `faces`: cylindrical faces on the outside of their bodies (`{body, face}`), one or more, of one body or several; a hole's wall and a face that is not cylindrical are refused.
- `form`: `straight` (RAA, grooves along the axis), `diagonal_left` (RBL) and `diagonal_right` (RBR, grooves winding as a left-hand or right-hand thread's, at 30 degrees to the axis), `crossed_raised` (RGE: both diagonal sets, raised points) and `crossed_sunken` (RGV: sunken points).
- `pitch`: across the grooves on the face, a length above 0 (the standard's series 0.5, 0.6, 0.8, 1.0, 1.2, 1.6 mm, or any other). The grooves round a face of diameter D number round(π D cos β / pitch) (β the grooves' angle to the axis), at least 6 and at most 2000 (`knurl_size`; "the pitch is too coarse for the face: fewer than 6 teeth fit round it"); the pitch they give is π D cos β / N. A remark of the feature says so per face: `54 teeth close round the face, 1.0077 mm apart across the grooves`.
- The profile: developed onto the face, each groove is a 90-degree V with a sharp root, 0.45 × that pitch deep; each tooth keeps a flat on the face's own cylinder a tenth of the pitch wide. Crossed forms keep where both sets leave material (RGE) or where either does (RGV).
- `length`, `offset`, `location` (`high_end`, the default, or `low_end`): a band of each face as a thread's part, `length` from `offset` measured from the end the axis of the face's cylinder points to, or the other; without `length` the whole face. A band past the face's end is refused ("the knurl runs past the end of the face").

The kernel builds each face's band at once over the developed face: the faces of one column of teeth (straight lines in the face's parameters; the teeth's flats exact pieces of the face's cylinder, the flanks within 1e-7 mm of their screw surfaces), the other columns the same surfaces and curves turned round the axis, every edge made once and shared by its two faces (no sewing). The ring of material under the band (from 1.5 × the depth below the face) is cut out of the body. Where each end of the band meets one flat face across the axis (the body ends with the band, or a shoulder wider than the knurl), the knurled body is built at once: that face takes the knurled surface's rim in place of the ring's circle, nothing is glued. Elsewhere (a band that ends inside the face, whose teeth's tops meet the face's cylinder going on) the knurled band, closed by planar ends and a core cylinder, is glued in the ring's place. A crossed knurl's cells are placed along the axis so that no corner lies near a band's end (no slivers). Material under the face that is not whole all round the band (a flat, a cross hole, a wall thinner than the knurl is deep) is refused. The bodies keep their ids; the knurl's faces are `<feature>:knurl(<face>)#k`, the grooves' end walls `<feature>:knurl_end_low(<face>)` and `<feature>:knurl_end_high(<face>)`. The feature's tool (the preview) is the knurled bands.
