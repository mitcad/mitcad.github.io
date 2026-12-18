# Custom threads with a basis, a designation and a class

A custom thread (`thread.standard` `custom`) of a `thread` feature or a tapped `hole` may name the standard it is based on and a designation in its `custom` size, and a class in its `thread`:

```json
{"type": "thread", "faces": [{"body": "F2.b0", "face": "F2:side(c1)"}],
 "thread": {"standard": "custom", "class": "6h", "right_handed": false},
 "custom": {"major": 10, "pitch": 0.5, "designation": "M10x0.5"},
 "modeled": true}
{"type": "thread", "faces": [{"body": "F2.b0", "face": "F2:side(c1)"}],
 "thread": {"standard": "custom"},
 "custom": {"major": 20.32, "pitch": "25.4 mm / 36", "basis": "whitworth",
            "designation": "RMS 0.8 in - 36"},
 "modeled": true, "rounded": true}
```

- `custom.basis`: `iso_metric` (the default, left out of a saved design), `unified`, `whitworth` or `trapezoidal`. The thread takes that standard's formulas at its own `major` and `pitch`, its flank angle (30, 27.5 or 15 degrees), a trapezoidal basis's crest clearance once (a custom Tr12x3 is cut as the table's Tr12x3) and a Whitworth basis's `rounded` (Rounded Crests and Roots, a Thread feature's only, as for a Whitworth size). Any other value is refused. The ISO metric basis is the 60-degree profile custom threads always had. The size is never looked up by its designation.
- `custom.designation`: literal text naming the base size, without class, hand, lead or starts; outer spaces are taken off by the command, line breaks and other control characters are refused, at most 128 characters, case kept. Nothing is read from it. Left out (empty), the thread is named `<major>x<pitch>` (`10x0.5`) as before.
- `thread.class`: none, or one of the basis's classes (`thread_sizes`). It is checked as a table size's: a tapped hole refuses an external class (`class 6g is for external threads; use 6H for a hole`) and changes nothing; a Thread on a shaft with an internal one fails with the same words for its side; a class of another standard is refused (`unknown Unified thread class 6g`). It is a label: no geometry changes with it.
- A tapped hole's bore is the basis's basic minor diameter. Designs saved before keep their custom threads as they were: ISO metric, no designation, no class; opening and saving adds none.

Texts: the thread's designation (its own, else `10x0.5`) replaces the numerical one in the `threads` query's `designation`, in hole callouts (`M10x0.5 - 6H LH`, `10x0.5 - 6H` without a designation) and in the drawings' hole tables and thread texts that take it from there. The `threads` query lists a custom thread's `basis` and `pitch_diameter` too. CAM keeps writing a custom tapped hole by its values (`10x0.5`); it takes the basis's diameters.

`thread_chamfer` and `thread_undercut` take a custom thread's `basis` beside its `major` and `pitch` (ISO metric when left out).
