# `default_feature_name`

Gives the name a new feature takes when add_feature gets none, or the one an existing feature takes when its name is taken away.

A query of [The name a feature takes by default](../topics/the-name-a-feature-takes-by-default.md). Asked as `{"query": "default_feature_name", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "def": {
    "type": "extrude"
  },
  "query": "default_feature_name"
}
```

## Refusals and errors

- A type the model does not know is refused, and so are library rules that are not there.

## In the reference

`add_feature` without a `name` gives the feature its default name: the word of its type and a number (`Extrude3`), or by its type with `name_by_kind` ([Joints and motion links named after their type](../topics/joints-and-motion-links-named-after-their-type.md)). Sheet rules copied from a library are named after the library's rules (`Shop 1.5`, or `Shop 1.5 (2)` when the design has that name; [The Sheet Rules Library](../topics/insert-sheet-parts.md#the-sheet-rules-library)). The query `default_feature_name` says which name that is before the feature is added; the application shows it in the name field of a command's panel.

```json
{"query": "default_feature_name", "def": {"type": "extrude"}}
→ {"name": "Extrude3"}
{"query": "default_feature_name", "def": {"type": "joint", "kind": "slider"},
 "uid": "F12", "follow_kind": true}
→ {"name": "Slider1", "after_edit": "Slider1"}
{"query": "default_feature_name", "def": {"type": "sheet_rules",
 "library_rules": {"library": "built_in", "id": "mitcad-aluminum-20"}}}
→ {"name": "Aluminum 2 mm"}
```

- `def`: the definition, or as much of it as is known: its `type`, a joint's `kind`, a motion link's `coupling` with its `type`, sheet rules' `library_rules` (`library`, `id` and the `project`, as `add_feature` takes them). A type the model does not know is refused, and so are library rules that are not there. With `library_rules` the query is of the file IO class, else of the model's.
- `uid`: an existing feature instead of a new one. `name` is then the name it takes when its own is taken away: its own when that is a default name already (`Extrude1` stays `Extrude1`), else the next one, itself not counted; for sheet rules that still come from a library, one after the library's rules. `after_edit` is the name it has after `edit_feature` with this `def` and no `name`: its own, or with `follow_kind` the one after its new type while its name is automatic.
- `name_by_kind`, `follow_kind`: as the command's. Either names a joint and a motion link by its type.

`edit_feature` with **`name`** renames the feature in the edit's undo step (`Edit Base plate`), also when the definition stays as it was; a name given wins over `follow_kind`. The rules are `rename_feature`'s ([Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)).

## Also described in

- [Insert Sheet Parts › The Sheet Rules Library](../topics/insert-sheet-parts.md#the-sheet-rules-library)
