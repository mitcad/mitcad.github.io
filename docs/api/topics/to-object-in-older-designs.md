# To Object in older designs

The two differ where the extrusion is set to go away from the object (after `flip`) and the offset is longer than the way back: from a sketch at z = -52.4 facing down, up to a face at z = -15 with offset 46, it used to end at z = -61, 8.6 below the sketch, and a new one ends at z = 31, with `flip` or without.

A one-sided `extrude` of a planar body face (`profile_face`) never turned round then: up to a plane 10 behind the face with `offset` 15 it ended 5 in front of the face, and a new one ends 25 behind it. With an `offset` not longer than the way to the object it fails, as it did (`the target lies behind the start of the sweep`), until `flip` sends it into the material.

`direction_by_offset` (optional, `true` or left out): the extrusion goes the older way. It stays through edits that leave it out, saves, copies and scripts; `false` in an `edit_feature` takes it off. With it `flip` turns an extrusion whose offset is longer than the way back: the one above then ends at z = 31.

The design file lists these extrusions (`directions_by_offset`, `["F147"]`; an empty list when none is one). A design without the list that was saved last by 0.97, or by a program that writes no statistics (`mitcad-cli`), can hold extrusions of either time. One in it goes the way a new one does, unless a sketch on its end face was placed where only the older way ends: less than the offset ahead of the start. (Of a body face's extrusion the sketch does not tell it.)

```json
{"type": "extrude", "profiles": [{"sketch": "F3", "region": "r{c2}"}],
 "extent": {"type": "to_object", "offset": 46,
            "object": {"type": "face", "body": "F2.b0", "face": "F2:end(r{c1})"}},
 "operation": "join", "direction_by_offset": true}
```
