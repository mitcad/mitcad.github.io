# `drafting_hatch_patterns`

Reads the user's hatch pattern file, a .pat definition file (*NAME, description; then angle, x, y, dx, dy[, dashes] lines in millimeters; ; starts a comment): its patterns are found before MitCad's own of the same name, replacing the file read before.

A command of [2D drafting › The user's hatch pattern file › `drafting_hatch_patterns`](../topics/2d-drafting.md#drafting_hatch_patterns). Run as `{"cmd": "drafting_hatch_patterns", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `text` | string |  |  | yes | The pattern file's text |

## Example

```json
{
  "cmd": "drafting_hatch_patterns",
  "text": "*BRICKS, my bricks\n0, 0,0, 0,6\n90, 0,0, 6,6, 6,-6\n"
}
```

## Result

problems (each line it could not read, in words), user (the file's patterns) and patterns (every pattern name there is now).

## In the reference

```json
{"cmd": "drafting_hatch_patterns", "text": "*BRICKS, my bricks\n0, 0,0, 0,6\n90, 0,0, 6,6, 6,-6\n"}
```

- `text`: the file's text. A pattern starts with a line `*NAME, description`; each of its lines is `angle, x, y, dx, dy` and then its dashes (a positive length drawn, a negative one a gap, 0 a dot), in millimeters and degrees; `;` starts a comment. On a drawing in another unit the lengths are scaled to it, as MitCad's own patterns are.
- The file replaces the one read before (an empty text drops the user's patterns). The patterns are the application's, for every design; nothing in the design changes (no undo step).
- A line that cannot be read is left out and said in `problems`, in words: `Line 3 of the pattern file is no “angle, x, y, dx, dy” line.`, a line before the first pattern's name, a pattern without a name or without lines, lines no distance apart. The rest of the file is read.
- Answer: `problems`, `user` (the names of the file's patterns) and `patterns` (every pattern name there is now: `SOLID`, `_USER`, MitCad's own, then the user's that are not MitCad's).
