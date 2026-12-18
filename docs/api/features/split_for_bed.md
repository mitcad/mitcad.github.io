# `split_for_bed`

`split_for_bed` with `plane` (a plane reference) cuts the body once at that plane, also when it fits the bed, and puts a connector of `connector` at each of `points` (point references, projected onto…

A feature definition of type `split_for_bed` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Split for the print bed at a plane](../topics/split-for-the-print-bed-at-a-plane.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "connector": "pins",
    "plane": "F4",
    "points": [
      {
        "point": "p1",
        "sketch": "F5"
      }
    ],
    "type": "split_for_bed"
  }
}
```

## In the reference

`split_for_bed` with `plane` (a plane reference) cuts the body once at that plane, also when it fits the bed, and puts a connector of `connector` at each of `points` (point references, projected onto the plane); `flip` turns the connectors' direction, the plane's normal, round. A point without material around its connector is left out with a warning that marks it (a `point` place), never moved. Fields, defaults and messages: split-for-bed.md, By Plane.

```json
{"type": "split_for_bed", "body": "F2.b0", "plane": "F4", "points": [{"sketch": "F5", "point": "p1"}], "connector": "pins"}
```
