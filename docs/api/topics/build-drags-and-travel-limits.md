# BUILD: drags and travel limits

**Drags leave placed parts at their Offset.** The joint BUILD places a part with (on a side, an end, a plane or a face; a connector's and its fasteners') keeps its driven values under a drag: its Offset, From and Rotate change only through Placement (`build_edit`).

- `joint_drag` and `drag_occurrence` solve those joints with each driven motion held at its value (its limits pinned there for the drag), so a drag of anything else moves no part of the frame, and a drag past a carriage's limit does not push its rail along its slot.
- A drag of a part BUILD joined (any but a carriage), or of a frame's grounded first part, is refused in words that say to use Placement: `Arm:1 stays where it was placed: move it with Placement`. A part freed of a removed part (no joint, not grounded) drags as any other.
- The `joints` query's degrees-of-freedom units and `joint_dof` carry the refusal as `held` (the application's drag hint shows it before a drag starts).
- Nothing is grounded to hold a frame: a Placement edit of a lower profile moves it and every part placed on it, and a length change of a target keeps a part placed from its end B at its offset from there.

**Travel limits for a carriage.** A part placed by its `linear.mate` (a carriage on its rail, a slider in a slot) whose joint slides along a part cut to length gets `limits` on its slide (`limits.tx`). A part whose slide is along its target frame's z (a bearing on a shaft: a slider along z, or a cylindrical joint) gets them the same way on that slide (`limits.tz`, from the shaft's end A along the shaft):

- by default from where it is flush with the target's end A (its frame its reach behind the frame from end A, a number) to where it is flush with end B (an expression of the target's length parameter, `d12 - 20` for a carriage 40 long about its frame), so that they follow the target's length;
- `build_place`'s and `build_edit`'s `limits` (`{"min", "max"}`, lengths from end A to the part's frame, each left out or null for its default) set them; `limits` for a part that does not slide on another is refused (`… does not slide along another part: it has no travel limits`), Min greater than Max too;
- its slide stays draggable (the one exception to the rule above), within them: a drag past a limit stops it there; two carriages joined by a Rigid joint or a Rigid Group drag and move together (*BUILD: carriages that move together*);
- a placement offset outside them is refused in words (`the offset puts Carriage beyond its travel on Rail: it goes between Min and Max of its travel limits`); a click past them puts the part at the nearer one; a `build_edit` of the limits that leaves the part outside them is refused;
- a turn (`build_edit`'s `rotate`) takes the new reach's default for each limit that was its default.

`build_parts` gives such a part `slides` and `limits` (`min`, `max` and the defaults, in mm); BUILD's Placement shows them as Min and Max (empty while a limit is its default), and Linear Component offers them for a carriage.

**Joint names.** A joint BUILD makes is named `<part> on <target>`, after the components on its two sides (`MGN12H on MGN12 L400`; a connector's after the connector and profile a; a part on the host's own geometry after the host). Names need not be unique (feature names are not). A design saved before keeps its joints' `Joint<n>` names.
