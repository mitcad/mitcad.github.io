# Straight sheet cut through all on both sides

A straight `sheet_cut` (mode `straight`, commands-2.md "Cut across bends") takes a third extent, `symmetric`: the profiles swept along the sketch's normal through all on both sides of the sketch's plane, so that one sketch between two walls (a channel's flanges, a bracket's or a tube's sides), in their middle or not, cuts both:

```json
{"type":"sheet_cut","body":"F3.b0","mode":"straight","extent":{"type":"symmetric"},
 "profiles":[{"sketch":"F6","region":"r{c1}"}]}
```

- The sweep's ends come from the sheet's bounding box projected on the sketch's normal, by the rule `through_all` takes on its one side: past the farthest point behind the plane and past the farthest point ahead (each a quarter more and 1 mm, at least 1 mm off the plane). A cut kept as an overlay stores that `start` and `end`.
- `flip` makes no difference to a symmetric cut (the application neither shows nor saves it).
- `through_all` and `distance` keep their one-sided sweep and their `flip`, so existing and imported cuts keep their results.
- The copies a pattern or mirror makes, one by one or cut at once, take the same rule from the copy of the sketch's plane: a pattern of a symmetric cut repeats the holes in both walls.
