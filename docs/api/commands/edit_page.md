# `edit_page`

Changes a page's text, one undo step: give text (the whole page), find with replace, or append. Prefer find and append: they leave the rest, also what you may not read (withheld in the notebook_page answer), as it is. A new checkbox becomes a to-do; one an agent leaves out moves to the To-dos page; an agent's [x] is to check unless the user allows it. To say what was done on a to-do use address_comment.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "edit_page", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The page (N3), as the notebook query lists it |
| `append` | string |  |  | no | Lines written at the page's end |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |
| `continues` | boolean |  | `false` | no | The application's: more of the stretch of writing that the last undo step is, taken into that step. Leave it out |
| `files` | array of object |  |  | no | Pictures and files the text shows or links to, kept with it in one undo step |
| `find` | string |  |  | no | Words that are on the page exactly once; goes with replace |
| `links` | array of object |  |  | no | What links of the text are about, needed only where a name fits several items: such a link stays unresolved, it is never guessed. A target given for a link that has one already takes its place |
| `may_resolve` | boolean |  |  | no | Set by MCP from the user's preference; a value given is replaced |
| `replace` | string |  |  | no | What takes their place |
| `text` | string |  |  | no | Markdown. - [ ], - [?] and - [x] are to-dos: open, to check, done. A to-do's line ends in ^C<n>, which names it: keep it with the line. [[Rib 3]] links to an item of the design by its name, [[Bracket/Hole 1]] to one of another component, ![[Width]] shows a value or a picture in place |
| `unmarked` | boolean |  | `false` | no | The application's: text is without the to-dos' ^C<n> markers, and each to-do keeps the record it had by its words. Leave it out and keep the markers |

## Example

```json
{
  "append": "\n## Plan\n- [ ] Thicken [[Rib 3]]",
  "cmd": "edit_page",
  "id": "N1"
}
```

```json
{
  "cmd": "edit_page",
  "find": "3 mm",
  "id": "N1",
  "replace": "4 mm"
}
```

## Result

changed.

`changed`

## Also described in

- [Notebook](../topics/notebook.md)
