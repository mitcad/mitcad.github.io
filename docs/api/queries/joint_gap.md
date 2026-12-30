# `joint_gap`

Tells whether two joint origins are an outside and an inside threaded end, and then the default Gap, the length the threads share and whether they fit.

A query of [Gap: joints of threaded ends](../topics/gap-joints-of-threaded-ends.md). Asked as `{"query": "joint_gap", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "a": {
    "geometry": "F5",
    "occurrence": "Plug:1"
  },
  "b": {
    "geometry": "F8",
    "occurrence": "Socket:1"
  },
  "flip": true,
  "query": "joint_gap"
}
```

## In the reference

Where origin A and origin B of a joint are the joint origins of an outside and an inside threaded end ([Threaded ends](../topics/threaded-ends.md)), the joint puts the outside end's shoulder at the inside end's rim plus the **gap**. The two lengths of the threads no longer matter to where the parts stand, and the joint holds this again at each recompute: after a size, a table's row or a component is changed.

- `add_joint`'s and the definition's `gap` (a value like `offset`, mm or an expression, 0 or more; 0 is shoulder against rim). Left out, the joint takes the outside end's default, else the inside end's, else 0, and follows it. `Gap must be 0 or more: at 0 the shoulder stands against the rim.`
- An outside end without a shoulder goes in by the smaller of the two usable lengths, less the gap.
- `offset` goes on from there. An `offset` measured from faces (`offset_from`) gives the depth itself, and the gap says nothing then.
- Other joints are as before; a `gap` they have waits until both ends are threaded.
- A design linked with its components takes the depth as it is there into the joint's `offset`.

The `joints` query gives such a joint `threads`, and `joint_gap` answers the same for two origins before a joint is made:

`{"query": "joint_gap", "a": <origin>, "b": <origin>, "flip": false, "gap": 3, "component": "Root"}` (`gap` in mm; `flip`, `gap` and `component` may be left out).

```json
{"query": "joint_gap", "a": {"occurrence": "Plug:1", "geometry": "F5"}, "b": {"occurrence": "Socket:1", "geometry": "F8"}, "flip": true}
→ {"threads": {"outside": "a", "gap": 1, "default_gap": 1, "open": 1, "engagement": 12, "notes": []}}
```

| Field of `threads` | Value |
|---|---|
| `outside` | the side with the outside thread, `a` or `b` |
| `gap`, `default_gap` | the gap in effect and the one the ends give, mm |
| `open` | how far the shoulder is from the rim, its `offset` included, mm |
| `engagement` | the length the two threads share, mm |
| `notes` | what does not fit, each a `note` and its `message`; empty when all is well |

`threads` is null where the two are no such pair. The joint is made with each note, and has its message as a warning whose place is the joint:

| `note` | When |
|---|---|
| `apart` | the gap is as large as the length the threads could share, or larger |
| `beyond` | the outside thread begins past the end of the inside one |
| `same_way` | the two ends point the same way (`flip`) |
| `bottom` | the outside end reaches the end of an inside thread that is not `through` |
| `size` | the diameters or the profiles differ. `R` and `G` fit in `Rp`, and `R` in `G` |
| `pitch`, `hand`, `starts` | these differ |

A `joint_offset_snaps` for `offset` takes the joint's `gap` too, and its `shift` is then where the threaded ends stand, so a panel shows a snap at `value − shift` as for an offset measured from faces.

In the application: Joint's **Gap** field (app/COMMANDS.md, "Joint: Gap between threaded ends").

## Also described in

- [Gap: a threaded end in an ordinary body](../topics/gap-a-threaded-end-in-an-ordinary-body.md)
- [Threaded ends](../topics/threaded-ends.md)
