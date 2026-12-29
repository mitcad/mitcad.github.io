# `export_on_save`

Gives which STEP, STL and 3MF files a save of the design writes besides it, each with its export options, and the folder they go to as the design keeps it.

A query of [Export on Save](../topics/export-on-save.md). Asked as `{"query": "export_on_save", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "export_on_save"
}
```

## Result

`on`, `written` (the formats a save writes), `formats` (each with its options), `folder`

## In the reference

A save by a command, `mitcad-cli` or MCP writes the design alone. The files follow when the caller asks: `write_export_on_save` after the save, `mitcad-cli run … --save <file> --export-on-save` or `document_save`'s `export_on_save` (docs/mcp.md).

## Also described in

- [Queries](../topics/queries.md)
- [Export on Save in the design file](../topics/export-on-save-in-the-design-file.md)
- [Export on Save](../topics/export-on-save.md)
