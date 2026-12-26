# `bend_board`

Gives a Bend Board feature's bend, or the previewed one's: for each Kerf Cuts it bends the Amount, the angle turned of its target, its hinges and their angle, how open its kerfs are at the face and the radius reached, the hinges along the board and the axis they turn about.

A query of [Bend Board: `bend_board`](../topics/bend-board-bend_board.md). Asked as `{"query": "bend_board", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (a Bend Board feature), or `preview: true` for the previewed `add_feature` or `edit_feature` |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "bend_board",
  "uid": "F3"
}
```

```json
{
  "preview": true,
  "query": "bend_board"
}
```

## Result

`uid`, `name`, `status`, `fixed` and `error` (not with `preview`), and from the last evaluation `bends`, `hinges` and `axis`, below. Refused: `preview` with no Bend Board being previewed (`no Bend Board feature is being previewed`)

## Refusals and errors

- Refused: `preview` with no Bend Board being previewed (`no Bend Board feature is being previewed`)
