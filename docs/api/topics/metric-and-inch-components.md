# Metric and inch components

`library_show`, `library_search` and `library_build_candidates` give each component its `unit_system`: `"metric"`, `"inch"`, `"both"`, or null when it is not known. The `refused` ones of `library_build_candidates` have it too. The pickers' Units filter hides a component that is wholly of the other system, and no other.

```json
{"id": "inch-hex-nut", "standard": "ASME B18.2.2", "unit_system": "inch", "…": "…"}
```

It is the manifest's `unit_system` of the component, else what its clear signs say, and `"both"` for a component with a `piping` block (docs/libraries.md, "Metric and inch components"). `library_check` refuses another value: the manifest cannot be read. `library_add` keeps the field of the component it replaces.

The cards of `library_components` and the component of `link_target` have the field as well. MitCad Cloud's cards do not give it: the card's `standard`, `tags`, `category` and `group` are read for the same signs. A card that has a `unit_system` keeps it. The `components` of `community_groups` count all of them, metric and inch; `components_shown` those of a choice ([Standards by region](../topics/standards-by-region.md)).
