# Import reports: each item's time

Follows the result of `import_f3d` (its `report`'s `items`). Each item the replay takes one by one has `seconds`: how long the replay spent on it, to the hundredth, on the import's clock, which leaves the machine's load out; missing for an item not replayed one by one. A design that slows down so shows which items did; the ctests `f3d.corpus_designs.*` print each design's three slowest items by their places on the timeline (`slowest items: #88 30.61 s, …`). Being measured, `seconds` may differ between two imports of one file that otherwise give the same report; tests comparing whole reports leave it out.

Unbounded, those cuts had made the import of some designs minutes slower since the replay came to match the file's face counts of their bodies (a cut of two nearly coincident bodies of 419 faces ran 150 s and then out of memory, one of a body of 6736 faces 90 s).
