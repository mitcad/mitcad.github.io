# Components copied into another design

Paste New of components from another design: the query `copy_components` takes them with their history, the command `paste_components` makes independent copies of them. The visible bodies alone: [`copy_bodies`](../topics/queries.md#copy_bodies) and [`paste_bodies`](../topics/commands.md#paste_bodies).

## copy_components

| Query | Fields | Result |
|---|---|---|
| `copy_components` | `occurrences` (occurrence paths, uids or names; one inside another chosen one comes with that one only) | `design` (the chosen components as a design file's text), `folder` (the folder of the design copied from; left out for one never saved), `names` (the chosen occurrences' names), `notes` (what the copy does not have, a line each; left out when there is nothing to say) |

```json
{"query": "copy_components", "occurrences": ["O1"]}
```

- **What it takes.** The components as they are at the timeline marker, edits that are not saved included: with everything placed in them, their features before the marker, the parameters these use, names, properties, materials, appearances and what is drawn or written on them. A component placed more than once stays one component. The design does not change, and nothing in the answer refers back to it.
- **Placements.** Each chosen occurrence is where it is in the design now. A joint outside the chosen components does not come along; what it placed stays where it is, as after Delete. A joint inside them comes along; one between two chosen ones is in the assembly around them and does not, which `notes` says.
- **The feature that made a chosen component** (New Component of an Extrude in the root) comes along with the sketches and construction geometry it uses, into the active component.
- **What needs something outside.** A component with a feature on geometry outside the chosen components, or that a feature outside changes, comes as its bodies (one [base](../topics/feature-definitions.md#base) feature); so does one whose maker uses bodies. Another feature that needs something outside, such as a sketch or a joint, is left out. `notes` names both.
- **Refused** in words: nothing chosen, an occurrence the design does not have, and a component of the assembly shown around a design that is edited in place.

## paste_components

| Command | Fields | Result |
|---|---|---|
| `paste_components` | `copied` (the answer of `copy_components`, unchanged) | `components` (each `component`, `occurrence`, `name`), `component` (the active one), `link_messages` (the copy's `notes`, and what else was left out); undo step `Paste New Slide` or `Paste New 2 Components` |

```json
{"cmd": "paste_components", "copied": {"design": "…", "names": ["Slide:1"]}}
```

- **What it makes.** The components in the active component at the timeline marker, placed in its coordinates as they were in the copied design's, and neither grounded nor hidden. They are no links. Names, parameters, materials and appearances come in as with `insert_component` and `link: false`: a name in use gets the next free one. One undo step.
- **Refused** in words, nothing changed: an active component that cannot change, a policy that does not allow the components there, and a copy that cannot be read. A cancel changes nothing either.
