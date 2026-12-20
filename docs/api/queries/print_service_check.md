# `print_service_check`

Tells which bodies may be sent to a print service: a body placed by a library component whose license forbids printing is not printable, and the answer says why.

A query of [Print service check](../topics/print-service-check.md). Asked as `{"query": "print_service_check", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "query": "print_service_check"
}
```

## Result

Optional `bodies` (uids) and `components` (uids or names, or `{"component", "occurrence"}`, as the `properties` query takes them: a component's bodies with its sub-components'); every body of the design when both are left out. Answers `printable` and `not_printable` (body uids), `bodies` (one per body: `body`, `name`, `component` and `component_name` (none for the root's), `printable`, and `places`, one per occurrence path that places it: `path` (`O1/O4`, none for the root's), `path_name`, `printable`, and for a place that is not printable `component`, `component_name` and `library` of the part that forbids it and its `message`), `parts` (each non-printable part's placement once: `component`, `component_name`, `occurrence` (its path by names), `library`, `designation`, `license`, `message`), `components` (those asked for) and `message`

## Refusals and errors

- MitCad has no print service upload; one must ask `print_service_check` and send only the printable bodies: the non-printable parts' bodies are left out (the upload is refused when only such bodies were chosen), and the user is told in words which parts were left out (the answer's `message`; docs/print-service.md).

## In the reference

- **It stops only print services.** The user's own export and Send to Slicer are not affected. MitCad has no print service upload; one must ask `print_service_check` and send only the printable bodies: the non-printable parts' bodies are left out (the upload is refused when only such bodies were chosen), and the user is told in words which parts were left out (the answer's `message`; docs/print-service.md).

## Also described in

- [Print service check](../topics/print-service-check.md)
