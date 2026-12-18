# `sketch_loop`

Gives the closed loop of a sketch that a curve belongs to.

A query of [Sketch-wide behaviour › The closed loop of a sketch curve](../topics/sketch-wide-behaviour.md#the-closed-loop-of-a-sketch-curve). Asked as `{"query": "sketch_loop", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "curve": "c3",
  "query": "sketch_loop",
  "sketch": "F1"
}
```

## Refusals and errors

- The geometry is the `sketch` query's: the last evaluation's solve, else solved by the query, linked projections where their sources are; a sketch that does not solve is an error.

## In the reference

`{"query": "sketch_loop", "sketch": "F1", "curve": "c3"}` answers `{"curves": ["c3", "c6", "c8", "c10"]}`: the curves of the smallest closed loop the curve bounds, each once, in the loop's order; what a double-click on the curve selects in the app (app/COMMANDS.md, "Chain selection by a double-click"). The curves of the picked one's kind (construction or not; never both, the sketch's axes and texts left out) are arranged as profile regions are: cut at their crossings, dangling and bridging pieces dropped. Of the regions whose outer loop runs along the curve, the one whose outer loop encloses the least area (its holes counted in) gives the loop, so it passes points where more than two curves meet: on a rectangle with a line leaving one corner, a side gives the four sides. `curves` is empty when the curve bounds no loop (that line, an open polyline), and for a point or an id the sketch's curves lack. The geometry is the `sketch` query's: the last evaluation's solve, else solved by the query, linked projections where their sources are; a sketch that does not solve is an error.
