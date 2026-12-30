# `cam_thread_standard`

Gives a standard thread's numbers for lathe threading, outside or in a bore: its form, pitch, diameters at both ends and the depth the toolpath takes, without changing the design.

A query of [Turn Threading from the thread table](../topics/turn-threading-from-the-thread-table.md). Asked as `{"query": "cam_thread_standard", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "designation": "M10x1.5",
  "query": "cam_thread_standard",
  "standard": "iso_metric"
}
```

## Result

Arguments: `standard` (as `thread_sizes`; `iso_metric` when left out), `designation`, `inside` (false), `length` (the length X2 is worked out over; a taper pipe thread's standard length when left out), `pitch` (the pitch the depth is for; the standard's when left out), `tool_angle` (the tool's included angle; the form's when left out), `tip_radius` (a partial-profile insert's); without `designation`, a thread typed without a standard: `pitch` needed ("Give the thread's pitch."), `tool_angle` 60 when left out

A standard thread's numbers as Threading's panel fills them: `designation`, `form` (`iso`, `whitworth`, `npt`, `trapezoidal`), `angle` (the form's), `pitch`, `diameter` (X1: the major diameter outside, the basic minor diameter inside, `d - P` for a trapezoidal nut; a taper pipe thread's at its small end outside and its opening inside), `diameter_end` (X2 over `length`), `length` (none for a straight thread given none), `taper` (the change of the diameter per mm along the axis: 0.0625, or 0), `full_depth` (a full-profile insert's at `pitch`), `depth` (the depth the generation takes when it is left out) or, when the generation would refuse it, `depth_problem` (why, in words: also a `tip_radius` below 0, the other numbers still given). Without `designation` only `full_depth` and `depth` or `depth_problem` at `pitch`, as the generation takes them without a standard (Threading's panel passes the tip the operation's depth takes). Refused in words: a size not in the table, a multi-start thread, `custom`, a `length` not above zero

## Refusals and errors

- A standard thread's numbers as Threading's panel fills them: `designation`, `form` (`iso`, `whitworth`, `npt`, `trapezoidal`), `angle` (the form's), `pitch`, `diameter` (X1: the major diameter outside, the basic minor diameter inside, `d - P` for a trapezoidal nut; a taper pipe thread's at its small end outside and its opening inside), `diameter_end` (X2 over `length`), `length` (none for a straight thread given none), `taper` (the change of the diameter per mm along the axis: 0.0625, or 0), `full_depth` (a full-profile insert's at `pitch`), `depth` (the depth the generation takes when it is left out) or, when the generation would refuse it, `depth_problem` (why, in words: also a `tip_radius` below 0, the other numbers still given).
- Refused in words: a size not in the table, a multi-start thread, `custom`, a `length` not above zero

## Also described in

- [Finer metric pitches of ISO 261](../topics/finer-metric-pitches-of-iso-261.md)
- [Third choice and lock nut threads](../topics/third-choice-and-lock-nut-threads.md)
- [CAM: Thread Milling › A Thread Milling's kind](../topics/cam-thread-milling.md#a-thread-millings-kind)
