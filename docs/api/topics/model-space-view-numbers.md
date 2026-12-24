# Model space view numbers

A model space view (a base view whose subject is `model_space`) has a number of its own, `model_space_number`, by which the application names it: Model Space View 1 is the drawing's first one, whatever views of the 3D model the drawing has. The other views are named by their ids. The same value is in the `drawings` query's `contents` (beside `model_space`), in the `drawing` query's `views`, in `linked_drawing_views` and, as `source_model_space_number`, on a linked view of one.

- It is not the view's id: every command and query takes `view`, the id.
- It is given when the view is made and kept while other views are added, hidden or deleted; undo gives a deleted view its number back. A new view, a copied one too, takes the number after the drawing's largest.
- The undo steps of a view's edits name it by this number (`Hide Model Space View 1 of Drawing1`, `Change the layers of Model Space View 1 of Drawing1`), another view by its id (`Hide view 1 of Drawing1`).
- A design file keeps it with the view. One saved before it opens with its model space views numbered 1, 2, … in the order of their ids, over all sheets of the drawing.
