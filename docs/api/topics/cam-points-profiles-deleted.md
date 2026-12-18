# CAM: Points profiles deleted

The application's Browser writes that edit for its Delete.

- **A profile in use stays.** When operations of the setup follow the profile (`turning.profile`), the edit is refused before anything changes. The message names the profile and every such operation: "Turn Roughing 1 and Turn Finishing 1 follow the points profile Pin: change their Geometry first." With one operation: "Turn Finishing 1 follows the points profile Pin: change its Geometry first." Any edit that drops the profile is checked so, also one that clears `lathe`. Once no operation follows it (their Geometry changed, or the operations deleted first), the profile goes.
- **An unused profile** goes in one undo step. It is not part of any operation's fingerprint, so the generated toolpaths stay up to date. Undo brings it back as it was, `visible` included.
- **Profiles and manual G-code together.** `lathe` replaces the whole lathe values, so a client that takes profiles and blocks of `manual_code` out of one setup writes one edit with both changes; two edits made from the same state would put back what the other took out.
