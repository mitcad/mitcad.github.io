# Simulation studies: bolts found on the design

`find_simulation_bolts` proposes a bolt body for each study body that is a bolt and passes through two of the study's other bodies; the user keeps, edits or suppresses each as a contact found by `find_simulation_contacts`.

```json
{"cmd": "find_simulation_bolts", "name": "Joint"}
→ {"bolts": [{"name": "Bolt1", "bolt": "body", "body": "F4.b0",
              "section": {"origin": [0, 0, -4], "direction": [0, 0, 1]},
              "preload": "force", "force": 6354, "automatic": true,
              "nominal": {"source": "library", "designation": "M5x20",
                          "diameter": 5, "length": 20, "pitch": 0.8}}]}
```

- **What is a bolt.** A study body that is either
  - an inserted library fastener (a component from a library, linked or copied, or a BUILD part) whose size names a nominal diameter and length: the first word `M<d>x<l>` (or `M<d>x<pitch>x<l>`) of its row or designation (`M5x20`, `M10x20 DIN 933`, `ISO 4762 M5x16`); its pitch the size's, or the ISO coarse pitch of the diameter; its shank the longest outer cylindrical face of the nominal diameter (within 2 %). A nut's or a washer's size (`M5`) names no length: they are clamped parts, never bolts; or
  - a body with a modelled external thread (a `thread` feature with `modeled`, at the marker, that worked): its size the thread's (a custom thread's of its values), in a body scaled after it [the one it has there](../topics/the-thread-of-a-body-scaled-after-it.md), its shank the threaded face as it was before the thread, moved and scaled with the body since. The thread may have been cut on another body that a `combine` or another feature joined to this one since (a threaded shank joined to its head), a tool of another component then where the join read it, or the body or the shank may be a copy (a pattern's, a mirror's, a copying `move`'s, a `derive`'s): the shank has the moves and scales of each body while it was on it. Of a body with several threads, the first whose shank passes through two bodies makes the bolt. A body that a threaded shank was cut out of is none. A cosmetic thread alone makes no bolt. A library fastener is taken before a thread on the same body.
- **Through two bodies.** The shank must pass through holes of at least two other study bodies: the parts it clamps, a nut or a tapped body among them. A body surrounds the shank where four lines parallel to the bolt's axis, 1.4 shank radii off it on either side, all run inside it while the axis itself does not, over at least a twentieth of the diameter along the shank. A clearance hole up to 1.2 d across, a tapped hole and a nut's hole are all seen so; the part of a counterbore wider than the lines is not. The same lines on the bolt find its head (where it is wider than its shank); a body where the head is overlaps the bolt and is not clamped there.
- **The section** (`section` of the bolt, given): across the shank, in the middle of the clamped body nearest the head (the part under the head, away from the nut or the tapped body), its `direction` along the axis toward the head; a bolt without a head (a stud) in the middle of everything it passes through.
- **The proposed preload** (`"preload": "force"`): 70 % of the yield strength of a property class 8.8 bolt (640 MPa, ISO 898-1) over its tensile stress area `π/4 (d − 0.938194 P)²`, to the newton (M5: 6354 N, M8: 16401 N). It is a starting value: give the bolt's own class and tightening.
- **The rows.** A found bolt has `automatic: true` and its `nominal` size: `source` (`library` or `thread`), `designation` (a library fastener's `M5x20`, a thread's own, `M8x1.25`), `diameter` and `pitch` (mm), a library fastener's `length` (mm). A fresh finding updates an automatic bolt on the same body (its section and size; its name, preload and suppression stay) and drops one found no more; bolts added by hand stay, and a body that has one is not proposed again. New bolts are named `Bolt<n>`. `add_simulation_study` and `edit_simulation_study` take `automatic` and `nominal` in the rows as they are given back; a `nominal` without a positive diameter or pitch, or with a length that is not positive, is refused (`Joint: bolt Bolt1: its nominal size needs a positive diameter and pitch`).
- **Not done here.** The bodies are taken as the study meshes them, placed in the design by their occurrences ([Simulation studies: bodies where their occurrences place them](../topics/simulation-studies-bodies-where-their-occurrences-place-them.md)): a library fastener is found where it is inserted. The contacts are left as they are: the touching faces under the head and between the plates are bonded when found; make them separating or friction for the preload to clamp.

| Command | Fields | Result |
|---|---|---|
| `find_simulation_bolts` | `name` (the study) | `bolts`: the study's bolts after the finding; undo step `Edit Joint` (none when nothing changes) |

| Extends | Fields | Result |
|---|---|---|
| `add_simulation_study`, `edit_simulation_study` | a bolt row also `automatic` and `nominal` | as before |
