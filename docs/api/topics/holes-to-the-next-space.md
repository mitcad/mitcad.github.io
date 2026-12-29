# Holes to the next space

A hole with the extent `{"type": "to_next"}` (Extents: **To Next** in the Hole panel) goes through the first material along its axis and ends in the space behind it: in a bore that crosses it, between two flanges, or past the bodies where nothing is behind.

```json
{"type": "hole", "…": "…", "extent": {"type": "to_next"}}
```

- The first material is the nearest solid piece the hole would take out of its participants. The hole runs until the whole of it is out of that piece, also where the wall it leaves by is round and the hole's rim meets it deeper than its axis does; the material on the far side of the space stays.
- It has no depth: the hole follows the bore or the wall when they move. Each position has its own end.
- The end is flat and lies in the space, halfway to the next material, so it leaves no mark on a body. There is no drill point.
- Any kind of hole takes it (counterbores, taps, press fits, print shapes).
- "To Next finds no material ahead of the hole": nothing of the participants lies along the axis. A hole into a sheet body (`surface` bodies) takes a distance or `through_all`.
- A hole callout gives the length of its wall as its depth.

The `.sldprt` import gives a through hole that ends in a bore so.
