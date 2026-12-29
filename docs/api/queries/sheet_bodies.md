# `sheet_bodies`

Lists the sheet-metal bodies at the timeline marker with their rules, thickness, bend radius, panels and bends, and the state of their flat patterns.

A query of [Queries › sheet_bodies](../topics/queries.md#sheet_bodies). Asked as `{"query": "sheet_bodies", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "sheet_bodies"
}
```

## Refusals and errors

- Every sheet-metal body at the marker, for the browser's Sheet Metal folder: `body`, `name`, `status`, `reason` (for a sheet a feature took away, which feature and why, in words, as a sheet feature on the body is refused; else null), `rules` and `rules_name`, the resolved `thickness`, `bend_radius`, `allowance` (the rules' allowance method's type, such as `k_factor`, `bend_table` or `equation`), `k_factor` (null for a method other than a K-factor), `process` and `kerf`, the numbers of `panels`, `bends` and `open` bends, and `flat_pattern`: null without a Flat Pattern item, else its `status` (with `area` and `bends` when valid, `diagnostics` otherwise: the reason in words, as [`flat_pattern`](../topics/queries.md#flat_pattern) gives it), `shown`, `stationary`, `reference_side` and `face` (the face picked as the Fixed Face on a lofted flange or a contour roll, else null).

## In the reference

```json
{"query": "sheet_bodies"}
```

Every sheet-metal body at the marker, for the browser's Sheet Metal folder: `body`, `name`, `status`, `reason` (for a sheet a feature took away, which feature and why, in words, as a sheet feature on the body is refused; else null), `rules` and `rules_name`, the resolved `thickness`, `bend_radius`, `allowance` (the rules' allowance method's type, such as `k_factor`, `bend_table` or `equation`), `k_factor` (null for a method other than a K-factor), `process` and `kerf`, the numbers of `panels`, `bends` and `open` bends, and `flat_pattern`: null without a Flat Pattern item, else its `status` (with `area` and `bends` when valid, `diagnostics` otherwise: the reason in words, as [`flat_pattern`](../topics/queries.md#flat_pattern) gives it), `shown`, `stationary`, `reference_side` and `face` (the face picked as the Fixed Face on a lofted flange or a contour roll, else null). For a sheet laid flat by triangulation ([`sheet_convert`](../topics/feature-definitions.md#sheet_convert) with `development` `triangulated`) it gives the Flat Pattern's `approximation` (`method`, `triangles`, `edges`, `across`, `seam`, `holes`) without the `folds`. The browser's rules row names the allowance method ("bend table", "unfold equation"). It is an MCP read-only query.

## Also described in

- [Discard History](../topics/discard-history.md)
- [Sheet-metal bodies › The sheet-metal command UI](../topics/sheet-metal-bodies.md#the-sheet-metal-command-ui)
- [Feature definitions › sheet_rules › Rules: bend table and unfold equation](../topics/feature-definitions.md#rules-bend-table-and-unfold-equation)
