# The source of a Build part

A placed part is made by its derived part, whose `source` says from what; the record's `source`, and so `build_parts`, the cut list and the parts list, is always that one. `edit_feature` that gives the derived part another `source` changes the record in the same undo step, and answers a warning: the lists are right, but the joints, the lengths and what is placed on the part stay as they were for the old section, which `build_edit` with `part` carries over. A source the design does not have is refused. A design saved with the two apart lists right when it is opened.

`build_cut_list` loses no profile and no panel without a word: one that it cannot list (its derived part or its source is gone, or the source is not cut to length) is in `left_out` with its `component` and the `reason`.
