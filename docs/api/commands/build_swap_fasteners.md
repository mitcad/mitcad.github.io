# `build_swap_fasteners`

Swaps fasteners in place for another fastener; a connector's keep clear of each other along elongated holes.

A command of [BUILD: choosing and swapping fasteners](../topics/build-choosing-and-swapping-fasteners.md). Run as `{"cmd": "build_swap_fasteners", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `fasteners` | array of string |  |  | yes | The fasteners to swap (components) |
| `part` | object |  |  | yes | The fastener they become; its config the size (left out: a wood fastener sized from the members it joins, another its default row): {"source": "S<n>", "config"} reuses a source of the design; {"library", "component", "config"} takes a component of a library installed in MitCad |

- MCP runs it with part.source, a source the design has ("S1": the library_parts query lists them), or with part.library and part.component, a component of a library installed in MitCad (the installed_libraries query lists them; read from this computer, never fetched); a library that is not installed is refused: install it in MitCad first.

## Example

```json
{
  "cmd": "build_swap_fasteners",
  "fasteners": [
    "C41",
    "C42"
  ],
  "part": {
    "config": "M6x16",
    "source": "S4"
  }
}
```

## Result

the swapped components, their sizes, warnings and designation, and clashes with the fasteners that still touch. model_reference {"section": "BUILD: choosing and swapping fasteners"}.

## Refusals and errors

- Another part is refused (`... is no fastener`).

## In the reference

The wood fastener of a timber frame and of a spacing set, its size and count, and fasteners of a design made from another fastener where they are. The app's Timber tool chooses them in its Frame and Spacing modes, Swap Fastener swaps them (*Timber* and *Swap Fastener*).

**A frame's fastener.** `build_frame` (and a frame's `build_edit`) takes `fastener` (a wood screw or nail, *Wood fasteners*) and `fastener_count` (how many at each junction, default 2). With a row in `fastener.config` every junction gets that size (a nail `3.1x90`); without one each junction's are sized from its members, as `build_connect` sizes them. The definition keeps both: a frame laid out again drives the same fastener, size and count. The warnings are `build_connect`'s (the first ten). The fasteners of all the junctions are placed together and the design is computed once for them; a frame, or a spacing set, that is cancelled while they are computed is not placed at all.

**The default fastener**. The model takes the fastener it is given; without `fastener` a frame has none. The app's Timber tool sends, until the user chooses another, the library's default wood fastener: the one marked `wood.default` (*Timber parts*; `library_build_candidates` with `kind: wood` lists it first). MitCad's library marks **Wood screw, countersunk**, seated by its head's top (flush with the wood, *Seating* below), not the pan-head **Connector screw** (`head_underside`, for a metal connector's plate), which by name came first and stood proud of every default frame. Without a mark the app takes the first screw seated by its head's top.

**A spacing set's fasteners.** `build_place` with `spacing` takes `spacing.fastener` and `spacing.fastener_count` (as a frame's; none: no fasteners, the default). Each member is then fastened to its hosts: at every junction of a member with a part outside the set that has no connector (a joist on the beams it stands on and reaches, a deck board on each joist it crosses), `fastener_count` of them as `build_connect` drives them, in the same undo step as the set. The answer adds `fasteners`, the junctions fastened, and its `warnings` the fasteners'. The set keeps them in its definition: `build_edit` with `spacing` (which may change `fastener` and `fastener_count`) takes the set's fasteners away and drives them anew with the members, in its one undo step, and answers `fasteners` too; `build_remove` with `"set": true` removes them with the set. A set's fasteners are the wood fasteners at junctions of exactly one of its members with another part; one connected there by hand is taken away with them when the set is laid out again.

```json
{"cmd": "build_swap_fasteners", "fasteners": ["C41", "C42"],
 "part": {"library": "mitcad-parts", "url": "...", "rev": "...", "component": "ring-nail",
          "config": "3.1x90"}}
```

**Swapping fasteners.** `build_swap_fasteners` makes each fastener of `fasteners` (components of role `fastener`) from `part`, in place: the component, its occurrence, its derived part (another source and row), its joint (holding it by the new part's frame of the same kind) and its junction stay, so it stays where it is and what removes or lists it finds it where it was; its name becomes the new designation. One undo step, `Swap 2 fasteners for Ring nail 3.1x90`.

- **Which can replace which.** A wood screw or nail (a `wood` block) only another wood fastener (`... is no wood screw or nail: C41 is driven into timber`); a connector's nut, screw or washer only another fastener without `wood`, and when both name slot `systems`, one that fits (`the systems do not fit: ...`). Another part is refused (`... is no fastener`).
- **The size.** `part.config` names the row. Left out, a wood fastener at a junction is sized from the junction's members as `build_connect` sizes it (once per junction); one without a junction (a hanger's screws) and a connector's fastener take the source's default row.
- **The warnings** of each wood fastener at its junction for the new size, as `build_connect` gives them (embedment, edges, the member's end, through), numbered by the fastener's place at its junction.
- **Clear of each other.** A connector's fasteners move along elongated holes where the new size would touch another, in the same undo step ([Connector fasteners kept clear](../topics/a-sketchs-region-as-a-profiles-section.md#connector-fasteners-kept-clear)).
- The answer: `swapped` (the components), `count`, `designation`, `sizes` (`[{component, config, diameter, length}]`, the diameter and length a wood fastener's) and `warnings`; `clashes` and `notices` when a connector's fasteners still touch.

## Also described in

- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [BUILD: profile assemblies › A part's automatic name › The standard a part is named by](../topics/build-profile-assemblies.md#the-standard-a-part-is-named-by)
- [A sketch's region as a profile's section › Connector fasteners kept clear](../topics/a-sketchs-region-as-a-profiles-section.md#connector-fasteners-kept-clear)
- [Another part for placed profiles](../topics/another-part-for-placed-profiles.md)
