# Several values with one rebuild

`set_parameters_together` sets several parameters to plain values as one undo step and evaluates the features once, after the last. It is internal: both MCP servers make it from the `set_parameter` entries next to each other in a command array ("Command arrays"), and external clients are refused it. Each `value` is a number in millimeters or radians or a text, as `set_parameter` takes it.

The values are set in their order, so `changed` lists for each the parameters whose values it changed, as its own `set_parameter` would. With `"together": false` nothing was set and the entries have to be set one by one:

- a parameter is named twice, does not exist or is a text
- a value changes another one of the parameters, or its text refers to a parameter or a table
- a value is refused, for example by a strict limit: the parameter's own `set_parameter` then says why
- the design has configurations, features suppressed by a condition, joints or assembly constraints

The command fails only where the evaluation was canceled or ran out of memory; the design then stays as it was.

```json
{"cmd": "set_parameters_together", "values": [{"name": "L", "value": 60}, {"name": "W", "value": "55 mm"}]}
→ {"together": true, "changed": [["L", "Half"], ["W"]], "recomputed": 7, "error": null}
```
