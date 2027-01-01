# `notebook`

Lists the Notebook's pages with their to-dos counted, their folders and pins, the Named Places with the reference behind each name, and the pictures and files.

A query of [Notebook](../topics/notebook.md). Asked as `{"query": "notebook", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  | no | (optional) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "notebook"
}
```

## Result

`pages` (each with `id`, `name`, `component`, `folder`, its `open`, `to_check` and `done` to-dos and its `pin`; `todos_page` for the To-dos page), `folders`, `places` (the Named Places, each with the `target` behind the name), `files` (`id`, `name`, `bytes`, `picture`, `program`), `todos` (the `page` and `line` of each), `component_todos`, `hidden_pins`

## In the reference

**The file.** `notebook` holds `pages` (with `links` and `pin`), `folders`, `places`, `files`, `hidden_pins`, `component_todos`, the `annotations`' numbers and the next numbers. It is left out while it says no more than the comments do, so a design from before the Notebook is written as it was. The comments keep each to-do's text and state too: a version that does not know pages shows them as comments.

## Also described in

- [Notebook](../topics/notebook.md)
- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
