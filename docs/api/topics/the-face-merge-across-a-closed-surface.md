# The face merge across a closed surface

The face merge after a boolean operation now joins B-spline faces across the edge where their surface closes on itself without being periodic. The patch also makes a B-spline surface periodic on a copy: the bodies a boolean operation reads share their surfaces with its working copy, and a merge changed them in place. A merge that still fails is left out as before.
