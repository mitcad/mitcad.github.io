# Fractional inches, alternate units and architectural scales on drawings

Every drawing text that writes a length uses it: dimension values (linear, radius, diameter, ordinate, arc length), Limits sizes, hole callouts and hole tables, and through them the sheet, print and the PDF, SVG, DXF and DWG files.

**The drawing's settings.** `edit_drawing` takes

- `length_display`: `decimal` (the default, left out of the file, so drawings made before keep their look), `fractional_inches` or `feet_inches`. It applies to every sheet whose Units are `in` or `ft`; a metric sheet stays decimal.
- `fraction_precision`: 2, 4, 8, 16, 32 or 64; `null` (and left out) is 64, as the design's display. Another number is refused: `a fraction precision is 1/2, 1/4, 1/8, 1/16, 1/32 or 1/64 inch`.

The `drawing` query answers both (`fraction_precision` always a number). One undo step `Edit <drawing>` as the other settings.

**A dimension's own.** A drawing dimension's `format` (`add_drawing_annotation`, `edit_drawing_annotation`; the model's annotations take them too) has

- `length_display`: `decimal` (of its sheet's unit), `fractional_inches`, `feet_inches`, or `mm`, `cm`, `m`, `in`, `ft` (decimals in that unit, with the format's `decimals`); `null` or left out: its sheet's.
- `fraction_precision`: as the drawing's; `null`: the drawing's.
- `alternate_units`: the length written again after its own, in a unit (`mm`, `cm`, `m`, `in`, `ft`: up to two decimals and the unit, the drawing's decimal separator, no leading zero for inches under ASME) or a fractional display (at its Fraction Precision): `12 mm / .47 in`, `12 mm / 1/2"`. Both values then name their unit. `decimal` is refused (`alternate units are a unit (mm, cm, m, in, ft) or a fractional display`). Not written after a Replace Value text, a thread's designation or an angle, nor beside Limits sizes.

A length written as fractions has no unit after it; tolerance deviations and symmetric tolerances stay decimals of the unit (`1 5/8" ±0.005`); angles stay in degrees; ASME's inch rules and the Decimal Separator apply to decimal values as before.

A view's scale given so keeps its notation (`scale_notation` in the file, written `5/8" = 1'-0"`, the inches in lowest terms): the view's `scale_text` and `automatic_scale` (a projected view or section after it), a detail's label and the title block's SCALE (the simple one and a template's field) and the sheet's `scale` write it, not `1:19.2`. Any other scale given after it (a ratio, `parent`, `fit`) clears it; a notation that no longer reads as the view's scale is not written. Linked views write their ratio.
