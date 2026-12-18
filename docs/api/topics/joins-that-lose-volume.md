# Joins that lose volume

A union never holds less than the bodies it joins, so a join of a feature's tool whose result holds less volume than a target it merged (by more than a millionth of the target's box, measured on the faces the two do not share) is wrong, with or without a join tolerance: it is tried again with the smallest fuzzy value from 1e-5 mm (up to the join tolerance where the design has one) whose result merges every target and loses none. Where none does, the exact result stands. A join that holds its targets is the exact one.
