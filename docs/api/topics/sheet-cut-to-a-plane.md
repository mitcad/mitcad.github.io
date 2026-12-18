# Sheet Cut to a plane

```json
{"type":"sheet_cut","body":"F3.b0","mode":"plane","plane":"F8",
 "panels":[{"feature":"F4","slot":0},{"feature":"F5","slot":0}]}
```

`sheet_cut` mode `plane` trims the free ends of flat faces (panels) of a sheet to a plane: `plane` is an origin or construction plane or a planar face, `panels` the faces to trim (at least one, each once), and the material on the side the plane's normal points to is taken away (`"flip": true`: the other side). It takes no `profiles`, `stationary`, `open_bends` or `extent`, and the other modes take no `plane` or `panels`.

Each panel is cut along one straight line of its chart, so its new wall stands at right angles to its material, and the line lies where the plane meets the surface that reaches further past it: both the front and the back keep to the plane's kept side. On a wall inclined to the plane one surface's edge lies on the plane and the other's is short of it by the thickness times the cosine of the angle between the wall and the plane's normal (a 1 mm wall at 70 degrees to a horizontal plane: 0.342 mm); a wall at right angles to the plane is cut on the plane on both surfaces. The cut is an edit of the panel's chart, as a developed cut's, so the sheet stays valid, later sheet features work on it, and the Flat Pattern holds the new outline. Editing the plane (a construction plane's offset) moves the cuts.

The first scope is the free ends of planar panels. Refused in words, with the face painted: a plane whose taken side reaches the panel's bend ("the plane would cut into the bend of a selected face …") or a seam to another panel, and a plane that would leave a panel nothing (a panel parallel to the plane past it or through its thickness: "the plane would remove a selected face whole …"). A panel the plane does not reach, or one parallel to it on its kept side, stays as it is with a warning.

The command: Sheet Cut's Type To Plane.
