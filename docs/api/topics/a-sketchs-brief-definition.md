# A sketch's brief definition

The `feature` query with `"brief": true` answers a sketch with a `def` that tells what the sketch lies on and where, without what it draws: `type`, `plane`, `plane_link`, `frame`, `origin` and `placement` as the full definition has them, and no `entities`, `constraints`, `dimensions`, `projections`, `texts`, `steps` or other lists. The rest of the answer (`name`, `status`, `notices`, …) is the same. A base feature is brief too ([A base feature's brief definition](../topics/a-base-features-brief-definition.md)); any other feature's answer is the same with or without `brief`. A drawing of tens of thousands of curves is then neither copied nor written out for a reader that needs only its plane, such as the application's selection card and timeline tooltip, which name what a sketch lies on.

```json
{"query": "feature", "uid": "F1", "brief": true}
```
