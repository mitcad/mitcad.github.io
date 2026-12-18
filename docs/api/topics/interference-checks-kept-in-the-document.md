# Interference checks kept in the document

Without `bodies` (left out or empty) it checks every body at the timeline marker when it runs, so bodies added after it was kept are checked too. It changes no body and no feature.

```json
{"type": "interference", "bodies": ["F2.b0", "F4.b0"]}
{"type": "interference", "bodies": [{"body": "F2.b0", "occurrence": "O1"}, {"body": "F2.b0", "occurrence": "O2"}]}
```

It is not drawn in the view: `add_analysis` keeps it not shown and leaves the shown analysis shown, `edit_analysis` with `"visible": true` and `set_analysis_visible` showing it are refused in words ("an interference check is not shown in the view: open it to run it"), hiding it changes nothing. Its file form always has `"visible": false`; a file that leaves `visible` out loads it not shown, and a shown section after it stays shown.

The `interference` query with `name` runs a kept check on its bodies and answers as for `bodies` given; with both `name` and `bodies` it is refused, as is a name that is no interference check. Other fields of the definition, and a body listed twice, are refused in commands and in design files. `add_analysis` and `edit_analysis` refuse a body that is not there at the marker. While a kept check's body is gone (deleted, or past the marker) the `analyses` query gives its `error` in words without the body's id ("one of its bodies is not in the design at the timeline marker: edit the check to choose its bodies again", "2 of its bodies …"), the query by its name is refused with the same words, and the check stays until it is edited or the body comes back (an undo). A body's occurrence that is gone (deleted, or placing another component since) is said the same way, after the gone bodies: "the occurrence of one of its bodies is not in the design at the timeline marker: edit the check to choose its bodies again", "the occurrences of 2 of its bodies …". Moving an occurrence into another component (`reparent_occurrence`) takes the paths through it along.

The application's Inspect › Interference ("Interference checks kept in the Analysis folder") keeps the check on OK and opens it from the Analysis folder to run it again.
