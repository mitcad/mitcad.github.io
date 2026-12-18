# QR code module size and corner as parameters

```json
{"cmd": "sketch.add_code", "sketch": "F1", "text": "MC",
 "module": "QrM", "at": ["QrX", "QrX + 3 mm"]}
```

- A parameter's name makes the code follow that parameter; an expression becomes the sketch's own parameter of the number (slot `texts[t9].height` for the module size, `texts[t9].x`, `texts[t9].y`), kept in the sketch's `text_numbers`. A changed parameter changes the code's size and place at the next evaluation; the `sketch` query's `numbers` tell them, so Edit QR Code shows the formula again.
- The code is checked with the values the expressions give now: a content the code cannot hold or a module size not greater than zero is refused in words, as before.
- A plain number, as a number or typed as text (`0.5`, `"0.5 mm"`), is the code's own, as before; `module` left out is 1 mm and `at` left out [0, 0].

A 3D sketch's text (`sketch3d.add_text`) takes plain numbers: the 3D Sketch Palette's Text Height is a plain field without the fx button that evaluates what is typed once, its place is a click, and a 3D sketch has no command that edits a text, so there is no panel where a kept formula would show again.
