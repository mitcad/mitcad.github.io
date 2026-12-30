# `drafting_aliases`

Reads a drafting alias file into the design's command line: a line `alias, command` each over the classic aliases; # starts a comment.

A command of [2D drafting › The command line as a JSON command › `drafting_aliases`](../topics/2d-drafting.md#drafting_aliases). Run as `{"cmd": "drafting_aliases", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `text` | string |  |  | yes | The alias file's text |

## Example

```json
{
  "cmd": "drafting_aliases",
  "text": "ln, line\n"
}
```

## Result

problems (each line it could not read, in words) and commands (id, name, aliases).

## In the reference

```json
{"cmd": "drafting_aliases", "text": "ln, line\n"}
```

- Reads the user's alias file into the design's command line: the classic aliases again, then the file's over them (a line `alias, command` each, `;` or `#` comments). Changes nothing in the design (no undo step).
- Answer: `problems` (a line each the file could not give, in words) and `commands` as `drafting_commands` gives them.
