# `build_frame_welds`

Tells which welds a frame would get at once, which joints are welded or bolted already and which cannot be welded and why.

A query of [All welds of a frame](../topics/all-welds-of-a-frame.md). Asked as `{"query": "build_frame_welds", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "input": {
    "frame": true,
    "members": [
      "C2"
    ]
  },
  "query": "build_frame_welds"
}
```

## Refusals and errors

- Nothing to weld is refused in words.
- The query `build_frame_welds` with `input` (the same fields) tells the same without changing the design, each weld with its `lines` (points in the design's coordinates), and a refusal as `problem`.

## In the reference

`build_weld_frame` welds a frame in one step: a Weld feature wherever two of its members, base plates, end plates, splice plates, gussets and end caps meet.

```json
{"cmd": "build_weld_frame", "members": ["C2"], "frame": true}
{"cmd": "build_weld_frame", "members": ["C2", "C3", "C4"], "size": "3 mm", "bead": "cosmetic",
 "process": "135", "length": 30, "pitch": 80}
```

- `members`: members of the frame, or the component of a frame along sketch lines, which stands for all of them. `frame`: the whole frame they are in, with every member that touches it or that a plate joins to it. A plate or a cap stands for its member; the members' plates and caps are always with them.
- A corner between two parts takes a **fillet**, an edge where both end flush (also a miter) a **groove**.
- `size`: the welds' size; left out, each joint's from its thinner wall: 0.7 times it, 2 mm at least, to the nearest 0.5 mm.
- `bead` (`solid`, the default, or `cosmetic`), `process`, `length` and `pitch` (intermittent welds) are the same for all. Grooves are always cosmetic: a solid one would cut its two components. That is said in `warnings`.
- **Left alone**: a pair of parts that has a Weld already, and the two sides of a bolted joint (an end plate with holes and what it is bolted to, a splice plate with holes and its members).
- **Left out**: parts that meet but cannot be welded, each with the reason; the others are made. A cope with a gap over 0.01 mm leaves its parts apart, and is left out with that reason.

Each weld is an ordinary Weld feature of the Build host's component that follows its parts; together they are one folded timeline group (`<frame> Welds`, else `Welds`) and one undo step, `Weld Frame`.

The answer: `welds` (`uid`, `kind`, `components`, `size`, `length`), `count`, `group`, `welded` and `bolted` (how many pairs were left alone), `left_out` (`components`, `names`, `reason`) and `warnings`. Nothing to weld is refused in words. The query `build_frame_welds` with `input` (the same fields) tells the same without changing the design, each weld with its `lines` (points in the design's coordinates), and a refusal as `problem`.
