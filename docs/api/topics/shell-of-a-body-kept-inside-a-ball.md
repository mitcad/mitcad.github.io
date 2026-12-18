# Shell of a body kept inside a ball

A block kept only where it meets a ball centred on it (Combine with Intersect), with or without a notch, pads or bosses, and hollowed with no face removed, was refused: "the shell produced an invalid shape". The ball can take the block's vertical edges away entirely. A 4 x 3 x 2 mm block and a ball 4.92 mm across do that: its sides and ends then do not meet, and a strip of the ball runs between them at each corner. Moved 0.18 mm inside, the sides meet again along a vertical edge, and each strip is cut in two. The geometry kernel's offset keeps the body's topology, so its wires crossed themselves. The cavity's own inward offset did the same.

The shell's cavity now has a further step. It runs after the cavity of the body as it is and the cavity with the cuts along cylinders filled have both failed:

- **The balls of the body.** These are the spheres some kept faces lie on with the material inside, where no vertex of the body lies outside the sphere. A ball with a removed face is not used.
- **The body without its faces on them.** Those faces are taken away and the faces round them extended over them, as the body was before it was kept inside the balls. The step goes on only where that body kept inside the balls holds as much as the body, and the body lies in it and in each ball.
- **Its cavity kept inside the balls shrunk by the wall.** A point is at least the wall away from the outside of the common part of two solids exactly when it is so from the outside of each. So the inside of the common part's wall is the common part of the insides of their walls, under either shell type. The faces of the shrunk balls are named as the inside of the wall of the body's faces on them (`<shell>:offset(<face>)`). The rest (the hollowing, its checks and the notes on missing walls) is done on the body as it is.

Its wall must be valid, one solid of two shells, with a volume of 8.117314 mm3 (within 0.001). That volume is the body's 23.861988 mm3 less the cavity's 15.744674 mm3: the block 3.64 x 2.64 x 1.64 mm kept inside a ball of radius 2.28 mm, integrated over the height.
