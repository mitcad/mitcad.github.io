# Material and process notes

: two kinds of [annotation](../topics/annotations.md) whose text is written from the body they point at, for the application's Make tab.

An annotation of the `kind` `material` (a **material note**, `name` `Material1`, …) or `process_note` (a **process note**, `ProcessNote1`, …) points at a body: its `a` is a body with an optional face, edge or vertex (with `at` where it was clicked, as a note's). It is a leader as a note is (no value, format, tolerance or text of its own), stored and listed as the other annotations, edited and deleted by the same commands; no feature control frame stands under it. `add_annotation` needs its `kind`; a pick that is no body's (a datum) is refused (`a material note points at a body`, `a process note points at a body`), and so is a `text` (`a material has no text of its own`).

Its `label` is `{"text": …, "lines": […]}`, worked out whenever the annotations are asked for, so that it follows the design:

- A material note: the name of the material the body is made of, as `body_material` gives it (its own, else its component's default along the pick's `occurrence`, else the root's): `["PLA"]`.
- A process note: `Printer: <profile>` and `Process: <profile>`, the printer and process profiles the body prints with (the nearest level's choice, `Slicer default` when none chose one), then each printer or process value set on the body, its occurrences or its components rather than taken from a profile, as `print_settings` gives it, in the key map's order: `["Printer: Bench", "Process: Standard", "Walls: 5"]`.

A pick whose body is gone makes it broken (`a pick is not there: …`), as any annotation. Its `drawing` is a note's; on a face its leader ends in a dot.
