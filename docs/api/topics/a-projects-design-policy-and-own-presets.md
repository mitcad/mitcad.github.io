# A project's design policy and own presets

A design policy (Design policy) belongs to each owner of one design. A project can add a policy of its own for its designs, and a user can save presets of their own besides `hybrid`, `assembly` and `part`.

**Own presets.** An own preset is a set of the nine settings saved under a name: at most 80 characters, no control characters, never a built-in preset's id or label (`hybrid`, `assembly`, `part`, `defaults`, `Hybrid`, `Assembly`, `Component`, `Custom`, in any case). The application keeps them (the user's own) and hands them to the model for the whole process (the bridge's `set_own_design_presets`, a JSON list of `{name, policy}`). Wherever a preset is named, an own preset's name (in any case) is taken too: `set_policy`'s and the `policy` query's `preset`, `create_component`'s `policy`, the projects' `new_design`'s `preset` and the bridge's `new_design_document_with`. The project's stored presets are looked up first, then the user's. The `policy` query's and `set_policy`'s `policy` gain `own_preset`: the name of the own preset whose settings it has exactly, or null; the `policy` query's `presets` lists the own presets after the built-in ones, each with `own: true` and its `policy`. A new design of an own preset is the root alone, active, with its settings (as Assembly and Component start); an own preset with exactly a built-in preset's settings starts as that one.

**A project's design policy** is a shared setting of the project, `design_policy` in its marker (`project_settings`, `set_project_settings`, `mitcad-cli project settings`), recorded as a version when it changes (`Change project settings: design policy Assembly, enforced: Assembly or Component`; `design policy off`):

```json
{"design_policy": {"default": "assembly", "enforced": true,
                   "allowed": ["assembly", "part"],
                   "presets": [{"name": "Sealed parts", "policy": {"components": false, ...}}]}}
```

- `default`: the preset new designs start with, a built-in id (`defaults` read as `hybrid`) or an own preset's name.
- `enforced` (default false). Soft: the policy is only the template of new designs. Enforced: `allowed` lists the presets the roots of the project's designs keep within (default: the default preset alone; the default must be one of them).
- `presets`: the own presets the policy names, by value: an own preset of the user named in `default` or `allowed` is stored with its settings, so that everyone who opens the project gets the same policy without having the preset. Presets nothing names are not kept.

`set_project_settings` merges it field by field; null turns it off. A marker with a policy that cannot be read (an unknown preset, the default not allowed) turns it off with a problem.

**Enforced: the root of each design.** A root's policy fits when it is within an allowed preset: it allows nothing the preset does not (it may be stricter; without sketches the first sketch's own attachment is not compared, as for the `assembly` preset). A change of the root's policy is refused when the new root does not fit, is not at least as strict as before, and is not nearer to the allowed presets than before (counted as the settings it allows beyond the nearest allowed preset). So a design that does not match yet (made before the policy, copied into the project, saved into its folder) stays as it is and accepts only changes toward the policy. The refusal names what the change would allow: `The project's design policy allows only designs of the Assembly or Component presets: this change would allow sketches in the root, which the Assembly preset does not.`, with `This design does not match the policy yet, so only changes toward it are accepted.` for such a design. Components inside a design keep policies of their own and are not held.

The model knows no project: the document is given its project's policy. Opening a design file (`from_json_at`, the bridge's `load_design` and `load_document_at`) reads it from the marker of the project the file is in; the application gives it again after Save As and after a change of Project Settings (the bridge's `use_project_policy(path)`).

| Command | Fields | Result |
|---|---|---|
| `set_project_policy` | `policy` (the project's `design_policy`, or null: none) | as the `project_policy` query |

`set_project_policy` is the application's (class `Internal`: an MCP client cannot change the project's rule); it is no undo step and changes nothing in the design.

| Query | Fields | Result |
|---|---|---|
| `project_policy` |  | `policy` (the project's design policy with its `summary`, `Assembly, enforced: Assembly or Component` or `Assembly (soft)`, or null), `preset` (the root's: a built-in id, an own preset's name, or null), `preset_label`, `fits` (false only for a root that does not match an enforced policy) |

The `policy` query of the root under a project's policy adds `project_policy`: `enforced`, `default`, `allowed`, `allowed_text`, `fits` and `refusal` (why the settings asked would be refused, or null); each of its `presets` has `project_allowed` and `project_refusal`.

**New designs in a project** (`new_design`): without `preset` an empty design starts with the project policy's default preset (a design given whole as `text` keeps its own policy); a `preset` an enforced policy does not allow is refused: `The project's design policy allows only designs of the Component or Assembly presets: a new design cannot start as Hybrid.` MCP's `document_new` makes its design with `new_design` without a preset, so with the project's default.

**The designs that do not match** (`design_policy_report`, a command of Local and Cloud projects): `policy` (with its `summary`, or null), `designs` (how many design files the project holds), `not_matching`, `designs_not_matching` (each `path`, its root's `preset` and `preset_label`; sorted by path, at most 1000 named) and `unreadable` (`path`, `problem`). Soft or no policy: none. Nothing is rewritten.

Not held: designs linked from another project or a library keep their own policies; a design policy grants or refuses no access. Undo and redo take the design back to states it had, also to a root the policy would refuse now.
