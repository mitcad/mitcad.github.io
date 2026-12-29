# `thread_profile`

Gives the major, minor and pitch diameters calculated for a custom thread's profile from its major diameter, pitch and basis, on a shaft or in a hole.

A query of [A custom thread's own profile diameters](../topics/a-custom-threads-own-profile-diameters.md). Asked as `{"query": "thread_profile", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "basis": "trapezoidal",
  "major": 20,
  "pitch": 4,
  "query": "thread_profile"
}
```

## Refusals and errors

- Without `diameters` the calculated profile still needs its core: the same size at 20 mm is refused ("... is too coarse for its diameter of 20 mm: the 60-degree profile leaves no core ...").

## In the reference

A modelled custom thread has two sets of diameters. `custom.major` and `custom.pitch` are its size: its name, its callouts and its axial pitch. `diameters` is the profile that is cut (its minor diameter, its major one and the pitch diameter between them), calculated from the size when left out. A thread that gives them needs no calculated profile, so a pitch too coarse for one is no fault there: one turn of 30 mm over a rod 20 mm across with a root of 10 mm is

```json
{"cmd": "add_feature", "def": {"type": "thread",
  "faces": [{"body": "F2.b0", "face": "F2:side0"}],
  "thread": {"standard": "custom"},
  "custom": {"designation": "M20x30", "major": 20, "pitch": 30},
  "diameters": {"major": 20, "minor": 10, "pitch": 15}, "modeled": true}}
```

and `custom.major` 35 cuts the same solid. The checks of such a thread:

- every size finite and greater than zero, and the diameters growing from the minor to the pitch to the major one;
- the flanks, half a pitch wide at the pitch diameter and at the basis's angle, reach the major and the minor diameter before they meet ("the thread's flanks meet before its major diameter: ...");
- the clearances leave the given profile its core and its crests;
- the fit warning compares the face with the given diameters, and a `shell` keeps clear of the given root.

Without `diameters` the calculated profile still needs its core: the same size at 20 mm is refused ("... is too coarse for its diameter of 20 mm: the 60-degree profile leaves no core ..."). The default end chamfer of a custom thread goes past the root that is cut, the given one where there is one. A root so near the axis that nothing of the shaft's end would be left asks for a `chamfer_diameter`.

**The `threads` query** lists the size's `major_diameter`, `minor_diameter`, `pitch_diameter` and `pitch` as before, the middle two null where the size's calculated profile has no core. A thread feature that gives its diameters also has

```json
"profile": {"major_diameter": 20, "minor_diameter": 10, "pitch_diameter": 15}
```

so that the basic size and the geometry stay apart. Where `minor_diameter` is null, the view's cosmetic rings and the drawing's thread lines take the profile's.

**The `thread_profile` query** (`major` and `pitch` in mm; `basis` as a custom thread's, ISO metric when left out; `internal`, false when left out) gives the calculated profile of a custom size: `major_diameter`, `minor_diameter` and `pitch_diameter`, the last two null where the pitch leaves no core. The Thread panel starts a profile of its own from them.

**The `thread_chamfer` query** takes the optional `diameters` (`major`, `minor` and `pitch`, mm) for `custom`: the default chamfer goes past that profile's root.
