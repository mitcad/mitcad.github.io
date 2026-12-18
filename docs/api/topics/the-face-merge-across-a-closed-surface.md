# The face merge across a closed surface

The patch makes a B-spline surface periodic on a copy: the bodies a boolean operation reads share their surfaces with its working copy, and the merge leaves them unchanged. A merge that fails is left out: the result keeps the faces as the operation left them.
