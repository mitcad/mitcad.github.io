# Offset's Maintain Source Construction Mode

```json
{"cmd": "sketch.offset", "sketch": "F1", "curves": ["c2"], "distance": 0.5,
 "keep_construction": true}
```

- Stored with the offset: the `offsets` record of the sketch definition (and of the `sketch` query) has `"keep_construction": true`; an offset without it (every offset made before) leaves the key out and makes ordinary copies, as before.
- Per source curve, after the chain is ordered and what vanishes is left out (the record's `curves`, `dropped` and `results`): a result is construction when its source curve is and every curve whose offset runs on along it (`merged`) is too; a corner arc (`corners`: Corners: Round, or a derived offset's round join) when the sources of both results it joins are. Exact and derived offsets alike; with `direction` `"two_sides"` or `"symmetric"` both records keep it, and `sketch.edit_offset` that adds the other side gives the new record the first one's.
- Made again (`sketch.edit_offset`, a source change that makes a result vanish or come back): a result there before and after (the same id) and a corner arc between the same results keep their flag, also one `sketch.set_construction` changed; a result that comes back or is new takes its sources' flag then. A source's flag changed later does not change its results.
- The exact offset's distance dimensions and the construction lines across the gap at arcs and circles (`helpers`) are as before; construction results bound no profile. An outward offset of a whole loop of the automatic face outline whose results are all construction curves leaves the loop's profiles as they were (no band profile).
