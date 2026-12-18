# A copy brings its library sources

A copy of another design's components (`insert_component` with `"link": false`, and the importers' copies of other documents) brings the library sources its derived parts are made from: a source the design already has with the same library record, design and `build` is used, else the source is added under the next free id (`S2`, …) and the copied parts refer to that. Undo takes an added source out with the copy.
