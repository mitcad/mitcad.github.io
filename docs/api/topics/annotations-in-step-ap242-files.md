# Annotations in STEP AP242 files

The design's [annotations](../topics/annotations.md) go into a STEP AP242 file and come in from one: dimensions with their tolerances and fits, datums, feature control frames and notes, as data tied to the faces and edges they are about, so that a machine tool's, an inspection's or another design program can read them, and each as a picture of itself for programs that only show them. AP214 has no entities for them.

## Writing them

`export` with `"schema": "ap242"` writes the annotations the design shows unless `"annotations": false`; `"hidden_annotations": true` adds those it hides. Without annotations (none in the design, or `false`) the file is the one it always was. For another schema or format `"annotations": true` is refused; an AP214 file of a design that shows annotations says in `warnings` how many are not in it. `mitcad-cli export … --schema ap242 [--annotations shown|all|none]`; MCP's `model_export` takes `schema`, `annotations` and `hidden_annotations`; in the application File › Export has **Include annotations** and **Include hidden annotations**.

```json
{"cmd": "export", "path": "bracket.step", "schema": "ap242"}
→ {"path": "bracket.step", "format": "step", "bodies": ["F2.b0"],
   "annotations": {"written": 4, "names": ["Height", "Bore", "DatumA", "Position"],
     "hidden": ["Note2"], "rolled_back": [], "broken": [], "not_exported": [],
     "not_data": [{"name": "Overhang", "reason": "two_components", "picture": true,
                   "text": "Overhang: in the file as a picture only, as …"}]},
   "warnings": ["an annotation is left out: it is hidden in the design", …]}
```

- `written` and `names`: those that are data in the file.
- `hidden`, `rolled_back` and `broken` (`name`, `reason`): not in the file. A frame under a hidden dimension is hidden.
- `not_exported`: about a body that is not among the ones exported.
- `not_data`: the others, each with why (`reason`) and whether its picture is in the file: `construction` (about a plane, an axis or a sketch), `two_components` (its picks are in two components: data ties an annotation to one part), `pick_not_written` (the face, edge or point has no entity of its own in the file), `datum_missing` (a frame's datum has no label in the same component) and `kind_unknown`.
- `warnings` says the same in words, counted where they are many.

Every occurrence has its own annotations at its place: a component placed several times is one part in the file while its places have the same annotations, and one with annotations of its own a part of its own. The picture is the annotation as the view draws it, its lines and its texts as strokes in its plane. Named views that show annotations of the design's own bodies are written as saved views with them.

## Reading them

`import_file` brings the annotations in on the faces and edges of the imported bodies, in the import's undo step, unless `"annotations": false`; from MitCad's own files and from other programs'. The query `file_structure` answers `annotations` true for a STEP file that has some as data. `mitcad-cli import … [--annotations all|none]`; in the application the import asks. Design files imported earlier do not change.

```json
{"cmd": "import_file", "path": "bracket.step"}
→ {…, "annotations": {"added": 5, "names": ["Height", …],
     "kinds": {"diameter": 1, "note": 2, "offset": 2}, "as_notes": 1, "disagree": 1,
     "left_out": 0, "pictures_only": 2,
     "remarks": [{"name": "Height", "text": "the file gives 20.25, the geometry measures 20"},
                 {"text": "2 pictures of annotations have no data in the file and did not come in"}]}}
```

- A value that the geometry does not have (compared at the file's decimals, else at three) stays as the file gives it, counts in `disagree` and is marked as an own text that disagrees is ([`annotations`](../topics/annotations.md#annotations-1)); its tolerance is written after it. A dimension with two sizes and no value of its own keeps the two sizes.
- What the design has no kind for comes in as a note with its words where it is, counted in `as_notes`; what has no place is in `left_out`.
- A datum whose letter the design has already takes a free one, and the frames that refer to it follow.
- Pictures without data are counted in `pictures_only`, not drawn.
- `remarks`: whatever came in otherwise than the file has it, or did not: `name` (none for a count) and `text`.

## Annotations as STEP data, kind by kind

| Annotation | In the file | Back in the design |
|---|---|---|
| A length between two picks | data: `DIMENSIONAL_LOCATION` with its value; which measure it is (offset, distance of axes, along X …) in the description | the same kind |
| An angle | data: `ANGULAR_LOCATION` | the same |
| A radius, a diameter | data: `DIMENSIONAL_SIZE` `radius`, `diameter` | the same |
| Symmetric and unequal deviations | data: `PLUS_MINUS_TOLERANCE`, each with its sign | the same |
| Two limits | data: the items `upper limit` and `lower limit` beside the nominal value | the same |
| An ISO 286 fit | data: `LIMITS_AND_FITS` (class, grade, hole or shaft) and its deviations | the class; one whose deviations in the file are not the class's comes in as words after the value |
| Decimals of a value | data (`NR2`), in millimetre files and not of angles | the same |
| Own text before, after or in place of the value | text: a descriptive item of the dimension | the same |
| A datum | data: `DATUM_FEATURE` and `DATUM`, one per letter and part | the same |
| A feature control frame, each of the 14 characteristics | data: the characteristic's tolerance entity, Ø as a cylindrical zone, Ⓜ and Ⓛ as its modifiers, the datums in order in a `DATUM_SYSTEM`; under a dimension tied to it | the same |
| A hole callout | data: its diameters, depths and angles as sizes of the hole's faces; the thread as text | its diameters as dimensions; depths, the countersink's angle and the thread as notes |
| A note, a material note, a process note | text: `semantic text` of the faces it points at | a note |
| Every one of them | picture: tessellated lines in an annotation plane | not read |
| A named view with annotations | a camera with the annotations it shows | not read |

From other programs' files also come in as notes, with their words: a size with a name of its own (a thickness, a curve length, a hole's depth), a frame with what the design's frames have no place for (a modifier of a datum, a common datum A-B, a projected or unequal zone, a unit area, the lower line of a composite tolerance), and a count such as `2X` that the file has as a note. Surface texture and weld symbols are not written: in a design they are drawing symbols, not annotations of the model.

What is not kept: the plane, the place of the text and the colour (an annotation that comes in stands where a new one would); whether a fit's deviations are shown; the faces beyond the first of an annotation about several, on one body or more (a face comes before a loose curve), which `remarks` says; and the other places of a component placed more than once, whose annotations stand at its first place, also said.
