# Shell following a thread on a body wider than the thread

A closed `shell` whose wall follows a modelled thread on a body that is wider than the thread past the grooves (a threaded boss on a cone, a shoulder below a threaded shaft) built, without a warning, a void that was only a core about the thread's axis there: the solid along the thread and the pieces that cut it down to the plain body's void were cylinders of the thread's crest plus a pitch and the wall, so the void stopped at that radius and the rest of the body stayed solid. In the stress item S6733 (a cone 1000 mm tall, 6 mm across at its foot, a boss 1 mm across flush with its top, chamfered and threaded M1x0.25, shelled 0.06 mm) the wall was 9314.6 mm3 instead of about 650.

Now that radius holds the whole plain void: where the void's faces (sampled over their parameters) reach past it, the cylinders take the void's box in the axis's own frame (its corner farthest from the axis) plus the wall. A void within the thread's radius (a threaded rod) is built as before. Along the thread the void follows the thread; past it, it is the plain body's whole void.

Code: `holding_radius` and `threaded_shell`.
