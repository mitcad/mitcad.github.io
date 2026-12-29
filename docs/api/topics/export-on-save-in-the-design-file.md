# Export on Save in the design file

The design file keeps which STEP, STL and 3MF files a save writes, their options and their folder as `export_on_save` (`formats`, `folder`), only when that is not the default: a design with nothing ticked is written as before. A folder on one computer alone is not in the file, which then says `{"in": "computer"}`. The `document` query has `export_on_save`, the list of the formats, while any is ticked. The commands, the query and what a save writes: [Export on Save](../topics/export-on-save.md).
