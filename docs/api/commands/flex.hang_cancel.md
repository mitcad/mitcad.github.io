# `flex.hang_cancel`

Ends the hanging session and puts the item back as it was; the design does not change.

A command of [Hanging cables](../topics/hanging-cables.md). Run as `{"cmd": "flex.hang_cancel", …}`.

## Fields

No fields besides `cmd`.

## Example

```json
{
  "cmd": "flex.hang_cancel"
}
```

## Result

cancelled (whether an item hung). model_reference {"section": "Hanging cables"}.

`cancelled`: whether an item hung; the design is not changed

## In the reference

- **The session.** Runtime state of the document, as a preview is: the design does not change until the lock, and any change of it (an edit, an undo, another item let hang) ends the session, but `gravity.set`: with a new direction the item goes on hanging, awake, its gravity the new one and its obstacles the bodies as they are after the change, so that a panel can turn gravity while the item hangs; `gravity.clear` lets it go. No simulation ever runs in a recompute. `flex.hang_step`, `flex.hang_set` and `flex.hang_cancel` change only the session: they run without a design change's work (no policy, failures or warnings before and after, no comments' places, no `recomputed` or `error` in their answers), so that a step can run many times a second.

## Also described in

- [Hanging cables](../topics/hanging-cables.md)
