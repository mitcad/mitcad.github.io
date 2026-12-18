# Ids of deleted features and occurrences after a reload

A deleted feature's or occurrence's uid is not given out again, also after a save and a load. In a session the counters only grow; the design file keeps them as `next_feature` and `next_occurrence` (numbers) where they are not one past the largest uid listed, which is what happens when the last feature or occurrence was deleted. Without them a reload gave the deleted one's uid to the next new feature or occurrence, and what keeps a reference to it on purpose attached to the new one: a plate item whose body or occurrence is gone ([Print plates](../topics/print-plates.md): it stays `missing`), a comment on a deleted feature or its body ([Comments](../topics/comments.md): it stays orphaned) and a base view's recorded bodies.

- Read as the larger of the stored number and one past the largest uid listed; a file without them (older versions) counts on from the largest, as before, and the references it keeps stay as they are.
- A number in the top reserve of its type is refused as the ids are: `next_feature: invalid feature id F… (at most F…`.
