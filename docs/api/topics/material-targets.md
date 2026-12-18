# Material targets

The application's Material menus of a component assign the component's bodies with it, ask first when they differ, and send a linked design's materials to its source under the Assembly policy ("Material on a component's bodies"). Nothing changes.

| Query | Fields | Answer |
|---|---|---|
| `material_targets` | `component` (a uid) or `bodies` (uids) | `{component, default, source_edits, bodies, shared, mixed, bindings, overrides, source_link}` |

- `component`: the bodies the component owns directly at the marker, in the order of their uids: hidden bodies too, each once however many times the component is placed, never the bodies of its child components, and not a linked design's envelope body. A component with no bodies of its own has none. `bodies`: those bodies, each once (after the component's when both are given).
- `default`: the component's own default material (`set_component_material`), null without one or for `bodies`.
- `source_edits`: the root follows the Assembly preset (`policy`'s `preset` `assembly`): a linked design's materials are edited in that design (Edit in Place, Open Linked Design), not overridden here.
- Each of `bodies`: `uid`, `name`, `component`, `visible`, `material` (what it is made of as the `body_material` query finds it, null when nothing names one: never the built-in default), `material_name`, `source` (`body`, `component` or `default`, as `body_material`'s), `own` (its own assignment, null without), `expression` (its material binding, null without). A body a linked design makes (a component linked from a file, or a component of such a design linked with its components; not a library part) has `linked` (that linked component), `given` and `given_name` (the material the design gives it when the link was last read, null for none) and `override` (a material set on it here, or a binding, that differs from what the design gives: kept by Update Link).
- `shared`: the material every body is made of when they agree (null when none names one or they differ); `mixed`: they differ; `bindings`: how many have a material binding; `overrides`: how many linked bodies override their source; `source_link`: the first linked component among them (null for none).

```json
{"query": "material_targets", "component": "C2"}
```

```json
{"component": "C2", "default": null, "source_edits": false,
 "bodies": [{"uid": "F4.b0", "name": "Body1", "component": "C2", "visible": true,
             "material": "pla", "material_name": "PLA", "source": "body",
             "own": "pla", "expression": null},
            {"uid": "F5.b0", "name": "Body2", "component": "C2", "visible": false,
             "material": "aluminum", "material_name": "Aluminum", "source": "body",
             "own": "aluminum", "expression": "'aluminum'"}],
 "shared": null, "mixed": true, "bindings": 1, "overrides": 0, "source_link": null}
```

A Material pick on such a component is the bodies' `set_body_material` commands as one undo step (the application's `merge_undo`); Undo brings back every earlier assignment and binding. The component's default stays as it was. A drawing of the component names the materials of the bodies its views show in the MATERIAL field and `{material}` (`drawing`'s title fields), so it follows the pick without retyping; a `Material` property stays the field's override.
