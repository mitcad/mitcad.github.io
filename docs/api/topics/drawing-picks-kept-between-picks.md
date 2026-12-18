# Drawing picks kept between picks

`drawing_pick` keeps a view's candidates in the drawing cache (by its bodies, spec, place and projection); the hidden and tangent lines a pick asks about are projected from the bodies whose boxes reach it alone; a failed projection is not asked again until what it shows changes (a cancelled one is). `prepare: true` (no `at`; `view` optional) works out the sheet's views' picks ahead and answers `{"prepared": n}`; the application asks it in a job when an annotation tool starts. Picks are unchanged.
