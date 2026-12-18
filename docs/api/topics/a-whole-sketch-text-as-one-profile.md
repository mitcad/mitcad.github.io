# A whole sketch text as one profile

GitHub mitcad/. A profile reference may name a whole sketch text instead of one region: `{"sketch": "F1", "region": "r{t5}"}`, the region key `r{t<n>}` with the text's id and no segments. At each evaluation it means every region of the text's ink as the text lays out then: the regions a point deep inside lies within an odd number of the text's glyph contours, the strokes of its letters and never a counter (the inside of an `O`, the two of a `B`); for a QR code its dark modules; pieces that other curves of the sketch cut out of a stroke are ink too.

- No warning of a region found under another key.
- The `profiles` query marks the letters it means as `consumed`.
- A letter's or a counter's own key (`r{t5.g1.c0}`, `r{t5.g1.c1}`) still means that region alone, as before; designs saved before keep their keys and evaluate as before. The design file stores `r{t5}` as it is; a copy of the sketch keeps it (text ids are local to their sketch).
- Explode Text turns a whole-text profile in a list into one profile per region of the text's ink, each under its key after the explode; one that no single region matches is a warning, as other lost names are.
- A Sheet feature that refuses split profiles (one region per reference) takes a text of one letter only.
