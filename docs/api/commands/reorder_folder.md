# `reorder_folder`

Moves a folder of a component in the browser (with `with`, several of the same list, in that order) to a place among the folders of its list; the design keeps the order. The folders stay before the rows in no folder, and nothing in a folder changes its place. One undo step that recomputes nothing. Refused: a folder the list does not have, an index past the end, the folders of components in a component linked from another file.

A command of [Folders and order of occurrences › Folders of a component's occurrences](../topics/folders-and-order-of-occurrences.md#folders-of-a-components-occurrences). Run as `{"cmd": "reorder_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component: its uid (C2; C0 the root) or name |
| `folder` | string |  |  | yes | The folder's name |
| `index` | integer |  |  | yes | Its new place among the list's folders, counted without those moved (0: first) |
| `kind` | one of `components`, `bodies`, `sketches`, `construction` |  |  | yes | The list: the components placed in it, or its Bodies, Sketches or Construction folder |
| `with` | array of string |  | `[]` | no | Other folders of the list that go after it, in this order |

## Example

```json
{
  "cmd": "reorder_folder",
  "component": "C0",
  "folder": "Glass",
  "index": 0,
  "kind": "bodies"
}
```

## Result

index, folders (the list's folders in their order).

`index` (its place after the move), `folders` (the list's folders in their order); undo step `Reorder Frame` (several: `Reorder 2 Folders`), none when the design keeps that order already; nothing recomputed

## Refusals and errors

- The design then keeps it by component and list (`"folder_order": {"C0": {"bodies": ["Glass", "Frame"]}}` in the design file, left out when no list was reordered; a build before it refuses a design that has one), and the `components` query lists it on the component (`"folder_order": {"bodies": ["Glass", "Frame"]}`).
- Refused: a folder the list does not have, an index past the end, and `components` of a component linked from another file.
- Refused: a folder the list does not have, an index past the end, the folders of components in a component linked from another file.

## In the reference

```json
{"cmd": "reorder_folder", "component": "C0", "kind": "bodies", "folder": "Glass", "index": 0}
```

- **The order of the folders** of a list is that of their first items until `reorder_folder` gives them one. The design then keeps it by component and list (`"folder_order": {"C0": {"bodies": ["Glass", "Frame"]}}` in the design file, left out when no list was reordered; a build before it refuses a design that has one), and the `components` query lists it on the component (`"folder_order": {"bodies": ["Glass", "Frame"]}`). Folders it does not name, such as new ones, come after those it names, in the order of their first items. A renamed folder keeps its place; one that loses its last item leaves the order. A copy of the component brings the order. An exported script brings that of the folders it makes (sketches and construction). Refused: a folder the list does not have, an index past the end, and `components` of a component linked from another file.

## Also described in

- [Folders and order of occurrences › Folders of a component's occurrences](../topics/folders-and-order-of-occurrences.md#folders-of-a-components-occurrences)
- [Folders and order of occurrences › The order of sibling occurrences](../topics/folders-and-order-of-occurrences.md#the-order-of-sibling-occurrences)
- [Visibility and display › Folders of the Bodies folder](../topics/visibility-and-display.md#folders-of-the-bodies-folder)
- [Folders of sketches and construction](../topics/folders-of-sketches-and-construction.md)
