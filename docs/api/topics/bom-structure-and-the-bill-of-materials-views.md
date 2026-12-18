# BOM Structure and the Bill of Materials' views

It is the property `Bill of Materials / BOM Structure` (text) and works as a library's values do: worked out when asked for and never written to the design file, `Purchased` for a library part that is not cut to length (a BUILD part with a length is made from its stock), `Normal` otherwise. A value the user sets with `set_property` in that set and key is stored and overrides it; the property then shows `edited` with the worked-out value as its `source_value` (its `source_of_value` `computed`). The property gives the five `choices`; another value is refused (`BOM Structure is one of Normal, Purchased, Phantom, Reference, Inseparable, not Maybe`), and the set and key are written as here whatever their case.

| Structure | Structured view | Parts-only view | Drawing parts list |
|---|---|---|---|
| `Normal` | listed, numbered, counted; its children below it | listed when it has bodies of its own or nothing below it; its children as parts | listed and numbered |
| `Purchased` | one line item: its children are not listed | one item, its children not listed | at `parts` one item, its children not listed |
| `Phantom` | not listed: its children move up to its level, their quantities multiplied by its own | not listed; its children as parts | at `top` its children are rows at its level (numbered there); at `parts` its children are rows as any |
| `Reference` | listed without an item number, quantity 0, its children not listed; left out of the mass and volume | likewise | listed without a number, `REF` as its quantity; no balloon; at `parts` its children are not listed |
| `Inseparable` | listed with its children below it | one item, its children not listed | at `parts` one item, its children not listed |

**The `parts_list` query** gives each row its `bom_structure` and takes:

| Field |  |
|---|---|
| `bom_structure` | structures (`["Purchased"]`, any case): only rows of these; every one when empty or left out. A structure that is none is refused (`there is no BOM Structure Ghost; the structures are Normal, ...`) |
| `view` | `list` (default: every component, as before), `structured` (as the assembly nests them) or `parts` (the parts the design is made of). Another is refused (`there is no view tree; ...`) |

A filtered answer adds `bom_structures`, the filter as read. A view's rows are those of the list (the same fields and `properties` columns) for each component it lists, with `level` (1 right below the design; deeper in the structured view), `item` (`2`, `2.1`; null for a Reference), `quantity` (how many its parent holds in the structured view, how many the whole design needs in the parts-only view; 0 for a Reference), `placed` (how many times it is placed there, a Reference's too), `bom_structure`, and `mass` (kg; null while a body has no material) and `volume` (mm³) of one: its own bodies and those of what it holds, References left out. The design's own bodies are rows of their own after its components. The answer adds `view` and `totals`: `quantity` (the rows' quantities), `mass` and `volume` of the whole design, References left out. The parts-only view lists the hardware to buy for printable bearings too, each a numbered Purchased item.

A drawing's parts list (`levels` `top` or `parts`, [Tables on drawing views](../topics/tables-on-drawing-views.md)) and its balloons apply the structures as the table above says: the row a body's balloon takes is the one its structures give it (a Phantom's child's own row at `top`, its Purchased or Inseparable ancestor's at `parts`); a balloon on a Reference is broken (`Fixture is a reference: its parts list gives it no number`) and `"balloons": true` places none on it.

```json
[{"cmd": "set_property", "owner": "C2", "set": "Bill of Materials", "key": "BOM Structure", "value": "Phantom"},
 {"query": "parts_list", "view": "structured", "properties": ["BOM Structure"]},
 {"query": "parts_list", "view": "parts", "bom_structure": ["Purchased"]}]
```

The application's Bill of Materials window has the view and the filter (app/COMMANDS.md, *BOM Structure and the Bill of Materials' views*).
