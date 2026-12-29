# Joints and motion studies checked for collisions

Whether bodies run into each other, or come closer than wanted, while a joint goes over its range or a motion study over its steps is asked with the `interference` query's `motion` ([Interference over a motion](../topics/interference-over-a-motion.md)), which also tells a clear motion's least clearance. `motion_pose` gives where one position of the motion puts the occurrences; `play_study` and `drive_joint` keep it. The motion is the playback's (motion links, constraints and flexible occurrences follow), but it goes on through the contacts of contact sets. `assembly_path` ([Assembly paths](../topics/assembly-paths.md)) stays for a body on its way into place.

```json
{"query": "interference", "motion": {"joint": "Hinge", "motion": "rz", "from": 0, "to": "90 deg"}, "clearance": 0.5}
{"query": "motion_pose", "motion": {"study": "Study1"}, "at": 12.5}
```
