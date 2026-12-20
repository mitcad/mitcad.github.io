# `display_states`

Lists the design's Display States: each saved display with its shown kinds, Isolate, folder eyes and light bulbs, and the named views that bring it.

A query of [Display States](../topics/display-states.md). Asked as `{"query": "display_states", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "display_states"
}
```

## Result

in the order saved: `name`, `origin`, `isolated`, `show` (every kind and group by its key, as the `document` query's), `scoped` (by occurrence path, while any), `folders` (by component, the folders hidden, while any), `features`, `bodies`, `occurrences` (each light bulb by uid: true shown), `named_views` (the named views that bring it, while any), `shots` (the render shots that show by it, by name, while any), `drawing_views` (`{"drawing", "view"}` of the drawing views that show by it, while any)

## Also described in

- [Display States › Display States in renders, drawing views and exports](../topics/display-states.md#display-states-in-renders-drawing-views-and-exports)
