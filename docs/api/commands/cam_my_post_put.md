# `cam_my_post_put`

Puts a post of your own into the design as id, replacing the post of that id (its version one up when it changed); a machine's controller my:<id> then writes with it.

A command of [CAM: posts of your own and the changed lines of a repeat post](../topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md). Run as `{"cmd": "cam_my_post_put", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The post's id in the design |
| `post` | object |  |  | yes | The post as cam_my_post_template gives it: format mitcad-cam-post, revision, name, base and milling or turning with its lines |

## Example

```json
{
  "cmd": "cam_my_post_put",
  "id": "shop-grbl",
  "post": {
    "base": "grbl",
    "format": "mitcad-cam-post",
    "milling": {
      "extension": "nc"
    },
    "name": "Shop grbl",
    "revision": 1
  }
}
```

## Result

controller (my:<id>) and version (model_reference {"section": "CAM: posts of your own and the changed lines of a repeat post"}).

`{controller: "my:<id>", version}`: kept in the design, replacing the post of that id; its version one up when it changed, the same when it did not; undo `Set CAM Post`. Refused in words: a post a newer MitCad saved ("This post was saved by a newer MitCad, which writes programs in ways this MitCad does not know: it refuses to post with it rather than write the program differently."), settings this MitCad does not know, a value in braces its part does not have, a character a controller does not read, a tape mark inside a line, more than 64 posts

## Refusals and errors

- Refused in words: a post a newer MitCad saved ("This post was saved by a newer MitCad, which writes programs in ways this MitCad does not know: it refuses to post with it rather than write the program differently."), settings this MitCad does not know, a value in braces its part does not have, a character a controller does not read, a tape mark inside a line, more than 64 posts

## Also described in

- [CAM: the next tool selected ahead of its change](../topics/cam-the-next-tool-selected-ahead-of-its-change.md)
- [CAM: a post of your own without a first move up, the first tool at its length offset's height](../topics/cam-a-post-of-your-own-without-a-first-move-up-the-first-tool-at-its-length-offsets-height.md)
