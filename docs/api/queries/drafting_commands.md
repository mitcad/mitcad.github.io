# `drafting_commands`

Lists the drafting command line's commands with their ids, names and aliases, the running one and the last one started, which Enter repeats, and the session's command history (its last 1000 lines of prompts and answers).

A query of [2D drafting › `drafting_commands`](../topics/2d-drafting.md#drafting_commands). Asked as `{"query": "drafting_commands", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "drafting_commands"
}
```

## In the reference

```json
{"query": "drafting_commands"}
```

- `commands`: each command of the command line with its `id`, `name`, `aliases` (sorted) and `transparent`, for completion; `running`: the running command's id (null when none); `last`: the last one started, which Enter repeats.

## Also described in

- [2D drafting › `drafting_aliases`](../topics/2d-drafting.md#drafting_aliases)
- [2D drafting › 2D drafting: the command line's history, Undo and Redo typed, Line Type, Match Properties, Units and variables](../topics/2d-drafting.md#2d-drafting-the-command-lines-history-undo-and-redo-typed-line-type-match-properties-units-and-variables)
