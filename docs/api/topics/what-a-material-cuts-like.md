# What a material cuts like

A material's `machining` is what the CAM cuts it by:

| Field | Meaning |
|---|---|
| `group` | the cutting group whose speeds and chip loads it takes, one of the [words](../topics/cam-the-stock-is-a-material-of-the-design.md) (`aluminium_6061`, ...); left out: it has no cutting values |
| `numbers` | numbers of its own over the shop's and MitCad's for the group, each optional and above zero: `carbide_vc`, `hss_vc`, `carbide_drill_vc`, `hss_drill_vc`, `tap_vc` (cutting speeds, m/min), `carbide_fz10`, `hss_fz10` (a 10 mm mill's chip load, mm per tooth), `carbide_drill_f10`, `hss_drill_f10` (a 10 mm drill's feed, mm per turn) |

`create_material` and `edit_material` take the fields to change: `machining: {"group": "titanium_6al4v"}`, `{"numbers": {"carbide_vc": 55, "tap_vc": null}}`; null takes one away, `"numbers": null` all numbers, `"machining": null` all of it. A copy (`based_on`) keeps its source's; a new material has none, whatever its name. Refused: a word that is no group, a number that is not above zero, a built-in material.

`materials`, `body_material`, `library_items` and `material_dataset` give `machining`; the first two also `cuts_like`, the group's name ("Aluminum 6061"). Library copies and updates, the files of materials and the comparison of versions (by the group's name) have it. The design file writes it with the material only when it says something.
