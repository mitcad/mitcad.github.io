# `contact_check`

Lists the pairs of bodies in the active contact sets that pass through each other at the timeline marker.

A query of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Asked as `{"query": "contact_check", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "contact_check"
}
```

## Result

`overlaps`: the pairs of the active sets that pass through each other at the marker (`set`, `volume`, `bodies`)

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
