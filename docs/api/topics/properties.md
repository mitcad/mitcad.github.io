# Properties

A property is a key in a named set with a typed value and its source: `Identity / Mark = W-12`, `Pset_WallCommon / FireRating = EI60`, as IFC groups them, so that an export can map them directly. Properties are on three levels:

- a **component** (`C2`, `C0` the root): the definition's, shared by its occurrences;
- an **occurrence** (`O3`): its own values; it shows its component's as inherited, and its own value of a set and key overrides the component's for it only;
- a **body** (`F7.b0`).

An owner is given by its id or by its name (a component's, an occurrence's `Wall:2` or path from the root `O1/O4`, a body's at the marker). Set names and keys compare without regard to case; a key has no `/` (it separates a set from a key in searches; an import writes one as `∕`).

**Types.** The standard types are `text`, `integer`, `number` (a plain number, optionally with a `unit` label of its own that is shown and not converted, `W/(m²·K)`), `length` (kept in mm), `area` (mm²), `volume` (mm³), `mass` (kg), `angle` (radians), `boolean` (yes/no; `yes/no` and `bool` name it too) and `date` (`YYYY-MM-DD`). An **own type** is defined in the design: a `name` (not a standard type's), a `base` standard type, optional allowed `values` (a property of the type is then edited as a choice and refuses any other value), an optional `unit` (a quantity's shown unit, `m`, `deg`, `g`; a number's label) and `default`, and a `description`.

**Values in commands.** A JSON number of a quantity is canonical (mm, mm², mm³, kg, radians); text is read in the type's unit, else the design's (`set_units`: a bare `1.2` in a metre design is 1.2 m), unless it names its own (`1.2 m`, `2 m^2`, `500 g`, `30 deg`; a decimal comma works). `yes`/`no`, `true`/`false`, `1`/`0` for yes/no; integers and numbers as text too. A value of another dimension or kind is refused.

**Sources.** Every value records where it came from: `user`, `rvt`, `ifc`, `ipt`, `f3d` (the imports), `3mf` (a slicer's print settings, [Print profiles](../topics/print-profiles.md)), `library` (a library or BUILD part's data), `pcb` (a linked board's file), `linked` (a linked design's, [Linked designs' properties](../topics/properties.md#linked-designs-properties)) or `computed`. A user's value set over an imported one keeps its source and the value the source gave (`imported` in the file), so the property shows that it differs (`edited`, `source_value`); a value set back to the source's is not edited.

**Worked out, never stored.** `computed` values (the set `Computed`) and `library` values (the set `Library`) are worked out when asked for and never written to the design file, so a recompute leaves the file as it was:

| Level | Computed (only with `computed`) | Library |
|---|---|---|
| body | `Volume`, `Area`, `Mass` (its material's density), `Material`, `Thickness` (a sheet metal body's at the marker: its Sheet Rules' thickness) |  |
| component | `Volume`, `Area`, `Mass` (its own bodies and those of every occurrence below it, each placement counted, [An assembly's Volume, Area and Mass](../topics/physical-properties.md#volume-area-and-mass-of-a-component)), `Length` (a BUILD member's), `Kind` ([Bill of Materials kinds](../topics/bills-of-materials.md)), `Thickness` (its own sheet metal bodies' when they all have the same; none when they differ or it has none) | `Designation`, `Supplier`, `Part number`, `Library`, `Version`; a BUILD part's `Material`, `Grade`, `Finish` |
| occurrence | its component's, inherited | its component's, inherited |

A stored value of the same set and key as a library value overrides it (and shows the library's as its source value); the `Computed` set cannot hold stored values. A component's `Bill of Materials / BOM Structure` is worked out and overridden likewise ([BOM Structure and the Bill of Materials' views](../topics/bills-of-materials.md)).

`Thickness` (`length`, read-only, never stored) is a key the `parts_list` query and a drawing's parts list take as a column, a title block field's `{Thickness}`, a search's `Thickness > 1 mm`, and a value a property refers to. The Sheet Rules' thickness stays a parameter slot: a property that shows it refers to the parameter typed there (`{param:Name}`); properties never drive the model.

| Command | Fields | Result |
|---|---|---|
| `set_property` | `owner`, `set`, `key`, `value` (optional with a type that has a default, for an existing property, or with `decimals` alone), `type` (a standard or own type; the property's, else what the value is: text, integer, number, yes/no), `unit` (a quantity's: the unit a number or bare text is in; a number's label), `source` (default `user`; never `computed`), `decimals` (0 to 6, its own decimals; `null` takes them away; [Property value formats](../topics/properties.md#property-value-formats)), and for the `profile` of `Print Printer` or `Print Process` `library` (`base`, `user`, `project`) and `project` ([Print profiles](../topics/print-profiles.md)) | `owner`, `set`, `key`, `type`, `value` (as stored), `edited`, `decimals` when the property has them; a value that refers to other values ([Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)) also `text` (filled in) and, where it names something that is not there, `missing` and `warning`. One undo step `Set <key>` (`Decimals of <key>` for decimals alone), nothing recomputed |
| `remove_property` | `owner`, `set`, `key` | `{}`; an occurrence's component value shows again. Refused when there is none |
| `define_property_type` | `name`, `base`, `values`, `unit`, `default`, `description` | `name`. Refused for a standard type's name, a name taken, a unit of another dimension, values not of the base, a default not among the values |
| `edit_property_type` | `name`, and what changes: `new_name` (its properties follow), `base` (only while no property uses it), `values` (each property's value must stay allowed), `unit` and `default` (`null` removes them), `description` | `name` |
| `remove_property_type` | `name` | `converted`: how many properties keep their values under its base type |

- `set_property`: an empty or blank text for a component's (not the root's) `Part number` or `Description` removes the stored property instead (its standing row shows again; no undo step when none is stored). A value that would refer back to itself is refused ([Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)). A value set over a `linked` one is the user's ([Linked designs' properties](../topics/properties.md#linked-designs-properties)). The `Print` sets take MitCad's print keys ([Print profiles](../topics/print-profiles.md)).

| Query | Fields | Result |
|---|---|---|
| `property_sets` | `body`, `occurrence`, `component` (at least one; the component follows from the occurrence or the body), `computed` (also the computed values) | `levels`, the given ones most specific first: `level` (`body`, `occurrence`, `component`), `owner`, `name`, an occurrence's `component`, `sets`: `name`, `properties`: `set`, `key`, `type`, `base`, `value` (as stored), `text` (in the shown unit, `1.2 m`, written as [Property value formats](../topics/properties.md#property-value-formats) say; a value that refers to other values filled in, with `written`, the value as stored, and `missing` and `warning` where it names something that is not there), `edit_text` (where `text` is rounded or grouped), `unit`, `source`, `read_only` (computed), `inherited`, `overrides`, `edited`, `source_value` (the source's value as text, where it differs), `choices` (an own type's values as text), `standing` (true on a component's empty `Identity/Part number` and `Identity/Description` rows: listed while the component stores no property of that key in any set, never stored, not on the root, an occurrence or a body) |
| `property_types` |  | `standard` (the standard types' names), `types`: `name`, `base`, `values` (`value`, `text`), `unit`, `default`, `description`, `uses` |
| `property_search` | `text`: `Key` or `Set/Key`, with a comparison `=`, `!=`, `<`, `<=`, `>`, `>=` (numbers and dates in order, quantities in units: `Mass > 10 kg`) or `~` (contains), or without one (the key is there) | `matches`: every component, occurrence (with its inherited values) and body at the marker with a matching property, in that order: `level`, `owner`, `name`, `component`, `set`, `key`, `text`, `inherited`. Computed values only when the search names one; a value that refers to other values is compared as it is filled in |

The `properties` query of this API is a different one: the bodies' physical properties ([Analysis queries](../topics/physical-properties.md)).

The design file keeps the own types as `property_types` and the stored properties as `properties`, one entry per owner (`owner`, `sets`: `name`, `properties`: `key`, `type`, `value`, `source` unless `user`, `imported`, `unit`, `decimals`), only for owners the design has (a deleted component's are left out). Copies of components, and a design placed as a component, bring their components', occurrences' and bodies' properties (another design's root's become the new component's) with the own types they use.

## Values that refer to other values

A `text` value may name, in braces as a title block field does, a parameter (`{param:Length}`, a user or a model parameter) or another property of the same owner (`{Key}`, a key in any set, the first stored one; `{Set/Key}`), the computed ones included (`{Mass}`, `{Volume}`, `{Area}`, `{Length}`, `{Thickness}`; a body's `{Material}`, a component's `{Kind}`; a component's `{Mass}`, `{Volume}` and `{Area}` the totals with its sub-components'). An occurrence's reference reads its own values, then its component's; its computed ones are its component's. Only a `text` value refers: a value of another type is read as that type.

- **Stored as written** (`set_property`'s `value`), filled in wherever it is read: the `property_sets` answer's `text` (its `written` the value as stored), `property_search` (compared as filled in), the `parts_list` query's property columns (and so the Build tab's Bill of Materials with its CSV and PDF), a drawing's parts list columns and its `part_number` and `description` cells, title block fields (`{Weight}`), and a parts list row's `part_number` when the Part number refers.
- **The numbers.** A filled-in mass, area or volume, of a property or a computed value, takes the design's decimals of physical quantities (`set_physical_decimals`) as `format_value_with_decimals` gives it; an area or volume parameter too; another parameter as a title block shows it (an angle with `°`); a number with a drawing's decimal separator where the drawing has one, and a parameter's number grouped by three while the design's Thousands separator is on ([Property value formats](../topics/properties.md#property-value-formats)).
- **A number written as one parameter**. A value of a number or quantity type (`number`, `length`, `area`, `volume`, `angle`, and own types based on them) may be exactly one parameter reference, `{param:Name}` and nothing else: stored as written (the file's value is the text), it reads as the parameter's value would as a number typed in: with the property's own decimals (else the design's for an area or volume), in its type's unit, grouped while the Thousands separator is on (`{param:total_length1}` of 12345.6789 mm in a `length` with 3 decimals: `12,345.679 mm`), wherever the property is shown, through `{Key}` on a drawing too; `property_search` compares the parameter's value. The parameter's unit must fit the type: a length for a `length`, an area for an `area`, a volume for a `volume`, an angle for an `angle`, a unitless number for a `number` (its label stays the property's); `set_property` refuses another in words (`the parameter is a length, not an area`, `the parameter is a text, not a length`), and a `mass` takes none (no parameter has a mass unit). A parameter the design lacks is accepted and shows as written with `missing` and the warning below; one whose unit changed since shows as written with a `warning` (`The parameter it refers to is a length, not an area; shown as written`). An own type with listed values checks the parameter's value when it is set. A component linked from the design takes the parameter's value as its number. A whole number, a yes/no and a date take no reference.
- **Names that name nothing** (`{param:Finish}` in a design without Finish, `{Coating}` without such a property) stay as written and are listed in `missing` (each once, as written inside its braces) with a `warning` for a person (`Refers to nothing in this design: {param:Finish}; shown as written`); the `set_property` answer has `text`, `missing` and `warning` likewise. Braces with nothing in them stay as they are.
- **No circles.** A value that would refer back to itself, directly (`A` = `x{A}`) or through other stored values (`A` = `{B}`, `B` = `{A}`), is refused: `B refers to itself through C, A: a value cannot refer back to itself`. A file that holds such a circle opens, and the value stays as written where the circle closes.
- **Renames.** `rename_parameter` (and a value slot's `name = expression`) renames the references to the parameter in every stored property value, in the same undo step, as in drawings' texts.

## Linked designs' properties

A component inserted as Linked (`insert_component` with `link`, the whole design, not chosen parts) takes the stored properties of its component in the linked design: its root's, or its one component's when the design comes in as that component (`single_component`). Every set but the print settings' comes along; each property's source is `linked`, an own type's value under its base type (a number keeping its type's unit label), a value that refers to the design's parameters or stored properties filled in as the design shows it, one that refers to a computed value (`{Mass}`) kept as written, so that the linked component fills it in from its own bodies. A `Part number` and `Description` among them fill the linked component's Identity rows, so the assembly's `parts_list` (`part_number` and its property columns) and a drawing's parts list show them.

When the linked file is read again after it changed (`update_link`, `update_links`, opening, Edit in Place's taking of an edit), the component follows the design: a value the user changed (`set_property` over a `linked` one) stays, the design's kept as its `source_value` (`edited`); a value the user gave the component before the design gave one of the same set and key stays too, of source `linked` with the design's as its source value (the same value: the design's); a value the design stops giving goes unless the user changed it. An unchanged file is not read for them, so a design opens with the values it was saved with. Chosen parts of a design do not take them so; a Copy insert copies the properties as they are (`copy_properties`); a linked board's properties (`pcb`) follow its file.

## Imports

Each import gives the values its file holds with its source; values MitCad does not otherwise use come in as well:

- `.rvt`: each element's bodies get `Identity` (`ElementId`, `GlobalId`, `Category`, `Class`, `Family`, `Type`, `TypeId`, `Level`), `Instance Parameters` (the record's text, number and element id parameters) and `Type Parameters` (its family type's; a wall's type its `Width`, the total of its layers). Parameters are named and typed by their definitions: a project, shared or family parameter by its definition in the file (name, and spec or class), a built-in one by the reader's table of the common ones (`Height`, `Width`, `Thickness`, `Base Offset`, `Mark`, `Type Mark`, ...), else `Parameter <id>`. Lengths, areas, volumes, angles and masses come in as `length`, `area`, `volume`, `angle` and `mass` in the model's units (mm, mm², mm³, radians, kg, converted from the file's feet, square and cubic feet, radians and kilograms), so they show in the design's units; yes/no parameters as `boolean`, integer ones as `integer`, numbers, counts and currencies as `number`. A number of a kind not known or not converted (electrical, mechanical and structural quantities, built-in parameters not in the table, files before the 2021 release, which keep no spec) stays in the file's internal units as a `number` with the unit label `internal units`. An element comes in as bodies of its level's component, with no component of its type, so its type's values are on its bodies too.
- IFC: an element's `Identity` (`GlobalId`, `Class`, `Name`, `ObjectType`), its property sets (single and enumerated values) and element quantities (lengths, areas, volumes, counts, weights, times) in MitCad's units, on its bodies and the occurrences of its type's shape; its type object's property sets (and `Identity / Type`) on the component its type's shape became, and on its own bodies.
- `.ipt` and `.iam`: the summary's (`Title`, `Subject`, `Author`, `Keywords`, `Comments`, `Last Saved By`), the document summary's (`Category`, `Manager`, `Company`), the design tracking set's (`Part Number`, `Material`, `Release`) and the user's own named properties (`User Defined`) on the root; an assembly's parts' on their components.
- `.f3d` dumps that give them: a component's `Part Number` and `Description` (set `Component`).

## Property value formats

How property values' numbers are written where they are shown: the design's decimals of physical quantities, a stored value's own decimals, and the design's Thousands separator. Only the texts change: the stored values, the values typed and every calculation stay as they are.

| Command | Fields | Result |
|---|---|---|
| `set_physical_decimals` | `decimals`: 0 to 6, or `null` (left out) for the automatic texts | `{"decimals"}`; undo step `Physical Properties Precision` (nothing to recompute), none when nothing changes; more than 6 refused (`masses, areas and volumes are shown with 0 to 6 decimals, not 7`) |
| `set_thousands_separator` | `on`: `true` or `false` | `{"decimals", "thousands_separator"}` as the `physical_decimals` query; undo step `Thousands Separator` (nothing to recompute), none when nothing changes |

| Query | Fields | Result |
|---|---|---|
| `physical_decimals` | none | `decimals`: the number of decimals of masses, areas and volumes, or `null` for the automatic texts; `thousands_separator` |

**Decimals of physical quantities.** A design keeps how many decimals masses, areas and volumes are shown with: 0 to 6, or none for the automatic texts (a new design's, and a file without the field). It is saved with the design (file field `physical_decimals`, left out for the automatic texts), so everyone who opens the design, and its exported drawings, read the same texts.

- **Rounded where the text is made**, in the unit it is shown in, with exactly that many decimals: with 2, 1.23648 kg reads `1.24 kg` and 1.2 kg `1.20 kg`; in grams 1236.48 g reads `1236.48 g`.
- **The `properties` query** (Physical Properties) answers `decimals` when the design has them ([Units, decimals and material values](../topics/physical-properties.md#units-decimals-and-material-values)).
- **Drawings' title blocks**: `{mass}` (a stored `Mass` number, else the mass of the bodies the drawing shows) and a field naming a property of the drawing's component whose value is a mass, area or volume number (the computed `Volume` and `Area` too) take them, in the design's mass unit or the property's unit. A stored `Mass` is preferred to the worked-out mass, and one stored as text (a weighed note) is shown as written. An empty field stays empty; the drawing's own Decimals (its dimensions and annotations) is a setting of its own. Exported drawings draw the sheet's texts.
- **A title block's design parameters**: `{param:Name}` whose parameter is an area or a volume (its unit `mm^2`, `cm^3`, …) takes them, rounded in the parameter's unit: with 2, a volume of 1.23648 cm^3 reads `1.24 cm^3`. Other parameters (lengths, angles, unitless numbers, texts) keep their text. The sheet's notes and texts show a parameter as a title block field does (an area or volume with these decimals there too).
- **A drawing's parts list**: a column naming a property of a row's component whose value is a mass, area or volume number (its `Mass` column, stored or computed) takes them, as a title block does: a mass of 1.2 kg reads `1.20 kg`; a `Mass` stored as text is reproduced as written. Exported drawings draw the same cells.
- **The automatic texts**: Physical Properties' mass with 3 decimals, volumes and areas with at most 3; a title block's mass with at most 6; a property value up to 6 decimals, trailing zeros cut.
- An exported script does not set it (it is listed among what the script does not make).

**Own decimals.** A stored property of a number or quantity type (`number`, `length`, `area`, `volume`, `mass`, `angle`, and own types based on them) may have `decimals` of its own, 0 to 6: an optional field of the property in the file (`properties[].sets[].properties[].decimals`), left out when it has none; a file with more than 6, or with decimals on a text, whole number, yes/no or date value, is refused. `set_property` takes `decimals`: a number gives them, `null` takes them away, left out keeps the property's (a new value of an occurrence over its component's takes the component's). Given without a `value`, the value stays as it is and the undo step is named `Decimals of <key>`. Refused in words: `only numbers and quantities have decimals of their own, not a text value`, `a property is shown with 0 to 6 decimals, not 7`, `print settings have no decimals of their own`. The answer has `decimals` when the property has them.

Computed values are never stored: the computed Mass, Area and Volume take the design's, the computed Length and Thickness (no physical quantity) the automatic text. A number written as one parameter reference ([Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)) takes the property's own decimals as a number typed in does. A parameter written directly in a text, a note or a title block field has no own decimals: an area or volume takes the design's, every other number keeps its automatic text, so that existing title blocks and notes read as before.

**Thousands separator.** The file keeps `thousands_separator: true`, left out while off; any other value is refused as damaged. The `properties` answer (Physical Properties) has `thousands_separator: true` while it is on. Whole numbers (`integer`), texts, text parameters and dates are not grouped.

**Where.** The own decimals and the separator apply wherever a stored or computed property value is filled in: the `property_sets` query's `text` (Property Sets; a mass, area or volume there takes the design's decimals too), `{Key}` references in other values, `property_search`'s `text`, the `parts_list` query's `properties` (the Build tab's bill of materials, its CSV and PDF), a drawing's parts list columns, title block fields and the title block's mass; the separator also the parameters in drawings' notes and texts.

**Edited and exported ungrouped.** A `property_sets` entry whose `text` is rounded or grouped has `edit_text`: the value as `format_value` writes it (`1234.5 kg`), what Property Sets edits. While the separator is on, each `parts_list` row with `properties` has `properties_plain`: the same texts never grouped, which the bill of materials' CSV writes so that a spreadsheet reads them as numbers. Typed values are read with a decimal comma or point and no group marks.

The window: app/COMMANDS.md.

## Property forms

A property form is a named, ordered list of fields that fills in typed properties ([Properties](../topics/properties.md)) the same way on every component: consistent keys, types and allowed values without typing them each time. Each field writes one property, named by its `set` and `key`, with an `editor`: `text` (kept as typed, leading zeros too), `number` (in the property's unit when it is a quantity), `yes_no`, or `choice` (one of its `choices`). A field may have a `label` (shown instead of the key), a `default` (shown when the owner has no value yet) and be `required`. The design keeps its forms (file field `property_forms`, in the order they were saved); a forms file takes them to another design.

| Command | Fields | Result |
|---|---|---|
| `save_property_form` | `name`, `fields`: each `set`, `key`, `editor`, and optionally `label`, `choices` (a `choice` field's, at least one, none twice), `default` (text; a number or numeric text; `true`/`false` or `yes`/`no`; one of the choices), `required` | `name`, `fields` (how many). A new form, or the form of that name (case does not matter) replaced in its place; undo step `Save Property Form <name>` (nothing to recompute), none when nothing changes. Refused: no name, no fields, a set and key twice, the `Computed` set or a print settings set, a `choice` field without choices or another field with them, a default its editor does not take |
| `remove_property_form` | `name` | `{}`; undo step `Remove Property Form <name>`. The properties it filled in stay |
| `apply_property_form` | `name`, `owner` (a component, occurrence or body by id or name), `values`: one per field in the form's order (text, a number, `true`/`false`; `null` or blank text for an empty field) | `owner`, `changed` (how many properties changed). Every field is checked first; a blank required field or a value that does not fit refuses the whole form, its message naming each field (`Material number needs a value; Weight needs a number, not “12x”`). Then each value that differs from the one the owner shows is set as an ordinary typed property (`set_property` underneath: the existing property's type when the editor fits it, an own type's allowed values checked, else `text`, `number` or `boolean`), and a blank field removes the owner's own value; all as one undo step `Apply <form>`, none when nothing changes |
| `import_property_forms` | `text`: a forms file's text (the `property_forms` query's `file`) | `names`: its forms, in the file's order, each one new or replacing the design's form of its name. Every form is checked first: one that cannot be kept, or a text that is no forms file, refuses the file. One undo step `Import Property Forms`, none when nothing changes |

| Query | Fields | Result |
|---|---|---|
| `property_forms` | `names` (optional: only these forms) | `forms`: `name`, `fields` as saved; `file`: the text of a forms file with them (`{"format": "mitcad-property-forms", "version": 1, "forms": [...]}`) |
| `property_form` | `name`, `owner`, `values` (optional, as `apply_property_form` takes them) | `name`, `owner`, `fields`: each field's definition with `index`, `label` (the key when none is set), `required`, `value` (the value the owner shows, for `yes_no` true or false, a plain number without its label, a quantity with its unit; else the default; else null), `from` (`value`: the owner's own; `inherited`: its component's on an occurrence, or a library's; `default`; `empty`), `type` (the shown property's). With `values`, also `problems`: `field` (its index), `label`, `message`; empty when the values can be applied |

- **Required is the form's rule.** `set_property` and Property Sets never ask for a required field; only applying the form does.
- **Only what changed is written.** A value equal to the one shown (also an occurrence's inherited one, or a library's) is kept as it is, so applying a form to an occurrence stores only the values that differ from its component's.
- **The keys are ordinary properties**: Property Sets lists them, the search finds them, and a parts list takes them as property columns (`Purchasing/Material number`).
- An exported script does not make the forms (they are listed among what the script does not make). Copying a component or placing a design as a component does not bring its forms; import them with a forms file.

```json
{"cmd": "save_property_form", "name": "Purchasing", "fields": [
  {"set": "Purchasing", "key": "Material number", "editor": "text", "required": true},
  {"set": "Purchasing", "key": "Supplier", "editor": "choice",
   "choices": ["Acme Steel", "Nordic Metals"], "default": "Acme Steel"},
  {"set": "Purchasing", "key": "Weight", "editor": "number"},
  {"set": "Purchasing", "key": "Stocked", "editor": "yes_no", "default": false}]}
{"cmd": "apply_property_form", "name": "Purchasing", "owner": "C1",
 "values": ["000123", "Nordic Metals", "2.5", true]}
→ {"owner": "C1", "changed": 4}
```

The window: app/COMMANDS.md.

## Design properties

The design's summary and statistics (File › Design Properties…).

| Command | Fields | Result |
|---|---|---|
| `set_design_summary` | `title`, `subject`, `author`, `keywords`, `comments` (each optional: a field left out keeps its value; an empty or blank text removes the property) | `changed` (how many changed), `summary` as the query's. One undo step, `Design Properties`; none when nothing changes. A user's text over an imported one keeps the import's value beside it (`edited` in `property_sets`) |

| Query | Fields | Result |
|---|---|---|
| `design_properties` |  | `set` (`Summary`), `summary`: `title`, `subject`, `author`, `keywords`, `comments` (empty where not set), `statistics`: `created`, `last_saved`, `last_saved_by`, `last_saved_with` (null where not known) |

**Summary.** Title, Subject, Author, Keywords and Comments are the root component's property set `Summary` (keys `Title`, `Subject`, `Author`, `Keywords`, `Comments`): the set and keys the `.ipt` import fills ([Imports](../topics/properties.md#imports)), so an imported summary shows in Design Properties… and a summary set there shows in Property Sets…, Find in Design and the title blocks like any property. A drawing's title block falls back to them ([Drawing templates and revisions](../topics/drawing-templates-and-revisions.md)): `title` to the root's `Title` (a component's drawing keeps its own `Title` or its name), `author` to `Summary/Author`, `description` to `Summary/Comments`, where the sheet and the component give none. A version's description (Save with Description) is no part of it.

**Statistics.** When the design was created and last saved, by whom and with which MitCad, written by the application's Save into the design file's `statistics` (`created`, `last_saved` as UTC `YYYY-MM-DDTHH:MM:SSZ`; `last_saved_by`, the operating system's user name; `last_saved_with`, `MitCad 0.18.0`); each left out while unknown. They are kept beside the design's definition, not in it: undo leaves them, a design comparison does not see them, and the commands do not change them.

- A save changes them only when the file changes: one that would write the bytes the file holds (nothing changed, or only the display state of a design in a project) leaves them and the file as they were, so it records no version.
- `created` is set by a new design's first save (also of a design an import made, recovered unsaved work, or a project's new empty design). A design file without statistics has it unknown, and keeps it unknown when saved again.
- `mitcad-cli` and the MCP server's `document_save` write the statistics as the design has them, without stamping them.
