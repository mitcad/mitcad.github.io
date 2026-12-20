# `next_datum_letter`

Gives the letter a new datum label takes.

A query of [Annotations › `next_datum_letter`](../topics/annotations.md#next_datum_letter). Asked as `{"query": "next_datum_letter", …}`.

## Fields

none

## Example

```json
{
  "query": "next_datum_letter"
}
```

## Result

`{"letter": "C"}`: the letter a new datum label takes when none is given; refused with `every datum letter is in use` when none is left

## Refusals and errors

- `{"letter": "C"}`: the letter a new datum label takes when none is given; refused with `every datum letter is in use` when none is left

## Also described in

- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
