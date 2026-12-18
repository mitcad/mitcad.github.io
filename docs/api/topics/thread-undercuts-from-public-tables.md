# Thread undercuts from public tables

`undercut` (optional) on a thread feature, or on a hole's `thread`: a groove at an end of the thread, so that a die or a tap can cut the thread up to there. It is cut into the geometry for a modelled and a cosmetic thread alike, after the thread; its faces are named `<feature>:thread_undercut(<face>)`, and drawings show it as any other geometry. Its dimensions come from the row for the thread's pitch of a published table:

- an external thread: ISO 4755:1983 (thread undercuts for external metric ISO threads; one form), as the Indian Standard IS 1369 (Part 2):1993 reproduces it unchanged, freely available from Public.Resource.Org (<https://law.resource.org/pub/in/bis/S01/is.1369.2.1993.pdf>);
- an internal thread (a blind tapped hole's recess): IS 1369 (Part 3):1995, Table 1, from the same place (<https://law.resource.org/pub/in/bis/S01/is.1369.3.1995.pdf>), forms C (`normal`) and D (`short`).

Fields, each optional:

- `form`: `normal` (the default) or `short` (a hole's form D only: `the short undercut is for tapped holes: an external thread's undercut has one form`).
- `width`: the groove's whole width along the axis, its transition included (the tables' g2 max: 3 mm for M6x1, 7.8 mm for an M10 hole's form C, 5.6 mm for form D).
- `diameter`: the bottom's diameter (dg: d − 1.6 = 4.4 mm for M6x1, d + 0.5 = 10.5 mm for M10).
- `radius`: the rounding of the bottom's corner at the groove's far end (r: 0.6 mm for M6x1, 0.8 mm for M10).
- `angle`: the transition's angle to the axis on the thread's side, 30 degrees (the tables' minimum).
- `ends`: `end` (the default), `start` or `both`, measured as a fade's: the start is the end `location` names; on a hole's thread from the hole's start, so that `end` is the thread's deep end.

A value left out follows the table and the size (a size change changes it); a value given is kept. A pitch the tables have no row for needs `width`, `diameter` and `radius` (`the undercut table has no row for this thread's pitch: …`). Only for a straight metric thread (ISO metric or custom; `the undercut tables are for metric threads`; `a tapered taper pipe thread has no undercut`), and not at an end that fades (`an end of a thread has a fade or an undercut, not both`).

Where it lies: where the thread's part ends inside the face, the groove lies past that end, `width` long, and the face must go on that far (`the thread's undercut runs past the end of the face: narrow the undercut or shorten the thread`; a hole's says `wall`); where the part reaches the face's end (a thread over the whole face up to a shoulder, a tapped hole's full wall to its bottom) the groove takes the face's last `width` there, the thread running into it, and the thread must be longer than the groove (`the thread's undercut is wider than the thread is long: …`). Across the axis: from the face (or a modelled thread's crest, where that lies further into the material) at the thread's side, the transition at `angle` to `diameter`, the bottom to the far end, the corner there rounded by `radius`, and a wall back to the face. An undercut takes the place of Chamfer Ends' run-out at its end. Threads and holes without `undercut` (all saved before) are unchanged.

The `thread_undercut` query gives a size's row for the panels:

| Query | Fields | Result |
|---|---|---|
| `thread_undercut` | `designation`, `standard` (`iso_metric` when left out), `internal` (false when left out), `form` (`normal` when left out); for `custom` `major` and `pitch` instead of `designation` | the size's undercut from the tables: `width`, `diameter`, `radius`, `clear_width` (g1 min, mm) and `angle` (30, degrees to the axis); refused for a pitch or form the tables have no row for |
