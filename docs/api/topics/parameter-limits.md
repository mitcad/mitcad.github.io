# Parameter limits

Any user or model parameter can have limits, so that a value with a real minimum and maximum needs no `min(max(…))` formula: a driven dimension's reference parameter cannot have them.

- `min` and `max` are expressions in the parameter's unit (a bare number is read in it, as in its expression) and may use other parameters (`"min": "Wall * 2"`); they take part in the dependency order and the cycle check like the expression (`dependencies` lists their parameters too; a limit that uses the parameter itself, or closes a circle through others, is refused as a circular reference; a parameter a limit uses is not deleted, and a rename rewrites the limit).
- `step` is a positive value in the parameter's unit (`1` for whole numbers, `0.2 mm`; it may be an expression too).
- `strict` (default false).

`add_parameter` and `set_parameter` take `min`, `max` and `step` as an expression text or a number (in the parameter's unit), `null` or `""` removing one in `set_parameter`, and `strict` as a boolean; fields left out keep what the parameter has. `set_parameter` with limits and an `expression` (or `value`, `unit`) changes them in one undo step (`Change Limits of Width`), so that a new expression is checked against the new limits; the same limits and expression again are no command.

**The value.** The expression's result is clamped to [min, max] and snapped to the step; the parameter records which limit took effect (`limited`). The step rule: steps are counted from the minimum (from zero when there is none), and a result goes to the nearest step; one halfway between two steps goes to the upper one (`33.5` with steps of 1 from 8 gives 34). A step above the maximum is replaced by the step below it (never below the minimum), so a snapped value always stays within [min, max]. A result within a billionth (relative, at least 1e-9 in mm or rad) of a bound or a step is not limited. When a limit clamps the value, `limited` is `min` or `max` even if the step also moved it.

A **strict** parameter refuses a result outside [min, max] or off its steps instead, as it refuses a wrong unit: `parameter count: 12 is above the maximum 10`, `… 0 is below the minimum 1`, `… 2.5 is not on a step of 1`. Limits that are wrong are refused for every parameter: a limit that does not parse or evaluate, or of another kind (`parameter b: minimum: …`), a minimum above the maximum (`the minimum 20 mm is above the maximum 10 mm`), a step that is not positive.

**The `parameters` query.** A parameter with limits also has:

- `limits`: `min`, `max`, `step` (the expressions as written, or null), `strict`, and for each of `min`, `max`, `step`: `<limit>_value` (evaluated, mm or rad, or null), `<limit>_text` (in the parameter's unit, `"300 mm"`) and `<limit>_number` (the number in the parameter's unit);
- `unclamped` (the expression's result before the limits, mm or rad) and `unclamped_text`; `value` and `text` are the limited value;
- `limited`: `min`, `max`, `step` or null;
- `limit_message`: what the limit did, in words (`Width is limited to its maximum 300 mm (its expression gives 372 mm)`, `Width is rounded to its step of 1 mm: 33 mm (its expression gives 33.3 mm)`), or null;
- `limit_references`: the parameters its limits use.

A parameter without limits has none of these fields. The names `min`, `max`, `step` and `strict` are the same in the commands, the query's `limits` and the design file, for clients that read or write parameter tables (such as a CSV export of the parameters).

**A feature's own limits** of the slots a parameter gives its value to are reported in the same form, as fixed, read-only limits, so that a client can show them before the feature fails: `intrinsic`, a list of `feature` (uid), `feature_name`, `slot`, `fixed` (true), `describe` (`1 to 10000, whole`) and the `<limit>_value`, `_text` and `_number` fields. They are not applied to the parameter (the feature refuses the value). Known ones: a pattern's `quantity` (also `direction1.quantity`), a pattern's or mirror's `scale_copies` and `scales[i].copies` (1 to 10000, whole), a gear's `teeth` (at least 5, whole), `pressure_angle` (10 to 35 degrees) and `profile_shift` (-1 to 0.8).

**Elsewhere.** The `document` query lists the parameters a limit changed in `limited_parameters` (`name`, `limited`, `text`, `unclamped_text`, `message`; left out when there are none). The `sketch` query's dimensions have `limited` and `limit_message` when their parameter's value is limited. The `evaluate` query with `"parameter": "Width"` evaluates the expression as that parameter's new expression, in its unit, and adds `limited`, `limited_value` (mm or rad) and `limited_text`; for a strict parameter a result outside its limits rejects the query with the reason, so a client can say at once that a typed value will be clamped or refused.

**Files, undo and configurations.** The design file stores `min`, `max` and `step` (each only when set) and `"strict": true` with the parameter; a file whose strict parameter's result is outside its limits is refused (`parameters[1]: …`). Limits are part of the parameter, so undo and redo restore them, a copied feature's parameters keep them (with renamed references), and a configuration row, which sets only expressions, is clamped by them (or refused when strict, as the table's `problems` say).
