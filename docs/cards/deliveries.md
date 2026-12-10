# supernotify-deliveries-card

[← SuperNotify Cards](../../README.md) · [Common options](../configuration.md)

Every channel (delivery) with its on/off switch, auto-discovered from the entities
SuperNotify exposes and grouped by how it starts: **on its own**, **only when named in
the call**, **only with a scenario**, **backup**. The readable name (the delivery's
`alias`) comes first, the technical name small next to it. One status line says what is
going on right now: switched off, transport off, "paused now by <scenario>" when an active
scenario turns it off, "on now through <scenario>" for a scenario-only channel. A "native
area/floor/label" tag marks deliveries whose transport resolves an
area/floor/label target natively (`notify_entity`, `alexa_devices`, `html5`,
`ntfy`, `kodi`, `media_player`, `tts`, `chime`) — see the composer card's
target selector note below for why this matters. **Tap a row** for its detail: transport, action,
fixed targets, when it is used, options in plain words and data, with **All attributes ›**
for Home Assistant's dialog.

<img src="../images/deliveries.png" alt="supernotify-deliveries-card" width="420">

```yaml
type: custom:supernotify-deliveries-card
# optional:
hide_defaults: true     # hide auto-generated DEFAULT_* deliveries (default true)
title: Canali           # header text (default "Channels" / "Canali")
group: false            # one flat list instead of the groups (default: grouped)
style: theme
```

To undo the changes made by hand (all, or only channels, transports…) use the
[tools card](tools.md) (0.65.0: the button left this card).

**Try this channel** (0.66.0): in a channel's detail, a dry run through that channel
only - nothing is sent - says whether it would send now and to whom, or why not (snoozed, off,
no usable target…).

**Last send** (0.89.0, SuperNotify 2.14+): each row says how the channel's last send went -
"✔ sent 5 min ago", "✖ failed 21:07" (in red), "⏭ skipped: snoozed" - from `last_outcome`,
`last_sent_at` and `last_skip_reason` on the delivery switch; the detail repeats it as "Last send".
SuperNotify starts these empty after a restart, so a channel shows nothing until it is used again.
A channel whose last send failed is also a red item in the [overview](overview.md) status band and
in the status badge (`ignore:` leaves it out, as for the channels switched off).

## Editing deliveries

**0.35.0, SuperNotify 2.20 or later, administrators only.** SuperNotify keeps the deliveries in its YAML file and,
from 2.20, lets an administrator read, check and save them from the frontend (`supernotify/delivery/get`,
`validate` and `save`). The card uses them:

- a **📝** button on each delivery written in the file opens the editor; **+ New delivery** under the list adds one
  (its name: lowercase letters, digits and `_`, not already used). The file the deliveries live in is named there;
- the **Form** tab has the keys set most often - `transport` (the transports loaded), `enabled`, `alias`,
  `action`, `target`, `inclusion`, `priority`, `fallback` (lists separated by commas), `selection_rank`,
  `target_usage`, `occupancy`, `title`, `message` - as far as this SuperNotify's schema knows them. A value the form
  can't show (a `target` written as a map, a `!secret`) says *in the YAML tab* and is left as it is;
- the **YAML** tab has the whole delivery, without its name. Every key the form does not show is kept when you go
  from one tab to the other, and `!secret`, `!env_var` and `!include` stay tags;
- **Validate** asks SuperNotify, which checks every delivery as at startup; the errors show next to the field and
  in a list. **Save** validates first, then writes only the deliveries that changed, keeps a backup of the file
  (named in the message) and reloads SuperNotify; if the new deliveries don't load, SuperNotify puts the previous
  file back. If the file changed on disk since the editor read it, nothing is saved: **Reload**, then make the
  change again. Comments *inside* a delivery that is saved are lost (the editor warns first); comments between
  deliveries and the rest of the file stay as they are. There is no delete.

Nothing appears for a user who is not an administrator (nor while
[viewing the cards as a user](../configuration.md#seeing-the-cards-as-a-user)). With an older SuperNotify an
administrator sees one line saying the editor needs 2.20; when the deliveries can't be edited from the frontend
(spread over several files, YAML anchors, flow style…) the line says why. Deliveries SuperNotify made itself (a
transport's default delivery) are marked *not in the YAML* and have no 📝.

The YAML tab reads the YAML people write in a delivery: maps and lists, comments, quoted and plain values,
`[a, b]` and `{a: 1}` on one line, `|` and `>` blocks and the three tags above. Anchors and aliases, other tags and
plain text continued over several lines are refused with the line number: write those in the file itself.
