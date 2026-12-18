# Patterns of surface features: a surface body per copy

A rectangular, circular or path pattern, a Pattern at Points or a mirror of `features` that repeats a feature whose tool is a sheet (a surface loft's, `"surface": true` with `new_body`) makes each copy a surface body of its own, with `compute` `adjust` and `identical`.

- `new_body` (and `new_component`) copies whose tool holds no solid but is a sheet make one body of the whole sheet, as the feature made its own.
- Identical copies of a sheet are not united (a union would join copies that cross into one body): each copy is applied on its own.
- Copies of a new body that make no body fail the pattern: `the copies of a feature that makes a new body hold no material to make bodies of`.
