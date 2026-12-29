# `auto_fix`

Picks again the references the features' warnings found again, and fits threads' faces.

A command of [Auto Fix](../topics/auto-fix.md). Run as `{"cmd": "auto_fix", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `features` | array of string |  |  | no | The features; every feature when left out or empty |
| `shared` | one of `parameter`, `own` |  |  | no | What a thread's fit does with a named parameter other places use too: change it (parameter) or give the dimension its own value (own); left out, such a fit is left and choices names it |

## Example

```json
{
  "cmd": "auto_fix"
}
```

```json
{
  "cmd": "auto_fix",
  "features": [
    "F3"
  ],
  "shared": "own"
}
```

## Result

warnings, fixed, changed, followed, left, fitted, choices, label, message.

`warnings` (the reference problems and the thread fit warnings of those features before), `fixed` (those gone after), `changed` and `followed` (the features whose definitions changed; `followed` those not asked for), `left` (each problem left: `feature`, `name`, `message`, `advice`), `fitted` (each face fitted to its thread: `thread`, `name`, `face`, `diameter`, `needed`, `internal`, `source`, `source_name`, `parameter`, `named`, `old` and `new` expression, `others`, `message`), `choices` (the named parameters a fit left for a choice: `feature`, `parameter`, `others`), `filament_faces` (with every feature: the [filament changes at faces](../topics/filament-changes-at-print-heights.md#filament-changes-at-planes-and-faces) an edit renamed, written with the names found), `label` (the undo step's name, null when nothing changed) and `message`: `Auto Fix: 2 of 3 warnings fixed; Hole1: the body has no edge E{…}, pick it again`

## In the reference

A feature whose stored reference is no longer found exactly is computed with what the model found instead and keeps a warning naming both: a region `found as` another region or the sum of several ([Profile references after a sketch change](../topics/profiles.md#profile-references-after-a-sketch-change)), a face, edge or vertex a sketch change renamed ([Faces, edges and vertices a sketch change renamed](../topics/identities-and-names.md#faces-edges-and-vertices-a-sketch-change-renamed)). The definition keeps the old reference, so the warning stays. Auto Fix writes into the definitions what the model found and used, so that the bodies stay as they are and the warnings go:

- The `timeline` query gives a feature whose warnings Auto Fix can write `auto_fix`: how many (left out when none); the application offers Auto Fix then. A thread whose fit would change a named parameter other places use also has `auto_fix_choices` (`parameter`, `others`): the application asks which way first.

## Also described in

- [Auto Fix](../topics/auto-fix.md)
- [Sketch commands › Mirror holds each point once](../topics/sketch-commands.md#mirror-holds-each-point-once)
- [Feature definitions › sweep › A profile that passes through itself](../topics/feature-definitions.md#a-profile-that-passes-through-itself)
- [Feature definitions › Fitting the face to the thread](../topics/feature-definitions.md#fitting-the-face-to-the-thread)
- [Filament changes at print heights › Filament changes at planes and faces](../topics/filament-changes-at-print-heights.md#filament-changes-at-planes-and-faces)
- [Design review](../topics/design-review.md)
