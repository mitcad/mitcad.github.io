# Property forms

A property form is a named, ordered list of fields that fills in typed properties (Properties) the same way on every component: consistent keys, types and allowed values without typing them each time. Each field writes one property, named by its `set` and `key`, with an `editor`: `text` (kept as typed, leading zeros too), `number` (in the property's unit when it is a quantity), `yes_no`, or `choice` (one of its `choices`). A field may have a `label` (shown instead of the key), a `default` (shown when the owner has no value yet) and be `required`. The design keeps its forms (file field `property_forms`, in the order they were saved); a forms file takes them to another design.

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
