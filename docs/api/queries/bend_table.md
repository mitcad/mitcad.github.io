# `bend_table`

Gives a sheet-metal body's bend table as the bend table export writes it, without writing a file: one row per piece of each bend line on its Flat Pattern, in the order the bends are made in, with the bend's number, direction, angle, inside radius, K factor, allowance and the line's ends.

A query of [Queries › bend_table](../topics/queries.md#bend_table). Asked as `{"query": "bend_table", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "query": "bend_table"
}
```

## Refusals and errors

- An invalid or blocked sheet gives the Flat Pattern's refusal.

## In the reference

The bend table of a sheet's Flat Pattern without a file. An MCP read-only query.

```json
{"query": "bend_table", "body": "F3.b0"}
```

Arguments: `body`, and optional `reference_side` (`front` or `back`, for this answer only). It answers what [export_bend_table](../topics/flat-pattern.md#bend-table-export) writes in JSON: `bends` and `rows`, in the [bend order](../topics/flat-pattern.md#bend-order), each row with `order`, its bend's number. An invalid or blocked sheet gives the Flat Pattern's refusal.

## Also described in

- [Feature definitions › Sheet corners away from bends](../topics/feature-definitions.md#sheet-corners-away-from-bends)
- [Feature definitions › sheet_rules](../topics/feature-definitions.md#sheet_rules)
- [Queries › sheet_bodies](../topics/queries.md#sheet_bodies)
- [Flat Pattern › Bend Order](../topics/flat-pattern.md#bend-order)
- [Flat Pattern › Bend notes and bend tables on drawings](../topics/flat-pattern.md#bend-notes-and-bend-tables-on-drawings)
- [Flat Pattern views › Flip: the other side of the blank](../topics/flat-pattern-views.md#flip-the-other-side-of-the-blank)
- [Snap to Grid › What `drawing_snap` snaps](../topics/snap-to-grid.md#what-drawing_snap-snaps)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Annotations on drawing views › Colours, letters and hidden annotations](../topics/annotations-on-drawing-views.md#colours-letters-and-hidden-annotations)
- [Tables on drawing views](../topics/tables-on-drawing-views.md)
- [Drawing annotations' commands and queries › `drawing_snap` › Snap to Grid](../topics/drawing-annotations-commands-and-queries.md#snap-to-grid)
- [Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md)
