# Libraries for Pro and Enterprise subscribers

MitCad's own component libraries can be for the subscribers of MitCad Cloud. Everybody sees their pictures, details, versions and sizes; downloading a version needs a subscription. A version that is on this computer is used without one, for good.

**The access level** (`access`) belongs to a version: `everyone`, `pro` (a Pro or an Enterprise subscription) or `enterprise` (an Enterprise subscription). It is null when MitCad does not know it. It is only told: no command that reads, inserts, changes or copies a component of a library on this computer looks at it, and none asks MitCad Cloud.

**The switch.** `community_groups` answers `subscriber_libraries_shown` for the caller (an account, the application's own, or signed out). While it is false, the application shows none of these libraries and says nothing of subscriptions, and MitCad Cloud leaves the closed libraries out of its answers. The commands answer the `access` recorded for a version on this computer all the same.

| Where the access level is told | What it says |
|---|---|
| `library_components` | the closed libraries' components only with `subscriber` true; each item's `library.access` |
| `library_info` | each version's `access`, `licence` and `can_fetch` |
| `community_library_fetch` | the version's `access`, which is recorded beside the clone in the library cache (`mitcad-access.json`) |
| `library_list`, `library_show`, `library_search`, `library_build_candidates`, `installed_libraries` ([its entry](../topics/component-libraries.md#library-parts)) | the `access` recorded for the version on this computer |
| `link_target` | the version's level, as `component.library.access` |
| `community` | `subscriptions`: whether MitCad Cloud has such libraries now |

**The refusal.** `community_library_fetch` of a version that the account's subscription does not cover, or signed out, answers the class `subscription_required` and downloads nothing:

```json
{"cmd": "community_library_fetch", "service": "https://cloud.mitcad.org",
 "library": "precision-pins", "cache": "/home/me/libraries"}
```

```json
{"error": {"class": "subscription_required",
  "message": "getting this library needs a MitCad Pro or Enterprise subscription",
  "detail": {"status": 403, "code": "subscription_required", "message": "…",
             "details": {"level": "pro"}}}}
```

`details.level` is the level it needs; `detail.message` the service's own sentence. A version in the cache is answered from there (`cached` true) without asking MitCad Cloud, also signed out and offline.

**MCP** reads the libraries on this computer only. Its refusal of a version that is not here names the subscription when the library needs one: `the library precision-pins v2.0.0 is not installed: install it in MitCad first, which needs a MitCad Pro or Enterprise subscription; the versions on this computer work without one`. The level is that of the library's newest version on this computer; without the library, a component of the design under its licence tells that a subscription is needed.

**The licence** of these libraries is the MitCad Part Library Licence (`LicenseRef-MitCad-Part-Library-1.0`). Each component records it in its `library` record as any licence, linked or copied, for updates and `library_check`. A user has full rights to a component in a design of theirs, so the bill of materials (`parts_list`) names no licence for it; only the library, and its components on their own, are not passed on. `library_check` accepts it for a library; it warns of a component under it in another library, and of a component in such a library whose own licence asks something of the work it is in (only CC0-1.0, CC-BY-4.0, MIT, Apache-2.0 and CERN-OHL-P-2.0 are taken).

**A design on a computer without the library** keeps the bodies saved in it, and `update_links` says so: `<component>: its library is not on this computer; it keeps the bodies saved with the design`.

**`design_library_parts`** (a library command) lists the library parts of design files without opening them: `designs` (absolute paths) → `parts`, each once, with `library`, `component`, `name`, `version`, `license`, `license_name`, `license_note`, `url` and `subscriber` (true for a part under the MitCad Part Library Licence).

```json
{"cmd": "design_library_parts", "designs": ["/home/me/bench/bench.mitcad"]}
```

```json
{"parts": [{"library": "precision-pins", "component": "dowel-pin",
  "name": "ISO 2338 M10x20", "version": "v1.0.0 (3f9a2c1)",
  "license": "LicenseRef-MitCad-Part-Library-1.0",
  "license_name": "MitCad Part Library Licence 1.0",
  "license_note": "Use the components in your designs with no conditions; …",
  "url": "https://cloud.mitcad.org/libraries/precision-pins", "subscriber": true}]}
```

`publish` (documents.md) takes the same `designs` and tells MitCad Cloud which components of its libraries they use, for its counts; the publication's `subscriber_parts` are those of closed libraries.

**Versions of MitCad without this** never list these libraries, as they do not send `subscriber`. A version they ask for all the same (Get Missing Libraries of a design with such a part, a newer version of a library on the computer) is refused with "You do not have the right for this."; nothing is downloaded, and the libraries on the computer stay. A design with such a part opens in them, with the licence shown by its id and without a note.

The stand-in's scenario `subscriber-libraries` (`cloud test-server`) has `precision-pins` 1.0.0 for Pro and `machine-pins` 1.0.0 for Enterprise, both marked as MitCad's own (`official` true), beside the scenario `libraries`, whose library is not; the account that signs in has no subscription. Its controls: `/fake/library-subscription` (`level` `pro` or `enterprise`; without it the subscription ends; `on` turns the subscriptions on or off; `email` another account), `/fake/library-shown` (`shown` true, false, or null: the switch left out), `/fake/library-access` (`library`, `version`, `access`) and `/fake/precision-pins` (`version`, `access`: a newer version).
