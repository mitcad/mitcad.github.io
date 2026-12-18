# `make_differences`

Lists the bodies whose material or print settings differ from their component's.

A query of [A body's own print values from the Make tab](../topics/a-bodys-own-print-values-from-the-make-tab.md). Asked as `{"query": "make_differences", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "make_differences"
}
```

## In the reference

: the Make tab's body card adds and clears a body's own print values with the existing property commands; no command of its own.

- **Add Print Value…** sets the chosen printer or process key on the body at the value the body prints with now: `set_property` with the body's uid as `owner`, `set` `Print Process` (or `Print Printer`), the key and the `value` that `print_settings` gives for the body (its `values[].value`, as the profile or the nearer level holds it). One undo step, `Set perimeters`. A value typed on the card afterwards is another `set_property` (`Set perimeters` again).
- **Remove** is `remove_property` with the same `owner`, `set` and `key`: one undo step, `Remove perimeters`; the body prints with the value it inherits again (an occurrence's, a component's or the profile's).
- These are the body-level properties of [The `Print` property sets](../topics/print-profiles.md): `print_settings` gives them `from: property`, `level: body`, `make_differences` lists their plain names, and the 3MF exports write them as the body's own (PrusaSlicer's object `perimeters`, Bambu Studio's part `wall_loops`, Cura's `wall_line_count`).
