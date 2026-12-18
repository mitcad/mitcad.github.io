# `sheet_bend_table`

Lists the bend tables MitCad ships, and gives the rows and CSV text of the bend table of sheet rules, of an allowance as the rules take it, or of a shipped table.

A query of [Queries › sheet_bend_table](../topics/queries.md#sheet_bend_table). Asked as `{"query": "sheet_bend_table", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "sheet_bend_table",
  "rules": "F1"
}
```

## Refusals and errors

- Rules of another method are refused (`the allowance is a k factor, not a bend table`).

## In the reference

The bend tables MitCad ships, and the table of a rules feature or an allowance, for the Bend Table allowance method of [sheet_rules](../topics/feature-definitions.md#sheet_rules). An MCP read-only query.

```json
{"query": "sheet_bend_table","rules":"F1"}
{"presets":[{"id":"steel","label":"Steel","rows":264},…],
 "values":"allowance","preset":"steel","rows":[{"thickness":0.5,"radius":0.5,"angle_deg":5,"value":0.058},…],
 "csv":"thickness_mm,radius_mm,angle_deg,allowance_mm\r\n0.5,0.5,5,0.058\r\n…"}
```

Without arguments it lists the shipped tables (`presets`: `id`, `label`, `rows`). With one of `rules` (sheet rules whose allowance is a bend table), `allowance` (an allowance as the rules take it, with `rows`, `preset` or `csv`: what a panel has) or `preset` (a shipped table's id) it also gives that table (the export: `values`, `preset`, `rows`, `csv`), settled as a command would settle it. Rules of another method are refused (`the allowance is a k factor, not a bend table`).

## Also described in

- [Feature definitions › sheet_rules › Rules: bend table and unfold equation](../topics/feature-definitions.md#rules-bend-table-and-unfold-equation)
