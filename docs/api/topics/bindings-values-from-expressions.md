# Bindings: values from expressions

A body's appearance and material, a face's appearance, a feature's suppression and the visibility of a body or an occurrence can follow an expression of parameters instead of a value set by hand (docs/configurations.md, "Bindings"). A configuration only sets parameters, and these follow; they work as well in a design without configurations.

| Set by | `expression` | Undo step |
|---|---|---|
| `set_body_appearance` | a text: an appearance id, else the name of one appearance (`switch(Color; 'Black'; 'paint_black'; 'White'; 'Paint - White'; 'plastic_white')`) | `Set Appearance of Body1` |
| `set_face_appearance` | as above, for the faces given | `Set Appearance of Face of Body1` |
| `set_body_material` | a text: a material id, else the name of one material | `Set Material of Body1` |
| `set_body_visible` | a condition: shown while it holds | `Show Body1 When` |

An occurrence's visibility takes a condition the same way: [`set_occurrence_visible`](../topics/components-and-occurrences.md#component-commands-and-queries).

A feature's suppression follows a condition the same way: `suppress_feature` with `expression` ([Timeline and parameters](../topics/commands.md#timeline-and-parameters)), undo step `Suppress Extrude2 When`. The features of a linked design take one too, its base feature among them, as they are suppressed by hand: the condition is this design's and stays through Update Link. Those of the assembly around a design edited in place are refused.

```json
{"cmd": "suppress_feature", "uid": "F3", "expression": "Holes == 'No'"}
{"cmd": "set_body_visible", "uid": "F2.b0", "expression": "Lid == 'Yes'"}
{"cmd": "set_occurrence_visible", "occurrence": "O1", "expression": "w > 40 mm"}
```

- **The value and the expression are alternatives.** A command gives one of them; both are refused. Setting the value by hand removes the expression in the same undo step (`Hide Body1`, `Unsuppress Extrude2`). An empty `expression` removes the expression and keeps the value it gave (`Clear Appearance Expression of Body1`, `Clear Show When of Board:1`, `Clear Suppress When of Extrude2`). The same expression again is no undo step.
- **Checked when set.** The expression must evaluate with the design's parameters: an appearance's or a material's must give a text, a condition a number (true when it is not 0: `Color == 'Black'`, `Length > 1 m`, `and(Tables == 1; Power == 1)`). A condition compares with `==`; a single `=` outside parentheses is refused (`use '==' to compare, not '='`). A text that names no appearance or material is accepted and gives the warning below.
- **Values follow.** Every command settles the bound values after its edit, in the same undo step: changing `Color` in Change Parameters, a configuration row, a CSV import or undo all switch the look. The value is stored next to the expression, so readers that ignore bindings (the exports, older versions) see the value as if it were set by hand.
  - A changed suppression recomputes from that feature on, as `suppress_feature` does; the features before it keep their results.
  - Appearance, material and visibility recompute nothing.
  - A material that follows an expression gives the body the new material's appearance by the rule of [Materials](../topics/materials.md): unless the body's appearance was set by hand or follows an expression of its own.
- **Warnings.** A text that names no appearance or material, or names two, gives the body a warning, and the body has the default look: no appearance of its own (its material's) or no material of its own (its component's). A face shows the body's look. A condition that cannot be evaluated (a text, a parameter that is gone) leaves the value as it was, with a warning.
- **Parameters.** Renames rewrite the expressions (in the rename's undo step). A parameter that a binding uses cannot be deleted: `parameter Color is used by the appearance of Body1`. A feature's own parameter that a binding uses stays as a user parameter when the feature is deleted, unless what is bound goes with the feature: its own body, its own suppression, an occurrence of the component it made.
- **Queries.**
  - `bodies`: `appearance_expr`, `material_expr`, `visible_when` and `face_appearance_exprs` (`{face name: expression}`) when bound, with `dependencies` (the parameters the body's bindings use) and `warnings` (one line each, `appearance: there is no appearance Gloss Purple; the body has the default look`).
  - `timeline` and `feature`: `suppressed_when`, `dependencies` and, when the condition cannot be evaluated, `binding_warning`.
  - `components`: each occurrence of the tree has `visible_when`, `dependencies` and `warnings`.
- **Design file.** A body keeps `appearance_expr`, `material_expr`, `visible_when` and `face_appearance_exprs` beside its values, a feature `suppressed_when` beside `suppressed`, an occurrence `visible_when` beside `visible`. Opening the file settles the values with the file's parameters.
