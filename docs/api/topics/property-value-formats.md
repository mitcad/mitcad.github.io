# Property value formats

How property values' numbers are written where they are shown: a stored number's or quantity's own decimals, and the design's Thousands separator. Only the texts change: the stored values, the values typed and every calculation stay as they are.

**Own decimals.** A stored property of a number or quantity type (`number`, `length`, `area`, `volume`, `mass`, `angle`, and own types based on them) may have `decimals` of its own, 0 to 6: an optional field of the property in the file (`properties[].sets[].properties[].decimals`), left out when it has none and absent in older files; a file with more than 6, or with decimals on a text, whole number, yes/no or date value, is refused. `set_property` takes `decimals`: a number gives them, `null` takes them away, left out keeps the property's (a new value of an occurrence over its component's takes the component's). Given without a `value`, the value stays as it is and the undo step is named `Decimals of <key>`; otherwise `Set <key>` as before. Refused in words: `only numbers and quantities have decimals of their own, not a text value`, `a property is shown with 0 to 6 decimals, not 7`, `print settings have no decimals of their own`. The answer has `decimals` when the property has them.

Computed values (Mass, Area, Volume, Length, Thickness) are never stored and take the design's.

**Thousands separator.**

| Command | Fields | Answer |
|---|---|---|
| `set_thousands_separator` | `on`: `true` or `false` | `{"decimals", "thousands_separator"}` as the query; undo step `Thousands Separator` (nothing to recompute), none when nothing changes |

The `physical_decimals` query's answer has `thousands_separator` beside `decimals`, and the `properties` answer (Physical Properties) `thousands_separator: true` while it is on. The file keeps `thousands_separator: true`, left out while off (off in older files; any other value is refused as damaged).

Whole numbers (`integer`), texts and parameters' values are not grouped.

**Where.** Both apply wherever a stored or computed property value is filled in: the `property_sets` query's `text` (Property Sets; a mass, area or volume there now takes the design's decimals too), `{Key}` references in other values, `property_search`'s `text`, the `parts_list` query's `properties` (the Build tab's bill of materials, its CSV and PDF), a drawing's parts list columns, title block fields and the title block's mass.

**Edited and exported ungrouped.** A `property_sets` entry whose `text` is rounded or grouped has `edit_text`: the value as `format_value` writes it (`1234.5 kg`), what Property Sets edits. While the separator is on, each `parts_list` row with `properties` has `properties_plain`: the same texts never grouped, which the bill of materials' CSV writes so that a spreadsheet reads them as numbers. Typed values are read as before (a decimal comma or point, no group marks).
