# `add_page`

Makes a page in a component's Notebook, one undo step. Every checkbox becomes a to-do with a number. A name the folder has gets a number. What an agent writes waits for the user's review before agents read it again.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "add_page", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The page's name |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |
| `component` | string |  |  | no | The component whose Notebook it is (C2); left out: the root's |
| `files` | array of object |  |  | no | Pictures and files the text shows or links to, kept with it in one undo step |
| `folder` | string |  |  | no | The folder's path (Tests/Loads), made when it is not there; left out: the top |
| `links` | array of object |  |  | no | What links of the text are about, needed only where a name fits several items: such a link stays unresolved, it is never guessed. A target given for a link that has one already takes its place |
| `may_resolve` | boolean |  |  | no | Set by MCP from the user's preference; a value given is replaced |
| `text` | string |  |  | no | Markdown. - [ ], - [?] and - [x] are to-dos: open, to check, done. A to-do's line ends in ^C<n>, which names it: keep it with the line. [[Rib 3]] links to an item of the design by its name, [[Bracket/Hole 1]] to one of another component, ![[Width]] shows a value or a picture in place |

## Example

```json
{
  "cmd": "add_page",
  "name": "Test results",
  "text": "# Load test\n[[Rib 3]] bent at 40 N.\n- [ ] Make [[Rib 3]] 4 mm"
}
```

## Result

id, name.

`id` (`N1`), `name`
