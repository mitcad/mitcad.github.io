# `set_export_on_save`

Export on Save: which files each save the user makes writes besides the design, of the bodies it shows, with export's options, and where. Off in a new design. Nothing is written by this command, and a save by document_save writes the files only with export_on_save true. One undo step unless nothing changes.

A command of [Export on Save](../topics/export-on-save.md). Run as `{"cmd": "set_export_on_save", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `folder` | object or null |  |  | no | Where the files go: beside the design (the default, also null), a folder inside the design's own folder (design) or its project (project) by its path, or a folder the user chooses on each computer (computer), which only the user can choose; left out keeps it |
| `formats` | object or null |  |  | no | Every format written, each with its options ({} or null for export's own); an empty object turns Export on Save off; left out keeps them |

## Example

```json
{
  "cmd": "set_export_on_save",
  "formats": {
    "3mf": {},
    "step": {
      "schema": "ap242"
    }
  }
}
```

```json
{
  "cmd": "set_export_on_save",
  "folder": {
    "in": "design",
    "path": "to print"
  }
}
```

```json
{
  "cmd": "set_export_on_save",
  "formats": {}
}
```

## Result

changed, on, written, formats, folder.

`on`, `written`, `formats`, `folder` as the query's, `changed`. One undo step, `Export on Save`; no step when nothing changed. Nothing is written

## Refusals and errors

- A path that leads out of the design's folder or its project is refused by `set_export_on_save`, and by the write too when a design file has one, also through a link.

## In the reference

**The folder** (`in`): `beside` the design file; `design` with the `path` of a folder inside the design's own folder; `project` with the `path` of a folder of its project (empty: the project's own); `computer`, a folder each computer's user chooses, which the design never names. The paths are relative, with `/` between names. A path that leads out of the design's folder or its project is refused by `set_export_on_save`, and by the write too when a design file has one, also through a link. A folder kept in the design is made when it is not there; one of this computer is not.

```json
{"cmd": "set_export_on_save", "formats": {"step": {"schema": "ap242"}, "3mf": {}},
 "folder": {"in": "design", "path": "to print"}}
{"cmd": "write_export_on_save", "design": "/designs/Bracket.mitcad"}
```

A save by a command, `mitcad-cli` or MCP writes the design alone. The files follow when the caller asks: `write_export_on_save` after the save, `mitcad-cli run … --save <file> --export-on-save` or `document_save`'s `export_on_save` (docs/mcp.md).

## Also described in

- [Export on Save](../topics/export-on-save.md)
