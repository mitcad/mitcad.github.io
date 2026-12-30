# `drafting_adjust_image`

Adjusts images and PDF underlays of a drawing's 2D drafting, one undo step; what is left out is kept. An image's brightness, contrast and fade are 0 to 100 (50, 50 and 0 as attached) and transparent leaves its background pixels out; an underlay's contrast is 20 to 100, its fade 0 to 80, monochrome draws it in its pen's color. Other entities among the handles are left as they are.

A command of [2D drafting › Images and PDF underlays › `drafting_adjust_image`](../topics/2d-drafting.md#drafting_adjust_image). Run as `{"cmd": "drafting_adjust_image", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | yes | The images and PDF underlays, by their handles |
| `brightness` | integer |  |  | no | An image's brightness |
| `contrast` | integer |  |  | no | An image's contrast, 0 to 100; an underlay's, 20 to 100 |
| `fade` | integer |  |  | no | An image's fade, 0 to 100; an underlay's, 0 to 80 |
| `monochrome` | boolean |  |  | no | An underlay drawn in one color |
| `sheet` | integer |  |  | no | A sheet (from 0): the entities are in its paper space; left out, in the model space |
| `transparent` | boolean |  |  | no | An image's background pixels left out |

## Example

```json
{
  "cmd": "drafting_adjust_image",
  "drawing": "D1",
  "fade": 40,
  "handles": [
    "2A0"
  ]
}
```

## Result

drawing, adjusted (how many).

## In the reference

```json
{"cmd": "drafting_adjust_image", "drawing": "D1", "handles": ["2A"], "brightness": 60, "contrast": 50, "fade": 30, "transparent": true}
```

- An image's `brightness`, `contrast` and `fade` are 0 to 100 (50, 50 and 0 as attached); `transparent` leaves its background pixels out (`TRANSPARENCY`). An underlay's `contrast` is 20 to 100, its `fade` 0 to 80, `monochrome` draws it in its pen's color. What is left out is kept; other entities among `handles` are left as they are. Result: `adjusted` (how many).

## Also described in

- [2D drafting: Quick Select and Image Adjust](../topics/2d-drafting-quick-select-and-image-adjust.md)
