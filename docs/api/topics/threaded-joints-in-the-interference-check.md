# Threaded joints in the interference check

A tapped hole is bored at its thread's basic minor diameter, and a rod with a cosmetic thread keeps its major diameter, so a screw in its hole overlaps it by design, in the ring between the two diameters. One of the two threads may be modelled: its teeth lie in the same ring. The `interference` query recognises such threads and tells what of a pair's overlap they make, what is left of it, and where two threads do not fit each other. `"threads": false` leaves it out: the answer then has the fields and values it had before.

```json
{"query": "interference"}
{"bodies": 2, "pairs": [{"a": "F1.b0", "b": "F3.b0", "names": ["Body1", "Body2"],
  "volume": 117.178, "excused_volume": 117.178, "remaining_volume": 0, "kind": "thread",
  "threads": [{"status": "matching",
    "external": {"side": "b", "body": "F3.b0", "name": "Thread1", "designation": "M10x1.5",
      "class": "6g", "text": "M10x1.5", "text_with_class": "M10x1.5 6g", "basis": "iso_metric",
      "major_diameter": 10, "pitch": 1.5, "starts": 1, "right_handed": true, "modeled": false},
    "internal": {"side": "a", "body": "F1.b0", "designation": "M10x1.5", "class": "6H", "…": "…"}}]}]}
```

| Field of a pair | Value |
|---|---|
| `volume` | the whole overlap, as without the recognition, mm³ |
| `excused_volume`, `remaining_volume` | what of it lies in the rings of matching threads, and what is left; they add up to `volume` |
| `kind` | `thread_mismatch` when two of its threads differ, else `solid` when more than `min_volume` is left, else `thread`: a threaded joint and no interference |
| `threads` | the pairs of threads that mate, each with its `external` and `internal` thread, its `status`, `differs` (`mismatching`) or `explanation` (`unsupported`); left out without any |
| `diagnostics` | in words, why threads of the two bodies could not be compared or taken off the overlap; left out without any |

- **Which threads mate.** An external and an internal thread, at least one of them cosmetic, whose axes are one line within 0.01 mm along the span they share and 0.001 rad, either way along it, and whose threaded spans share some of it. Others are no joint: the pair is an ordinary interference. So is a pair of two modelled threads, whose overlap is their geometry's.
- **`matching`**: the same profile basis, major diameter, pitch, starts and hand, sizes within 0.001 mm. A taper `R` and a parallel `G` pipe thread match a parallel `Rp` of their size. The resolved thread counts, not its designation, so a custom thread matches a standard one of its size, and two custom threads of one name may differ. Tolerance classes are shown, never compared; fit, engagement and strength are not assessed. A modelled thread (`"modeled": true`) is compared by its size too: its clearance and its turn about the axis change nothing, and a mirrored copy counts with its original's hand.
- **`mismatching`**: `differs` names the parameters (`profile`, `major_diameter`, `pitch`, `starts`, `hand`). Nothing is excused for such threads.
- **`unsupported`**: a thread whose profile is not known, and a modelled thread whose own `diameters` leave more material than its size's basic profile (one of them more than 0.001 mm larger on an external thread, smaller on an internal one). Nothing is excused for them. A difference in size is still told as `mismatching` for the second.
- **What is excused.** The ring from the internal minor to the external major diameter over the range both threads cover (of a tapering pipe thread, from its cone's narrowest to its widest), and nothing else: a plain part of the rod, a hole's end past its thread, a fade and a rod's core in the hole's floor stay. The ring is taken off the overlap found, so what is excused is part of both bodies.
- **Cones at a thread's end** count with the thread, on either of the two: one that adjoins the end of its span on the same axis and opens away from it, a hole's countersink or a shaft's chamfer. All of a chamfer counts that the Thread feature itself made; of any other cone, whatever feature made it, the part within one pitch of where it meets the thread's face. A thread that ends before the cone does not reach it. On a modelled thread the cone counts only as far as the grooves run into it: not at all with `"ends": "flat"`, and less than a pitch where material stopped them. At the ends of a tapering thread no cone counts.
- **Copies of a thread.** A Thread feature's thread is on every copy of its face made after it that the `threads` query lists: a pattern's, a mirror's, a Move with Copy's and a Derive's, so on the mirrored component of a threaded part with no plane of symmetry too. A copy made before the thread has none: its overlap is an ordinary interference. A modelled thread counts on a mirror's or a pattern's copy too, which the `threads` query does not list.
- **Bodies elsewhere.** A linked design's bodies keep their threads in the record of where they come from ([Linked designs](../topics/faces-of-a-linked-design-followed-when-it-is-read-again.md)), so a linked part, nested or turned, answers as its copy. A part made with options answers for its row and values. A tapering thread is known there by its cone, which takes the place of the face it was cut from. A link saved before the record, or before it told of modelled threads, takes it when its unchanged file is next read.
- **Copies of a linked body**, or of a part made with options, have its threads as the body has them, modelled and tapering ones and cones at their ends too: on a body of their own, on one the copy was joined to, and on a copy of a copy. Each is followed on the copy, so one cut shorter has what is left of its thread. A mirrored copy keeps the thread's hand. A copy that a Thread feature threads itself has that thread instead.
- **When it cannot tell**, nothing is excused and `diagnostics` says why: a thread that failed or whose face is gone (on a copy of a linked body too), a linked design whose threads are not known, a scaled body or a scaled copy of a linked one, a modelled thread that a pattern made at another size or that cannot be measured, or an overlap that cannot be split reliably. What concerns a modelled thread is told only where the other body has a cosmetic one. Where only the grooves' way into a cone is not known, the rest is excused and the cone's part stays with a note.

The text answer lists the threaded joints after the interferences. The `analysis_shape` request `interference` with `"threads": true` gives what is left of the overlap where part of it is excused, else all of it.
