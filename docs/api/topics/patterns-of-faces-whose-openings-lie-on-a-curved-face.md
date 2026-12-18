# Patterns of faces whose openings lie on a curved face

A pattern or mirror of faces (`objects` of type `faces`) makes a solid of the faces and closes each opening, where the faces meet the rest of the body, with a cap. An opening that lies in a plane is capped with that plane, as before. One that does not (the walls and floor of a slot cut into a round bar, whose opening runs along the bar's cylinder) is now capped with the body's own surface beside it: the part of the face it was cut into that the opening bounds, on that face's surface and with that face's own curves of the opening's edges, so the tool is the slot's empty space exactly and its copies about the bar's axis cut the same slot again.

An opening whose edges lie on faces of more than one surface of the body (or on a face's seam) still has no cap, and the pattern fails with "the openings of the faces must lie in planes or on one surface of the body". The body is not changed.
