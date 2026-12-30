# `drafting_mtext_codes`

Turns paragraphs as drafting_mtext_format gives them back into the codes of a multiline text, as a command takes them; reads no drawing.

A query of [2D drafting › Rich multiline texts › `drafting_mtext_codes`](../topics/2d-drafting.md#drafting_mtext_codes). Asked as `{"query": "drafting_mtext_codes", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "paragraphs": [
    {
      "align": "center",
      "spans": [
        {
          "text": "Plain "
        },
        {
          "bold": true,
          "font": "Arial",
          "text": "bold"
        }
      ]
    }
  ],
  "query": "drafting_mtext_codes"
}
```

## In the reference

```json
{"query": "drafting_mtext_codes", "paragraphs": [
  {"spans": [{"text": "Plain "}, {"text": "bold", "bold": true, "font": "Arial"}],
   "align": "center"}]}
```

Such paragraphs as codes again: `{"text": "{\\pxqc;Plain {\\fArial|b1|i0;bold}}"}`: each paragraph after `\P` (`\N` when it starts a column), its properties in braces of its own, each span's format in braces of its own; a span's text as typed (codes typed stay codes), a tab as `^I`.
