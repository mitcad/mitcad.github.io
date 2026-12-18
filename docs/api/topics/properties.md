# Properties

A property is a key in a named set with a typed value and its source: `Identity / Mark = W-12`, `Pset_WallCommon / FireRating = EI60`, as IFC groups them, so that an export can map them directly. Properties are on three levels:

- a **component** (`C2`, `C0` the root): the definition's, shared by its occurrences;
- an **occurrence** (`O3`): its own values; it shows its component's as inherited, and its own value of a set and key overrides the component's for it only;
- a **body** (`F7.b0`).

An owner is given by its id or by its name (a component's, an occurrence's `Wall:2` or path from the root `O1/O4`, a body's at the marker). Set names and keys compare without regard to case; a key has no `/` (it separates a set from a key in searches; an import writes one as `∕`).

**Types.** The standard types are `text`, `integer`, `number` (a plain number, optionally with a `unit` label of its own that is shown and not converted, `W/(m²·K)`), `length` (kept in mm), `area` (mm²), `volume` (mm³), `mass` (kg), `angle` (radians), `boolean` (yes/no; `yes/no` and `bool` name it too) and `date` (`YYYY-MM-DD`). An **own type** is defined in the design: a `name` (not a standard type's), a `base` standard type, optional allowed `values` (a property of the type is then edited as a choice and refuses any other value), an optional `unit` (a quantity's shown unit, `m`, `deg`, `g`; a number's label) and `default`, and a `description`.

**Values in commands.** A JSON number of a quantity is canonical (mm, mm², mm³, kg, radians); text is read in the type's unit, else the design's (`set_units`: a bare `1.2` in a metre design is 1.2 m), unless it names its own (`1.2 m`, `2 m^2`, `500 g`, `30 deg`; a decimal comma works). `yes`/`no`, `true`/`false`, `1`/`0` for yes/no; integers and numbers as text too. A value of another dimension or kind is refused.

**Sources.** Every value records where it came from: `user`, `rvt`, `ifc`, `ipt`, `f3d` (the imports), `3mf` (a slicer's print settings, [Print profiles](../topics/print-profiles.md)), `library` (a library or BUILD part's data), `pcb` (a linked board's file), `linked` (a linked design's) or `computed`. A user's value set over an imported one keeps its source and the value the source gave (`imported` in the file), so the property shows that it differs (`edited`, `source_value`); set back to the source's value it is no longer edited.

**Worked out, never stored.** `computed` values (the set `Computed`) and `library` values (the set `Library`) are worked out when asked for and never written to the design file, so a recompute leaves the file as it was:

| Level | Computed (only with `computed`) | Library |
|---|---|---|
| body | `Volume`, `Area`, `Mass` (its material's density), `Material`, `Thickness` (a sheet metal body's) |  |
| component |  | `Designation`, `Supplier`, `Part number`, `Library`, `Version`; a BUILD part's `Material`, `Grade`, `Finish` |
| occurrence | its component's, inherited | its component's, inherited |

A stored value of the same set and key as a library value overrides it (and shows the library's as its source value); the `Computed` set cannot hold stored values.

| Command | Fields | Result |
|---|---|---|
| `set_property` | `owner`, `set`, `key`, `value` (optional with a type that has a default, or for an existing property), `type` (a standard or own type; the property's, else what the value is: text, integer, number, yes/no), `unit` (a quantity's: the unit a number or bare text is in; a number's label), `source` (default `user`; never `computed`) | `owner`, `set`, `key`, `type`, `value` (as stored), `edited`; a value that refers to other values (`{Mass}`, `{param:Name}`) also `text` (filled in) and, where it names something that is not there, `missing` and `warning`. One undo step, nothing recomputed. An empty or blank text for a component's (not the root's) `Part number` or `Description` removes the stored property instead (its standing row shows again; no step when none is stored). A value that would refer back to itself is refused |
| `remove_property` | `owner`, `set`, `key` | `{}`; an occurrence's component value shows again. Refused when there is none |
| `define_property_type` | `name`, `base`, `values`, `unit`, `default`, `description` | `name`. Refused for a standard type's name, a name taken, a unit of another dimension, values not of the base, a default not among the values |
| `edit_property_type` | `name`, and what changes: `new_name` (its properties follow), `base` (only while no property uses it), `values` (each property's value must stay allowed), `unit` and `default` (`null` removes them), `description` | `name` |
| `remove_property_type` | `name` | `converted`: how many properties keep their values under its base type |

| Query | Fields | Result |
|---|---|---|
| `property_sets` | `body`, `occurrence`, `component` (at least one; the component follows from the occurrence or the body), `computed` (also the computed values) | `levels`, the given ones most specific first: `level` (`body`, `occurrence`, `component`), `owner`, `name`, an occurrence's `component`, `sets`: `name`, `properties`: `set`, `key`, `type`, `base`, `value` (as stored), `text` (in the shown unit, `1.2 m`; a value that refers to other values filled in, with `written`, the value as stored, and `missing` and `warning` where it names something that is not there), `unit`, `source`, `read_only` (computed), `inherited`, `overrides`, `edited`, `source_value` (the source's value as text, where it differs), `choices` (an own type's values as text), `standing` (true on a component's empty `Identity/Part number` and `Identity/Description` rows: listed while the component stores no property of that key in any set, never stored, not on the root, an occurrence or a body) |
| `property_types` |  | `standard` (the standard types' names), `types`: `name`, `base`, `values` (`value`, `text`), `unit`, `default`, `description`, `uses` |
| `property_search` | `text`: `Key` or `Set/Key`, with a comparison `=`, `!=`, `<`, `<=`, `>`, `>=` (numbers and dates in order, quantities in units: `Mass > 10 kg`) or `~` (contains), or without one (the key is there) | `matches`: every component, occurrence (with its inherited values) and body at the marker with a matching property, in that order: `level`, `owner`, `name`, `component`, `set`, `key`, `text`, `inherited`. Computed values only when the search names one; a value that refers to other values is compared as it is filled in |

The `properties` query of this API is a different one: the bodies' physical properties (Analysis queries).

The design file keeps the own types as `property_types` and the stored properties as `properties`, one entry per owner (`owner`, `sets`: `name`, `properties`: `key`, `type`, `value`, `source` unless `user`, `imported`, `unit`), only for owners the design has (a deleted component's are left out). Copies of components, and a design placed as a component, bring their components', occurrences' and bodies' properties (another design's root's become the new component's) with the own types they use.

**Imports.** Each import gives the values its file holds with its source; values MitCad does not otherwise use come in as well:

- `.rvt`: each element's bodies get `Identity` (`ElementId`, `GlobalId`, `Category`, `Class`, `Family`, `Type`, `TypeId`, `Level`), `Instance Parameters` (the record's text, number and element id parameters) and `Type Parameters` (its family type's; a wall's type its `Width`, the total of its layers). Parameters are named and typed by their definitions: a project, shared or family parameter by its definition in the file (name, and spec or class), a built-in one by the reader's table of the common ones (`Height`, `Width`, `Thickness`, `Base Offset`, `Mark`, `Type Mark`, ...), else `Parameter <id>`. Lengths, areas, volumes, angles and masses come in as `length`, `area`, `volume`, `angle` and `mass` in the model's units (mm, mm², mm³, radians, kg, converted from the file's feet, square and cubic feet, radians and kilograms), so they show in the design's units; yes/no parameters as `boolean`, integer ones as `integer`, numbers, counts and currencies as `number`. A number of a kind not known or not converted (electrical, mechanical and structural quantities, built-in parameters not in the table, files before the 2021 release, which keep no spec) stays in the file's internal units as a `number` with the unit label `internal units`. An element comes in as bodies of its level's component, with no component of its type, so its type's values are on its bodies too; were the import to make a component per element type, they would go on it.
- IFC: an element's `Identity` (`GlobalId`, `Class`, `Name`, `ObjectType`), its property sets (single and enumerated values) and element quantities (lengths, areas, volumes, counts, weights, times) in MitCad's units, on its bodies and the occurrences of its type's shape; its type object's property sets (and `Identity / Type`) on the component its type's shape became, and on its own bodies.
- `.ipt` and `.iam`: the summary's (`Title`, `Subject`, `Author`, `Keywords`, `Comments`, `Last Saved By`), the document summary's (`Category`, `Manager`, `Company`), the design tracking set's (`Part Number`, `Material`, `Release`) and the user's own named properties (`User Defined`) on the root; an assembly's parts' on their components.
- `.f3d` dumps that give them: a component's `Part Number` and `Description` (set `Component`).
