# The linked parameter beside a driven dimension

A design linked for its sketches (a design of common parameters, [skeletons](../topics/bodies.md#designs-without-bodies-linked-for-their-sketches-and-construction-geometry)) brings its sketches in as fixed geometry, without their dimensions. A driven dimension that measures a circle or an arc projected from one of them with Projection Link on names the parameter that drives that curve in the linked design: the `parameters` query gives its row `source_parameter` (the parameter's exact name there) and `source_component` (the linked component's name), and Edit Parameters shows `from <name>` beside the local name, in TextSecondary, with the whole text in the Name cell's tooltip (`d1 measures Tube_Diameter of the linked component Common`). The local name stays the parameter's; only it is renamed, and the dimension's value, expression and comment are as before.

```json
{"query": "parameters"}
```

```json
[{"name": "d1", "kind": "reference", "owner": "F4", "value": 30.0,
  "source_parameter": "Tube_Diameter", "source_component": "Common", "…": "…"}]
```

- **Found by the geometry, never by the value.** The driven dimension (radius, diameter, arc length or arc angle of one curve) measures a curve that exactly one projection of its sketch made, as that projection's only curve; the projection's source is a curve of a sketch of a linked component, seen through an occurrence of that component; the link's record names the design's sketch that sketch stands for; and exactly one parameter drives that measure of that curve there (one or more active driving dimensions of the same kind, all with that parameter). A projection of a curve that comes out as a circle or an arc lies in a plane parallel to the source's, so the measure is the same on both. The source's dimensions and constraints are not brought in.
- **Nothing is named** for a projection whose source is gone, or that keeps its last geometry (its follow report), for Projection Link off (the record in `unlinked_projections`), for a curve the linked design lost (kept for the projection, `gone`), for a curve with no driving dimension of that measure or with several naming different parameters, for a section, for a driven dimension of anything else and for every other parameter.
- **When it is read.** The design's driving dimensions are read with it: on insert, Update Link, Update All Links and Edit in Place, kept in the link's record in memory, never in the file. Opening the design reads them from the linked file when it is the revision the link holds (its digest), so projects saved by earlier versions name them too; a file that cannot be read, or that changed and was not taken, names nothing. A parameter renamed in the linked design shows its new name once the link takes the file again, also when no value changed; Undo of that Update Link shows the old one.
