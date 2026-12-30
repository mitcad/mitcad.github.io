# 100 % infill and its patterns

At 100 % the sparse infill is solid, and a slicer lays it only in a pattern it can also lay a top surface in: `rectilinear`, `alignedrectilinear`, `concentric`, `hilbertcurve`, `archimedeanchords` and `octagramspiral`. With another it asks to change the pattern or refuses the print. The rule holds for every `dialect` but `cura`.

```json
"full_infill": {"density": "fill_density",
                "choices": ["rectilinear", "alignedrectilinear", "concentric",
                            "hilbertcurve", "archimedeanchords", "octagramspiral"],
                "stand_in": "rectilinear",
                "dialects": ["bambu_studio", "orcaslicer", "qidi_studio", "prusaslicer"]}
```

- **Nothing is changed by itself.** `set_property`, `edit_print_profile` and the rest set what they are given, and a design that has such a pair keeps it. (The application's fields set `stand_in` with 100 %, in one undo step.)
- **`set_property`** of `fill_density`, `fill_pattern` or `profile` in `Print Process` answers with `warnings` when bodies that take one of the two from that owner then print 100 % in a pattern that does not work, or in none that is set: one line per case, the bodies' names first. The slicer is the design's: the one its printer is a preset of, else Bambu Studio.
- **The 3MF export** with a `dialect` held to the rule, so also Send to Slicer, gives the same in its `warnings`, for the bodies it writes.
- An [Infill Zone](../topics/infill-zones-infill_zones.md) of 100 % prints in its body's pattern and is warned of the same way.

```json
{"cmd": "set_property", "owner": "F1.b0", "set": "Print Process", "key": "fill_density", "value": 100}
```

```json
{"warnings": ["Body1: the sparse infill pattern Gyroid does not work at 100 % infill, and the slicer may refuse the print: choose Rectilinear or another pattern that works at 100 %, or set a lower density"]}
```

## Slicer keys of several processes

A profile or a level may keep a slicer's own keys, which MitCad has no setting for (`slicer`, by the slicer's id). A 3MF of `export` for Bambu Studio, OrcaSlicer, QIDI Studio or PrusaSlicer has them once, in the project's settings, as the first body has them. They are not written on an object or a part: MitCad does not know from where the slicer reads such a key, and a slicer drops one in the wrong place without a message.

When another body of the file has such a key with another value, or has one that the first body has not, one warning has all those keys, in `warnings` and `warning_keys`: `acme_seam_style: the bodies' print settings keep different values that MitCad has no setting for, and the project gets one of each for all its bodies: …`. Bodies are compared, not filament slots, so two bodies of one material count too. A body without a key that the first has is no reason for a warning: it loses no value of its own. Nor are the printers and processes that a preset is for (`compatible_printers` and the like). The mapping of the filaments to the extruders (`filament_map_mode`) that the first body does not have is the others', when they agree. Bodies on separate plates keep their values with `"plates": "file_per_plate"`.
