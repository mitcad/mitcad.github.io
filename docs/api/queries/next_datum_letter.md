# `next_datum_letter`

Gives the letter a new datum label takes.

A query of [Annotations on drawing views](../topics/annotations-on-drawing-views.md). Asked as `{"query": "next_datum_letter", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "next_datum_letter"
}
```

## Refusals and errors

- **Datum letters** are one set for the model and its drawings: a datum label of a drawing takes the first letter that neither the model's nor any drawing's datum labels have and no frame refers to (the model's `next_datum_letter`, which counts the drawings' too), and a letter in use anywhere is refused (`datum A exists: DatumA`, `datum B exists: a datum label of Drawing1`), in the model as on a drawing.

## In the reference

**Datum letters** are one set for the model and its drawings: a datum label of a drawing takes the first letter that neither the model's nor any drawing's datum labels have and no frame refers to (the model's `next_datum_letter`, which counts the drawings' too), and a letter in use anywhere is refused (`datum A exists: DatumA`, `datum B exists: a datum label of Drawing1`), in the model as on a drawing. An edit that keeps an annotation's letter is no new claim (a file where two drawings share a letter edits as before). A copy of a component (Paste New, Insert Component as a copy) gives its drawings' datum labels the next free letters where theirs are in use in the design, and their frames refer to the new letters. A datum's new letter reaches every frame that refers to its old one, in the same undo step: a model datum's (`edit_annotation` with `letter`) the model's frames and every drawing's, a drawing datum's (`edit_drawing_annotation` with `letter`) its own drawing's frames, the other drawings' and the model's. A frame, of the model or of a drawing, warns of a datum no label has only when neither the model nor any drawing has that label.
