# Tangent of a line and an ellipse

Tangent with Shift+T, the button with a selection and the picks of the Tangent command send the same constraint; the command keeps its name.

- **At a shared point.** When a point is on both curves (an end of the line held on the ellipse by a `coincident`, a point held on both, or the constraint's `at` when it is one), the line is held square to the ellipse's normal there (the gradient of the ellipse's implicit equation, one equation). The point then slides along the ellipse and the line turns with it: a line whose end is on an otherwise fixed ellipse keeps two degrees of freedom.
- **Free contact.** Otherwise the constraint has a contact parameter `t` of its own on the ellipse, with two equations: `E(t)` on the line and the line along `E'(t)`. `t` starts at the nearer (to the line segment) of the two places where the ellipse runs in the line's direction, so the line comes to touch the ellipse on the side it is on; the solve then carries `t` along as the ellipse changes or the line is dragged, and a design opened again starts at the contact the line has. One degree of freedom less.
- An elliptical arc still takes a line only at one of its ends (the Sketch Fillet join); another ellipse or a spline is refused, now with `an ellipse is tangent only to a line, a circle or an arc`.

The sketch definition is unchanged (`{"type": "tangent", "a", "b"}`, `at` optional).
