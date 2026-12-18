# A parameter's range tried on a copy

The `parameter_range` query evaluates the design at values of one parameter, by default its min and its max ([Parameter limits](../topics/parameter-limits.md)), without changing the document: each value is set with `set_parameter` on a copy of the document that recomputes from its cached results, and the answer compares the design there with the design at the current value. The document, its undo history, its results and its revision stay as they were. One parameter at a time.

| Query | Fields | Result |
|---|---|---|
| `parameter_range` | `parameter` (name); optional `values` (1 to 50 numbers in mm, radians or plain numbers, as `set_parameter`'s `value`) or `steps` (2 to 50 values evenly from its min to its max, both included; 2 when neither is given), `time_limit_s` (1 to 600 seconds for all values together, default 30) | `parameter`; `current` (`value`, `text`, `body_count`, `bodies`, `failed_features`, `feature_warnings`); `values`, one per value: `value`, `text`, then `changed`, `body_count`, `body_count_change`, `bodies` (`uid`, `name`, `volume`, `bbox` {`min`, `max`}, and `volume_change` and `bbox_change` {`min`, `max`} against the same body now, or `new`; `changed`), `removed_bodies` (`uid`, `name`), `failed_features` (`feature`, `name`, `error`, `new` when it does not fail now), `new_warnings` (`feature`, `name`, `warning` as the feature gives it, `message` as a person reads it), `applied`, `applied_text` and `limited` when the limits held the parameter at another value; or `error` when `set_parameter` refused the value; or `timed_out`; `timing_ms` each; `timed_out`, `timing_ms` and `time_limit_s` of the whole query; changes nothing |

```json
{"query": "parameter_range", "parameter": "HoleOffset", "steps": 3}
```

- A value is set as `set_parameter`'s `value` sets it: limits that are not strict hold it at the min, the max or the step (`applied`, `limited`), a strict limit refuses it (`error`), and the configurations' rules follow it.
- `changed` is true when the body count differs, a body is new or gone, a volume differs by more than a millionth of it, a box corner moves more than 0.000 001 mm, a feature fails or stops failing, or a feature warns of something it does not warn of now (a region found as two regions after a sketch change, `region r{…} found as r{…} + r{…} after a change in Sketch1`). Bodies are those at the timeline marker, in their component's coordinates, as the `bodies` query gives them; without measurements from the geometry kernel a body has no `volume`.
- The time limit covers all values: a value whose recompute is still running when it passes is stopped and, with the values after it, has `timed_out` instead of a result; what was evaluated before is kept in the answer. A cancel of the document's running job rejects the query.
- A text parameter, an unknown name, a parameter without the min or the max (when no `values` are given), `values` and `steps` together, and a time limit out of its range refuse the query.
