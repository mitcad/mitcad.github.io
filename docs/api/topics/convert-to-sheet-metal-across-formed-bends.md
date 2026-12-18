# Convert to Sheet Metal across formed bends

`sheet_convert` with no `bends`, on a body that is no plate of the picked face, converts across the bends the body has formed as cylindrical faces (an imported sheet-metal part, which comes in as a solid with its bends): from `face`, each cylindrical face tangent to a panel along a straight edge of its axis' direction that leads on, tangent along another such edge, to one flat face is a bend, and that face the next panel, its front on the same side of the sheet. The bend keeps the body's geometry: its inside radius is the body's (the front cylinder's radius on the bend's inside, less the thickness on its outside), the face after it is placed by the flange construction from the tangent line and must lie in the body's plane. The bend runs along each tangent line as far as the face there does (below). The bends are developed by the rules' allowance at that radius, the faces' holes and cut-outs in the panels' outlines. The sheet's volume and centre of mass must be the body's.

```json
{"type":"sheet_convert","rules":"F1","body":"F3.b0","face":"F3:side(c1[c12,c4])"}
```

Refused, in words, with the bend's cylindrical face painted:

- a formed bend with no cylindrical face about the same axis on its other side (the body is no sheet of even thickness there);
- a wall of another thickness than the rules': the message gives the wall's thickness measured between the bend's two cylinders, so that rules of that thickness can be chosen;
- `radius` other than the bend's inside radius (the message gives it), or rules whose bend (a crease table) gives another radius;
- a bend that meets more than one flat face on its far side, formed bends that close a loop, `rips`, and a sheet whose volume or centre of mass is not the body's (with the reason where it is found, below).

Bodies without such bends are unchanged: a plate converts as before, and the bends of `bends` are sharp edges as before. The plate refusal names the body's volume divided by the face's area as such, an average over the whole body and no measured wall thickness.
