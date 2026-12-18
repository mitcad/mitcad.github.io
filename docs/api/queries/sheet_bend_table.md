# `sheet_bend_table`

Lists the bend tables MitCad ships, and gives the rows and CSV text of the bend table of sheet rules, of an allowance as the rules take it, or of a shipped table.

A query of [Bend tables and unfold equations › `sheet_bend_table` query](../topics/bend-tables-and-unfold-equations.md#sheet_bend_table-query). Asked as `{"query": "sheet_bend_table", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "sheet_bend_table"
}
```

```json
{
  "query": "sheet_bend_table",
  "rules": "F1"
}
```

## Refusals and errors

- Rules of another method are refused ("the allowance is a k factor, not a bend table").

## In the reference

`{"query":"sheet_bend_table"}` (MCP read-only) lists the shipped tables; with one of `rules` (sheet rules whose allowance is a bend table), `allowance` (an allowance as the rules take it, with `rows`, `preset` or `csv`: what a panel has) or `preset` (a shipped table's id) it also gives that table (the export), settled as a command would settle it:

```json
{"query":"sheet_bend_table","rules":"F1"}
{"presets":[{"id":"steel","label":"Steel","rows":264},…],
 "values":"allowance","preset":"steel","rows":[{"thickness":0.5,"radius":0.5,"angle_deg":5,"value":0.058},…],
 "csv":"thickness_mm,radius_mm,angle_deg,allowance_mm\r\n0.5,0.5,5,0.058\r\n…"}
```

Rules of another method are refused ("the allowance is a k factor, not a bend table").
