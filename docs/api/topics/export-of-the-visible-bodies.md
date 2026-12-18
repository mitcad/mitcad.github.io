# Export of the visible bodies

`export` with `"visible": true` and no `bodies` writes only the bodies the design shows: a body with at least one placement whose body and every occurrence on its path are shown (the `instances` query's `visible`, which also leaves out a hidden Bodies folder's bodies); with `occurrence`, a shown placement within it. In the design's coordinates each body is written at its shown placements, as without `visible`; in the components' coordinates (`coordinates: component`) once, as before. The hidden bodies are left out, so a design that keeps hidden alternatives of a body in the same place (an older version, a body before a cut) gives a file with the shown body alone; without `visible` every body is written as before.

```json
{"cmd": "export", "path": "clip.stl", "visible": true}
```

The answer is the `export` answer: `bodies` lists the bodies written. A 3MF file leaves out shown sheet and empty bodies in `skipped`, as it does for every body (a listed sheet body is refused instead). No body shown is refused (`there are no visible bodies to export`) and nothing is written. `visible` with `bodies` is refused (`give the bodies or visible, not both`), and with `plates` or `plate` too (the print plates write the bodies they hold: `leave out visible`).

Visible means shown by the eyes and by Isolate: while something is isolated (`set_isolation`, kept in the design), a placement counts only when the isolation shows it too (the body isolated at that occurrence path, or the path inside an isolated occurrence), as the view draws it; a body isolated at one placement of its component is written at that placement only. An isolation that leaves nothing shown is refused as `there are no visible bodies to export`. Without `visible` the isolation changes nothing: every body is written. The `instances` query with `"shown": true` lists the same placements, which File › Export counts as Visible bodies and its web page and glTF types write.

In the application: File › Export's **Visible bodies (n)** for STL and 3MF files without plates ("Export: Visible bodies for STL and 3MF").
