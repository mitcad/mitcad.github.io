# The body colours of STEP, IGES and OBJ exports

`export` to a STEP, IGES or OBJ file writes every body in a colour, so that a program reading the file shows the bodies as MitCad's view does instead of in its own default. A body's colour is:

1. its entry in the command's `colors`, when given;
1. else its look as the view shows it: the display colour of its appearance (its own, else that of the body it was made from, as a pattern's copy takes its source's);
1. else the colour its import gave it (a STEP or IGES base body's);
1. else the look of a body without an appearance, the default appearance's light grey (`[0.8, 0.8, 0.8]`).

The faces with appearances of their own are still written in their colours over the body's in STEP and IGES files (Faces coloured on their own), and a STEP file of the component tree gives each part its body's colour the same way. MitCad's own STEP and IGES import reads the colour back as the body's appearance (`Imported color <r> <g> <b>`), so a body exported in the default grey comes back with an appearance of that grey. 3MF, USDZ, URDF and glTF colours, BRep files (which hold no colours) and the files' shapes, names, units, schemas and assembly structure are unchanged.
