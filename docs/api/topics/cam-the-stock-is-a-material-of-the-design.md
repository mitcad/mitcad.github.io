# CAM: the stock is a material of the design

A setup's `stock_material` (`cam_setup_add`, `cam_setup_edit`, `cam_setup_work`) is one of

| Value | The stock is |
|---|---|
| `{"from": "body"}` | the Stock Body's material when the stock is a body that has one, else the one material of the bodies the setup machines, each as the `body_material` query resolves it. It follows them. A new setup starts with it |
| `{"material": "<id>"}` | a material of the design or a built-in one, picked by hand |
| `null` | not given: the operations take their tools' plain speeds |

The texts `"from_body"`, a material's id, and a cutting group's word of before (`"aluminium_6061"`) are read too; a word means the built-in material that cuts like it (`aluminum`). With `library` (`base`, `user`, `project`) and `project` beside `setup` or `changes` the material is that library's item: it is copied into the design, or the design's copy of it taken, in the same undo step. Refused: "there is no material cheese".

A new setup without `stock_material` starts From Body; when its bodies have no material, with the one picked for the newest setup of the same bodies. A lathe's setups have none.

`cam_setups` gives the choice as `stock_material` (left out when not given) and what it means now as `stock_material_now`, null when not given:

| Field | Meaning |
|---|---|
| `from` | `body` or `picked` |
| `id`, `name`, `appearance` | the material |
| `group`, `cuts_like` | its cutting group's word and name; null when it has none |
| `own_numbers` | it has cutting numbers of its own |
| `source`, `owner` | From Body: whose it is (`stock_body`, `body`, `component`, `design`), and that one's name |
| `missing` | why there is no material: `no_material`, `several`, `gone` |
| `body_material` | `{id, name}` of the bodies', beside one picked by hand |
| `warning`, `help` | what to see to, in words, and what helps: `choose` a material, `from_body`, `set_values` (its cutting values) |

`cam_setup_work` answers both for the fields asked, before anything is changed; without `setup` and `stock_material` they are what a new setup starts with. A warning stops nothing.

**Which speeds.** An operation's empty speeds take its tool's `cutting_data` row for the material's group, else the tool's `cutting`. A material with numbers of its own takes the tool's row for that material instead: `design_cutting_data: [{material: "<id>", spindle_rpm, feed, plunge_feed}]` of `cam_tool_put`, left out to keep the tool's (a row of `cutting_data` whose `material` is no cutting group is taken as one). Such rows stay in the design: `cam_machine_to_library`, `cam_library_tool_put` and `cam_tool_library_tool_put` leave them out and say so in `note`, and `cam_design_tool_update` keeps the design's.

**Out of date.** Not the material but the speeds an operation takes count in its fingerprint: another material on the body makes exactly the operations `out_of_date` whose speeds change.

**What a material cuts like** is its `machining` ([Materials](../topics/materials.md)). The groups: `steel_1040`, `steel_4140`, `stainless_304`, `stainless_316`, `aluminium_6061`, `aluminium_7075`, `brass_c360`, `copper_c110`, `plastic`, `softwood`, `hardwood`, `mdf`, `plywood`, `titanium_6al4v`, `cast_iron_gray`. They are the keys of `cutting_data`, of the shop's `cam/cutting-data.json` and of the calculator's table, and are no materials.

Example: a setup of the body's material, then stock of another alloy on purpose:

```json
[
  {"cmd": "set_body_material", "uid": "F1.b0", "material": "aluminum"},
  {"cmd": "cam_setup_add", "setup": {"machine": "mill"}},
  {"cmd": "cam_setup_edit", "setup": 1, "changes": {"stock_material": {"material": "aluminum_7075"}}}
]
```
