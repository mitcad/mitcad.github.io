# `midsurface_patches`

Gives a Midsurface's patches: their faces, the wall's faces on either side and the wall's thickness (mean, least and greatest).

A query of [Feature definitions › midsurface › Midsurface patches query](../topics/feature-definitions.md#midsurface-patches-query). Asked as `{"query": "midsurface_patches", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (a Midsurface) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "midsurface_patches",
  "uid": "F3"
}
```

## Result

`uid`, `name` and `patches`, in a geometric order, each with `face` (its faces' name), `first` and `second` (the wall's faces on either side), `thickness`, `min_thickness`, `max_thickness` (mm) and `area` (mm²; the patch's own, its extensions included)

## Refusals and errors

- Empty when the feature's last build failed; a feature that is no Midsurface is refused.

## In the reference

```json
{"query": "midsurface_patches", "uid": "F3"}
```

From the stored result, no geometry computed. Empty when the feature's last build failed; a feature that is no Midsurface is refused.

## Also described in

- [Feature definitions › midsurface › Midsurface patches query](../topics/feature-definitions.md#midsurface-patches-query)
