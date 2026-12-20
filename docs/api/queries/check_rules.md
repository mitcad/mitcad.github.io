# `check_rules`

Goes through the combinations of the configuration options and reports the values the rules never allow, the rules that never apply and the combinations left without a value.

A query of [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries). Asked as `{"query": "check_rules", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `limit` |  |  | `100000` | no | (optional, default 100000) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "limit": 1000,
  "query": "check_rules"
}
```

## Result

the report below

## In the reference

**Check Rules** (`check_rules`) goes through every combination of the options' finite domains (lists, and ranges with a step, a minimum and a maximum) up to `limit` combinations; above it, it samples `limit` of them evenly and says so. The report: `combinations` (how many there are, or null when a domain is not finite), `checked`, `sampled`, `never_allowed` ([{`option`, `text`}]: values the cascade never keeps), `never_applies` (rules whose `when` never holds), `empty` ([{`option`, `rules`, `values`}]: combinations of earlier options that leave an option no value), `rows` ([{`row`, `rule`, `message`}]: rows that break a rule), `unrepairable` ([{`values`, `rule`, `message`}], at most 20: combinations the cascade cannot repair), `problems` and `lines` (the report in words).

## Also described in

- [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries)
- [Component libraries › Configuration tables](../topics/component-libraries.md#configuration-tables)
