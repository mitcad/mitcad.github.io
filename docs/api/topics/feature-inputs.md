# Feature inputs

A [Fillet](../topics/feature-definitions.md#fillet) and a [Chamfer](../topics/feature-definitions.md#chamfer) keep their picked edges: the edges their sets name and the edges bounding the faces their sets name (every edge of a set of every edge), each edge once, as polylines in the component's coordinates. The rounding or the bevel took those edges away, so the lines run where the edges were in the body before the feature.

**Cheap by design.** The feature's build works the lines out once, from the body before it, with the names it has just resolved (one kernel call after the rounding or the bevel succeeded): each edge's curve cut into straight pieces within the view's display tolerance (0.01 mm from the curve, at most 5° between neighbouring pieces), a few kilobytes per feature. They are kept with the result in the memory cache and in the result store, so a warm open has them as a build does. The query only reads them: asking it runs no geometry operation and never starts a build. A kernel that cannot give them leaves the feature built, with none.

| Query | Fields | Result |
|---|---|---|
| `feature_inputs` | `uid` (the feature) | `uid`, `name`, `stored` (whether the feature's last build kept inputs), `edges` (the picked edges, one polyline each: `[[x, y, z], …]`, millimetres in the feature's component; empty when none are kept) |

None are kept (`stored` false, `edges` empty) for a feature not built since the document was read without building (its next build keeps them), one that failed, is suppressed or lies after the history marker, and a feature of a kind without picked inputs. A feature that does not exist is refused (`feature F99 does not exist`).

The inputs are of kinds of their own, each a field of the answer, so that other kinds (the faces of a Shell or a Draft, a Hole's points) can follow beside `edges` without changing it.
