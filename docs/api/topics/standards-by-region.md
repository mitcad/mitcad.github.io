# Standards by region

`library_show`, `library_search` and `library_build_candidates` give each component its `standards_regions` beside `unit_system`: a list of `"international"`, `"europe"`, `"north_america"`, `"japan"`, `"korea"`, `"china"` and `"india"`, in this order, or null when the region is not known. The `refused` ones of `library_build_candidates` have it too. The pickers' Standards filter hides a component whose regions are all other ones than the one it is on, and never one with `"international"` or null.

```json
{"id": "clevis-pin", "standard": "ISO 2341", "standards_regions": ["international", "japan"], "…": "…"}
```

It is the manifest's `standards_regions` of the component, else what its `standard` and its rows' `standards` name (docs/libraries.md, "Standards by region"). `library_check` refuses another value: the manifest cannot be read. `library_add` keeps the field of the component it replaces.

A component with rows has `regions_by_standard` beside its `standards`: an object with the regions of each of them, those not known left out. By it a picker finds the row's standard of its user's region, and gives it as `library.standard` of `insert_component`:

```json
{"standards": ["ISO 2338", "JIS B 1354"],
 "regions_by_standard": {"ISO 2338": ["international"], "JIS B 1354": ["japan"]}}
```

The cards of `library_components` and the component of `link_target` have `standards_regions` as well. A card that has the field from MitCad Cloud keeps it, without the regions that this version does not know; an empty list there says not known, null here. For a card without it the card's `standard` is read.

**Counts under a choice.** `community_groups` takes `units` (`"metric"` or `"inch"`) and `region` (one of the regions but `"international"`), both optional; any other value counts all. They go to MitCad Cloud as the `unit_system` and `standards_region` of `GET /community-groups`. A service that counts so gives each group, beside `components`, `components_shown`: how many of those the filters on these choices show, by the rules above and those of `unit_system`. A service that does not leaves it out, and the pickers then show no number for a group until its components are read.
