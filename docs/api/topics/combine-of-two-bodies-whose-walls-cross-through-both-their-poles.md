# Combine of two bodies whose walls cross through both their poles

Combine's Join, Cut and Intersect of two bowls revolved from one spline profile about perpendicular axes, both apexes at the origin, give the right bodies: Join one solid holding both less what they share, Cut the target less the common part (the tool used up, or kept with Keep Tools), Intersect the common part.

The cause: the geometry kernel found both lines where the walls cross (from the origin, where both walls have their pole, to the point where the rims touch), but one line starts at the origin on the first wall's seam, and the boolean recomputed that end taking the second wall's angle from a projection onto that wall's pole, where every angle gives the same point. Its curve on the second wall crossed that wall's seam near the pole, the wall was split wrongly, and the union kept one bowl, the cut the target as it was, the common part nothing.
