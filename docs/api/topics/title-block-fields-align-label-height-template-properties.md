# Title block fields: align, label height, template properties

GitHub mitcad/. A template's field (`title_block.fields[]`) has two more keys, both left out while they are as before, so that every template and design before reads, draws and writes as it did:

- `align`: `left` (the default), `center` or `right`: where the field's label and value sit across its cell. Left: 1.5 mm off the cell's left edge (as before); center: in the cell's middle; right: 1.5 mm off its right edge. The `title-block` group's text items get the anchor `start`, `middle` or `end`, so the sheet, PDF, SVG, DXF and DWG files and print draw them the same.
- `label_height`: the label's height of capitals, mm (2 when left out; more than 0). The label stays 1.5 mm under the cell's top.

A template has its own **properties** (`properties`, left out while empty): `[{"name": "Checked By", "default": "QA"}, {"name": "Customer"}]` (`default` left out while empty). A field's `{Checked By}` shows the sheet's value, else the template's default, else the component's property of that name (as any other name before). Names are matched without their case and the spaces around them. Refused (`check`): an empty name, one with a brace, two of one name, a name a field fills in by itself (`TITLE_NAMES`: `title`, `name`, `drawing`, `number`, `part_number`, `description`, `author`, `date`, `scale`, `sheet`, `sheet_number`, `sheets`, `size`, `units`, `projection`, `revision`, `release`, `material`, `mass`) and a `param:` name.

A sheet's values: the sheet's `title_block` has `properties`, an object of names and values (left out while empty). `edit_drawing_sheet`'s (and `add_drawing_sheet`'s) `title_block` takes `properties`: each name given is set, an empty value clears it, the names not given are kept; a name refused as above is refused. A new sheet starts with the last sheet's values, as with its title.

| Command | Fields | Result |
|---|---|---|
| `edit_drawing_title_block` | as before, and `properties` (the template's own properties, replacing its list; as they are when left out) | as before |
| `edit_drawing_sheet` | `title_block.properties`: `{"Checked By": "JD"}` | as before |

The `drawing` query's sheet `template` gives `properties`; `drawing_templates` lists them in a template's data; `save_drawing_template` keeps them (not the sheet's values).

```json
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 36,
  "fields": [{"label": "CHECKED BY", "text": "{Checked By}", "at": [0, 30], "size": [50, 6],
              "align": "center", "label_height": 1.8}]},
 "properties": [{"name": "Checked By", "default": "QA"}]}
{"cmd": "edit_drawing_sheet", "drawing": "D1", "title_block": {"properties": {"Checked By": "JD"}}}
```
