# `movement_level`

Gives the window's movement level (play, joints or full), the root's design-policy movement and the highest level that policy allows. Nothing changes.

A query of [Movement levels of components](../topics/movement-levels-of-components.md). Asked as `{"query": "movement_level", …}`.

## Fields

none

## Example

```json
{
  "query": "movement_level"
}
```

## Result

`level` (the window's: `play`, `joints` or `full`; `full` in a new document), `movement` (the root's policy setting), `highest` (the highest level that setting allows)

## In the reference

**The window's level.** The application gives it with an Internal command, which an external client cannot send; the query reads it:

```json
{"cmd": "set_movement_level", "level": "joints"}
{"query": "movement_level"}
→ {"level": "joints", "movement": "free", "highest": "full"}
```

The application keeps the level at or below `highest` and a read-only window at `play`; the model checks only what it is given.

## Also described in

- [Movement levels of components](../topics/movement-levels-of-components.md)
