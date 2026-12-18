# Drawing picks on edges and faces stored as splines

A body folded by `sheet_fold` or a sheet feature stores its flanges' planes, its bends' cylinders and its holes' rims as splines, and so does the developed blank of a Flat Pattern view. Now, in the folded views and in a Flat Pattern view:

- a hole's rim seen end on, or its wall, gives its diameter, a rounded slot's end and a bend's arc seen end on their true radius, and a hole's wall seen from the side its diameter, to the Diameter and Radius types and to the Dimension tool's Auto;
- two straight flange edges give the angle between them as the view sees it, to the Angle type and to Auto;
- linear dimensions are picked as before, now on the edges' true lines.

The pick follows the model edge or face by its name: the dimension is measured on the model geometry, not on the lines the view draws, so it is the same whether the view is drawn exactly or as fitted strokes (the quick projection that such bodies take, whose visibility and limits are unchanged); it stays valid when the design is saved and opened again, and follows a model edit that keeps the picked item's name.

An edge on no line and no circle (a genuinely free-form one) keeps its stored type and is still picked whole, by its ends and for a linear dimension; but its chord is no straight edge: the Angle type does not pick it (a straight edge within reach is picked instead), Auto makes a linear dimension rather than an angle of it and another edge, and an `angle` annotation on it is refused ("an angle is between two straight edges: a curved edge has no straight line to measure it on"). A fitted stroke the view draws is never taken for a circle: only the model's own circles are.
