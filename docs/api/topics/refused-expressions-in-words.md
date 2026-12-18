# Refused expressions in words

A parameter command refused for its expression or a limit (`add_parameter`, `set_parameter`: a syntax error, a name that is no parameter, a value of another kind, a division by zero) says what is wrong and where in words, without the parser's byte offset and without a `parameter X:` before it; the model's own text, with the offset, is the agents' detail, in the refusal's last line ([Errors: message, places and detail](../topics/errors-message-places-and-detail.md)):

```json
{"cmd": "add_parameter", "name": "cabinet_lenght", "expression": "table_lenght+sheet_thickness", "unit": "mm"}
```

is refused with

```text
The expression of cabinet_lenght uses table_lenght, which is not a parameter.
[placed: {"message":"The expression of cabinet_lenght uses table_lenght, which is not a parameter.","detail":"parameter cabinet_lenght: unknown parameter table_lenght at byte 0"}]
```

- **The sentences.** `The expression of X uses Y, which is not a parameter.`, `The expression of X cannot be read: …` (a syntax error), `The expression of X cannot be worked out: …` (an evaluation error); for a limit `The minimum of X uses Y, …` and the same with `maximum` and `step`. User-given parameter names stay in them (they may look like a sketch's ids, `p1`).
- **A near miss.** A name that is no parameter but close to one (a letter wrong, missing, extra or two swapped, or another case; one edit for a name of 3 to 5 letters, two for a longer one, none for one or two letters) is offered: `… which is not a parameter. Did you mean table_length?`; never the parameter's own name.
- **While it is typed.** `formula_help`'s `error` has `message` in the same words (`table_lenght is not a parameter. Did you mean table_length?`), `detail` with the offset and `start` and `end`, the UTF-8 byte range a field marks; a `selection`'s `error` is in words with its `detail` beside it. Its optional `unit` (`"mm"`, `"deg"`, `"mm^2"`, `""` for a number, `"Text"`) checks the value in that unit, in place of `kind`'s: Add User Parameter checks a new parameter's expression with it before OK. The `evaluate` query's refusal of an expression (a value field's check) is in the same form as a command's.
