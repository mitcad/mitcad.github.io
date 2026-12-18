# Motion study keys for a flexible occurrence

A key of a motion study may name `occurrence`: a flexible occurrence whose component's joints (or those of a flexible occurrence nested in it) the key's joint is one of, as `drive_joint` with `occurrence` takes it.

```json
{"cmd": "add_joint", "kind": "rigid", "flip": true,
 "a": {"occurrence": "Rod clevis:1", "geometry": "F31"}, "b": {"occurrence": "Cylinder:1/Rod:1", "geometry": "F27"}}
{"cmd": "add_motion_study", "name": "Out", "steps": 10,
 "keys": [{"joint": "Rod stroke", "occurrence": "Cylinder:1", "motion": "tz", "points": [[0, 0], [10, 80]]}]}
```

- The key moves the joint for that occurrence alone: playing the study (`play_study` and its preview) drives the occurrence's own position of the motion, held within the joint's limits (the options' limit of a linked design), as Drive Joint in the occurrence does, and stops at the first contact of a contact set. The `study_placements` of an animated export are worked out with those values too, but the export moves only the occurrences the root places, not the parts inside a flexible occurrence.
- The design file keeps it as the key's `occurrence` (left out without one). `add_motion_study`, `edit_motion_study`, `set_study_key` and `remove_study_key` take it (`set_study_key` without a `value` keys where the joint is for the occurrence); `motion_studies` gives it with `occurrence_name`, `study_values` and `play_study` give the values of such keys under `flexible` (per occurrence uid, joint uid and motion).
- A key for an occurrence that is not flexible is refused (`Study1: Cylinder:1 is not flexible: make it Flexible to key Rod stroke in it alone`), as one of a joint that does not move inside it; the key goes with its occurrence when the occurrence is deleted, and playing a study whose occurrence was made rigid is refused in words. A key without `occurrence` of a joint in a read-only linked design cannot be played (`... is linked from ...`).

The Motion Study window keys such joints in their flexible occurrences too (app/COMMANDS.md, "The Motion Study window's keys of flexible occurrences").
