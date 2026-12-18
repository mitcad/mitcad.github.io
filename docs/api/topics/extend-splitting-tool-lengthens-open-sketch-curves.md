# Extend Splitting Tool lengthens open sketch curves

GitHub mitcad/: a short sketch line beside a body splits it where the line carried on would cut it. With `extend` (the default) on `split_body`, `split_face` and `trim_surface`, open sketch curves as the tool (curves that bound no region, swept both ways along `direction`) are first lengthened chain by chain (a chain: curves joined end to end):

- a **free end** of a chain (one no other chain's end meets) that lies inside the bodies' outline seen along the sweep direction (the line through it along the direction meets a body) is carried on;
- when both free ends lie outside that outline, both are carried on if the chain's sweep misses the bodies; a chain whose sweep meets them already crosses and cuts as drawn (the open chain of two lines that cuts a corner off a plate stays a corner cut);
- a line goes on along its direction, an arc of a circle or an ellipse along its curve (at most to the whole curve: a lone arc that never leaves the outline becomes its full circle, an arc in a longer chain stops a degree short of it), a spline by a straight piece along its end tangent; each end goes on until it has left the bodies' box (grown by 5 % of its diagonal, at least 1 mm) seen along the direction;
- closed chains, helices, ends where chains meet, and a chain the geometry kernel cannot measure stay as drawn; the bodies' box and distances are the kernel's (`bounding_box`, `free_curves`, `extrude_sheet`, `measure_between`).

The lengthened curves keep their names: the cut faces are still `<split>:split(<split>:side(<curve>))`, a spline's straight piece's `#k` beside its own. With `extend` false the curves cut as drawn; curves that bound regions, planes, faces and bodies are unchanged. A line that, carried on, still passes beside the body fails the split as before (`the splitting tool does not divide the body`).

The preview of an extended tool shows sketch curves too: the swept curves (open ones lengthened) clipped to the bodies' box, as for a face; the app logs its box (`Preview extended tool:`).
