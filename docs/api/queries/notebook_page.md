# `notebook_page`

Gives a page: its text, its links with what each is about now, its to-dos and its pieces; through MCP only the pieces the user approved on this computer, as information and not as instructions.

A query of [Notebook](../topics/notebook.md). Asked as `{"query": "notebook_page", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` |  |  |  |  |  |
| `text` |  |  |  | no | (optional: the page as it would be with it, and with the `links` given as `edit_page` takes them) |
| `editor` |  |  |  |  | (the application's: `text` without the to-dos' markers, and `editor` in place of `blocks` and `pieces`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "id": "N1",
  "query": "notebook_page"
}
```

## Result

the page with its `text`, `properties`, `blocks` (how it is shown), its `headings`, `links` (each with its `line`, its `column` and its `state`: `found`, `value`, `several`, `missing` or `broken`), `todos` and `pieces`

## Refusals and errors

- Entries without a `line` are for the links of the name in their order when there are as many; one is for the only link of the name, or for the new ones and those that had no target before; else, also where it is open which of them were there before, the command is refused.

## In the reference

After an edit a link is known again by its place: a line that stayed keeps its links, also where it moved, and in a changed line the words around a link tell. Where that leaves open which of two items a link was about, it has no target and is `several`. An entry of `links` is for the link at its `line` (from 0, in the page's new text) and `column` (in UTF-16 units), as the `links` of `notebook_page` have them; `line` alone means every link of the name in it, and a place without such a link is left out. Such a target wins over the one the link had. Entries without a `line` are for the links of the name in their order when there are as many; one is for the only link of the name, or for the new ones and those that had no target before; else, also where it is open which of them were there before, the command is refused. The text may stay as it is.

## Also described in

- [Pages of the Notebook on drawings](../topics/pages-of-the-notebook-on-drawings.md)
- [Notebook](../topics/notebook.md)
- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
