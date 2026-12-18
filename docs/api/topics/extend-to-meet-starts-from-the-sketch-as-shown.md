# Extend to Meet starts from the sketch as shown

`sketch.extend_to_meet` first stores the positions of the sketch as it solves now (as shown) in its definition, as `sketch.trim`, `sketch.extend` and `sketch.break` do: the ends it moves go to the meeting point as solved, and the solve after the edit starts with every other point where it is shown, not where the definition kept it before a parameter change outside the sketch. The positions are stored once the picks are taken: curves that never meet, or ends that already meet there, are refused before it.

One click halfway along the upper cap removes the cap between the chord's ends, the lower arc and the chord stay where they were shown, and one undo brings the circle back.
