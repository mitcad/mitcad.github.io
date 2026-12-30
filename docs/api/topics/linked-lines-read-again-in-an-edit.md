# Linked lines read again in an edit

A design linked with its components and options is read again in its options not only by `update_link` and `update_links` but also by Edit Options (`set_component_parameters`) and by the refresh after a parameter edit that changes a bound value (`set_parameter` and every other command that changes this design's parameters: the tree follows them in the same undo step); so is a design without components linked in a row with its sketches. Reading it again writes the lines `update_link` gives in its `messages`, for example `"slide:1: its own value of Joint1 is dropped, as slide.mitcad no longer has the joint"` when the new options leave out a joint that a flexible placement held its own value of. Every command's answer gives them as `link_messages` (an array of texts, left out when there are none), in the same words as Update Link's line for the same change. What fails in the new options is among them ([Failed features of a placed part's source](../topics/mount-component-on-a-flat-face.md#failed-features-of-a-placed-parts-source)):

```json
{"cmd": "set_component_parameters", "component": "slide", "config": "L450"}
→ {"component": "C3", …, "refused": null,
   "link_messages": ["slide:1: its own value of Joint1 is dropped, as slide.mitcad no longer has the joint"]}
{"cmd": "set_parameter", "name": "Drawer", "expression": "450 mm"}
→ {"recomputed": 6, …,
   "link_messages": ["slide:1: its own value of Joint1 is dropped, as slide.mitcad no longer has the joint"]}
```

The undo step is the edit's own: the lines are kept beside the document only once the edit's step is taken, and each command's answer takes those it wrote; an edit that is refused or cancelled, an undo or a redo gives none. A refresh that the options' rules refuse keeps the tree as it was and sets its options' `error`, with no line; the lines are separate from that `error`. The application shows each line in the message area as it shows Update Link's ("Linked lines read again in an edit").
