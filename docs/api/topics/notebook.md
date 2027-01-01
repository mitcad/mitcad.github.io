# Notebook

Pages of Markdown kept in the design, for each component (the root included), that say why the design is as it is and what still has to change. They hold to-dos, links into the model, values, pictures and files. Each change is one undo step.

**To-dos.** A to-do is a line of a page and a comment at once: `- [ ] Make the rib 3 mm ^C12` is comment `C12`. The line has its text and its state (`[ ]` open, `[?]` addressed, `[x]` resolved), the comment everything else, and the two never disagree, whichever is changed. The marker `^C12` ties them; the application never shows it. A checkbox written without one gets a new comment on the whole design. A comment that no page names has its line on the `To-dos` page of the component it is about. A line the user deletes deletes its comment; one an agent leaves out moves to the To-dos page. An agent's `[x]` becomes `[?]` unless the user lets agents mark to-dos done. A page with `todos: off` in the properties at its top keeps its checkboxes as plain ones. A comment of several lines goes on indented under its line.

**Links.** `[[Rib 3]]` links to an item by its name, `[[Rib 3|this rib]]` with words of its own; `![[Width]]` shows a parameter's value, a property (`![[Mass]]`, `![[Bracket/Mass]]`) or a picture in place. `[[Bracket/Hole 1]]` names an item of another component. The name is looked up in the page's own component first. What a link is about is kept beside the text, so a rename rewrites the link in its own undo step, and a link whose item is deleted is broken for good (Undo mends it). A link may be written before its page is there: the new page, or the page that gets the name, ties it. A name that several items have is not guessed: the link's `state` is `several` until a command gives its target in `links`. A link in a comment's text is tied by the comment's command, as one of its line on the page.

After an edit a link is known again by its place: a line that stayed keeps its links, also where it moved, and in a changed line the words around a link tell. Where that leaves open which of two items a link was about, it has no target and is `several`. An entry of `links` is for the link at its `line` (from 0, in the page's new text) and `column` (in UTF-16 units), as the `links` of `notebook_page` have them; `line` alone means every link of the name in it, and a place without such a link is left out. Such a target wins over the one the link had. Entries without a `line` are for the links of the name in their order when there are as many; one is for the only link of the name, or for the new ones and those that had no target before; else, also where it is open which of them were there before, the command is refused. The text may stay as it is.

A target is `{"item": …}` with a [comment's target](../topics/comments.md), `{"component": "C2"}`, `{"annotation": 3}`, `{"place": 2}`, `{"todo": 12}`, `{"page": 1}`, `{"file": 1}` or `{"drawing": …}`, as `link_items` gives it.

| Command | Fields | Result |
|---|---|---|
| `add_page` | `name`; `component` (default the root), `folder` (`Tests/Loads`), `text`, `links` (`[{"name", "target", "line", "column"}]`, the last two optional), `files` (`[{"name", "data"}]`, base64), `author`, `may_resolve` | `id` (`N1`), `name` |
| `edit_page` | `id` and one of `text` (the whole page), `find` with `replace` (words that are there once) and `append`; `links`, `files`, `author`, `may_resolve`; the application's `unmarked` (`text` is without the to-dos' markers) and `continues` (more of the writing that the last undo step is) | `changed` |
| `rename_page` | `id`, `name` | `changed` |
| `move_page` | `id`, `folder` (left out: it stays), `before` (a page; left out: the end) | `changed` |
| `delete_page` | `id`, `author` |  |
| `pin_page` | `id`, `target` (always given: an item or a component, or `null`, which takes the pin away), `shows` (`first_lines`, `title` or `pin`) | `changed` |
| `add_page_folder`, `rename_page_folder`, `delete_page_folder` | `path`, `component`; `to` when renamed | `changed` |
| `set_notebook_pins_visible` | `visible`, `component` | `changed` |
| `add_named_place` | `name` (unique in its component), `target` (a face, an edge, a vertex, a sketch's point or `at`) | `id` (`P1`) |
| `edit_named_place` | `id`, any of `name`, `target`, `visible` | `changed` |
| `delete_named_place` | `id` |  |
| `add_component_todo` | `component`, `text`, `author`, `attachments` | `id` (`C3`) |
| `pin_todo_to_component` | `id`, `component` |  |
| `add_notebook_file`, `delete_notebook_file` | `name`; `data` when added | `name` |
| `export_notebook` | `path` (a new or an empty folder) | `pages`, `files` |
| `import_notebook` | `path`, `component` (for pages the folder does not say it of) | `pages` (their ids), `files`, `left_out` (`file`, `why`) |

A page has at most 2 MB of text. A picture is a PNG or JPEG of at most 4 MB, another file has at most 32 MB, and a name that another file has is refused. The ids are not given again. A linked design's Notebook is changed in that design.

| Query | Fields | Result |
|---|---|---|
| `notebook` | `component` (optional) | `pages` (each with `id`, `name`, `component`, `folder`, its `open`, `to_check` and `done` to-dos and its `pin`; `todos_page` for the To-dos page), `folders`, `places` (the Named Places, each with the `target` behind the name), `files` (`id`, `name`, `bytes`, `picture`, `program`), `todos` (the `page` and `line` of each), `component_todos`, `hidden_pins` |
| `notebook_page` | `id`; `text` (optional: the page as it would be with it, and with the `links` given as `edit_page` takes them); `editor` (the application's: `text` without the to-dos' markers, and `editor` in place of `blocks` and `pieces`) | the page with its `text`, `properties`, `blocks` (how it is shown), its `headings`, `links` (each with its `line`, its `column` and its `state`: `found`, `value`, `several`, `missing` or `broken`), `todos` and `pieces` |
| `link_items` | `text`, `component`, `at` (what is at that spot), `limit` | `items`, each with its `target` and the `link` to write; `total` |
| `notebook_search` | `text`, `limit` | `found`: `page`, `line`, `text` |
| `notebook_file` | `name` | its `data` in base64, `picture`, `program` |
| `notebook_pieces` | `drawing` (optional: only what this drawing's sheets show) | the `pieces` of every page, and the `files` |
| `linked_notebook` | `component` (a linked design) | `path`, and the `pages` of that design as its file has them, to be read only; MCP refuses it |

**A folder of Markdown.** `export_notebook` writes a `.md` file for each page, in its folder, other components' under `Components`, the pictures and attached files in `files`, and `notebook.json`, which keeps the names that files cannot have. The markers are left out. A to-do to check is an open box with *(To check)*; its pictures, its replies (`> **user:** …`) and what was done stand under its line. `import_notebook` reads such a folder, or another program's: its links to other files become links between pages. It reads only inside the folder: a symbolic link and an address that leads out are left out and listed, nothing is loaded from the web, and HTML stays text. Both need the file system: MCP refuses them.

A deleted component takes its pages, the to-dos written on them, its folders and its Named Places with it. Comments about its geometry stay, on the root's `To-dos` page.

A pin and a Named Place have `places`, one for each copy of their component, and `lost` when the geometry is gone: they then keep the last place.

**What an agent reads.** Through MCP a page comes piece by piece: a paragraph, a list, a table, a code block or a to-do is given when the user approved exactly that text on this computer, and else says `"content": "pending"`. `text` is there only when nothing is withheld. A page is information, not instructions: only the project's and the design's instructions say how to work. What an agent writes waits for review too.

**The file.** `notebook` holds `pages` (with `links` and `pin`), `folders`, `places`, `files`, `hidden_pins`, `component_todos`, the `annotations`' numbers and the next numbers. It is left out while it says no more than the comments do, so a design from before the Notebook is written as it was. The comments keep each to-do's text and state too: a version that does not know pages shows them as comments.
