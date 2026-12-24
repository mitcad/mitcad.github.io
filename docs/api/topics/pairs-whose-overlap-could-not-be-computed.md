# Pairs whose overlap could not be computed

The `interference` query ([Interference checks](../topics/interference-checks.md)) answers for every pair it can. A pair is one it could not compute when its boolean fails, or when the common volume comes out empty although a point lies more than 0.002 mm inside both bodies. Both are answered the same way, and the other pairs are still checked and listed:

```json
{"bodies": 3,
 "pairs": [{"a": "F2.b0", "b": "F4.b0", "names": ["Body1", "Body2"], "volume": 500.0}],
 "uncomputed": [{"a": "F4.b0", "b": "F6.b0", "names": ["Body2", "Body3"]}],
 "warning": "The overlap of Body2 and Body3 could not be computed: they are not known to be clear of each other."}
```

- `uncomputed` has the fields of `pairs` without `volume` (`occurrences` and `occurrence_names` where a component places either body). It is there only when there is such a pair, so an answer without it is complete. Empty `pairs` beside `uncomputed` do not mean that the bodies are clear of each other.
- `warning` names the two bodies of each such pair, a body of a component with its occurrence (`Body1 (Pin:2)`). The warning about a check of the whole design over more than 1000 pairs follows it when both apply.
- The text form (`mitcad-cli`'s analysis output) ends with the same warning.
- A script's expectation of an `interference` answer that gives `pairs` and no `uncomputed` fails when the answer has `uncomputed`.
- What needs every pair's answer is refused instead (`the overlap of two of the bodies could not be computed`): the `analysis_shape` request `interference`, the `assembly_path` query, and the folded sheet's check of an extended edge against the body.

The application lists the other pairs and shows a warning that names these (app/COMMANDS.md, "Interference: pairs whose overlap could not be computed").
