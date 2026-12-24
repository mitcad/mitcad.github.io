# `symbols`

Lists and searches the symbol libraries (This Design, My Library, MitCad): each symbol's library, id, name, group, search words, size and attributes, best match first, and each library's groups and number of symbols.

A query of [The Symbol Library › `symbols` query](../topics/the-symbol-library.md#symbols-query). Asked as `{"query": "symbols", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "libraries": [
    "my",
    "mitcad"
  ],
  "limit": 10,
  "query": "symbols",
  "text": "relay coil"
}
```

## In the reference

Lists and searches the libraries.

```json
{"query": "symbols", "text": "relay coil", "libraries": ["my", "mitcad"],
 "limit": 10}
```

- `text`: every word must be found in the name, the group or the search words (any case); the best match first. Left out, every symbol, those of `used` first. `libraries`: all three when left out. `used`: the symbols used last (`library:id`), the last first. `shown`: other texts the MitCad library's names and groups are shown as, by the English text, found too. `limit`: the most symbols listed.
- Answer: `libraries` (`library`, `title`, `count`, `groups`, `read_only`, `problems`: what could not be read, in words), `found` (how many the search found) and `symbols` (`library`, `id`, `version`, `name`, `group`, `words`, `size`, `recent`: its place in `used`, null for none, and `attributes`: `tag`, `prompt`, `default`).

## Also described in

- [Drawing sketches › Editing overlays of a drawing sketch](../topics/drawing-sketches.md#editing-overlays-of-a-drawing-sketch)
- [The Symbol Library](../topics/the-symbol-library.md)
