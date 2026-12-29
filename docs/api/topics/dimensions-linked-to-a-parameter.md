# Dimensions linked to a parameter

A dimension's `value` in a command may be a parameter's name alone (`"Width"`, `"d10"`). The dimension then has that parameter for its value and none of its own, so its `expression` in the `sketch` query is that parameter's (`20 mm`) and reads like a number typed for the dimension. The query marks such a driving dimension with `"parameter_link": true`:

```json
{"id": "k2", "type": "length", "line": "c4", "value": "Width",
 "measured": 20.0, "expression": "20 mm", "parameter_link": true}
```

- Marked: a dimension on a user parameter, on another feature's or another sketch's parameter, or on a driven dimension's reference.
- Marked too: every dimension of the sketch whose parameter another value of the sketch has as well (a dimension, an offset's distance, a pattern's spacing). Which of them the parameter was made for is not stored, so the first one is marked with those linked to it, until the others have values of their own again. A chamfer of equal distances holds both with one parameter: both are marked.
- An offset's distance is one value, however many dimensions hold it: they are marked only when something else has the parameter too, or when it is not the sketch's own.
- Left out for a number or a formula of the dimension's own, also under a name (`Leg = 25 mm`: every parameter has a name, so a name is no sign of a link), and for a driven dimension.
- Nothing is stored: every design is marked when it is read.

The application shows `fx:` before the value of a marked dimension, as before a formula's.
