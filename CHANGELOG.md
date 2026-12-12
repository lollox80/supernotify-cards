# Changelog

All notable changes to **supernotify-control-card** are documented here.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed
- **Control card (0.47.5): with several pauses the pause tile names the most severe one first.** With
  "non-critical" and "everything" together the tile was red under "Everything is silenced" but read
  "non-critical +1", the order SuperNotify sent them in. Now pauses for everyone come before a pause for one
  person, then everything, non-critical, a part - as the head says. The tooltip of the pause chip in the status
  badge and overview lists them in the same order.
- **Deliveries (0.35.5): the delivery editor works with a delivery called `constructor` or `__proto__`.** Both are
  valid names, but the editor read the errors of the delivery as a property every object has: Validate stayed
  "checking" for good, with the close button and Esc not working. A delivery with that name in the file opened
  and saved, but after Save the editor could hold the wrong value.
- **Automations card (0.23.4): the "disabled only" chip counts what is disabled now.** It kept the number of the
  first draw while the rows below followed the switches.
- **Bands card (0.22.7): a cleared time field sends nothing.** It called `input_datetime.set_datetime` with the
  time `:00`, which Home Assistant refuses.
- **`tools/genera_vista_automazioni.py`: entity ids from an alias as Home Assistant makes them.** With
  python-slugify (installed with Home Assistant) an alias such as "Temperatura > 30°C", "Prezzo €" or "Straße" gives
  the entity id Home Assistant gives it (`temperatura_30degc`, not `temperatura_30c`); the automations card found no
  entity for those and showed them off and never run. Without python-slugify the script works as before.
- **`tools/genera_vista_automazioni.py`: a numeric alias.** An automation with `alias: 2024` stopped the script
  with an error; Home Assistant takes it as the text "2024", and so does the script now.
- **`tools/genera_vista_automazioni.py`: a numeric `id:` written without quotes.** The script did not find it in
  the entity registry (where it is text) and fell back to the alias: a renamed automation got the wrong entity id.
- **Composer (0.26.1): the channels picked stay shown after a redraw.** Switching dark/light mode or the theme
  drew the channel chips again unpicked, but Send still went to the channels picked before, also to one switched
  off in the meantime. The chips now show the pick; a channel no longer offered leaves it.
- **Status badge, pause tile feature and overview (0.42.3): no "until" when a pause has no end.** With a pause
  until resumed next to one with an end, they said "paused until" the end of the other one, as if everything
  started again then. The control card already said "until resumed".
- **Automations card (0.23.3): a switch that could not turn an automation on or off goes back.** It stayed
  moved when the call failed (connection lost, no permission); now it goes back and its tooltip says why, as the
  switches of the other cards do since 1.0.0.
- **Appliances card (0.3.3): a "Lavasciugatrice" is a washer-dryer.** The Italian name holds "asciugatrice", so
  the appliance got the dryer's icon and picture; "Washer/Dryer" got the washer's.
- **Control card (0.47.3), bands card (0.22.3), scenarios (0.34.2) and simulator (0.19.1): icons from the
  configuration kept as text.** A tile's `icon`, a band's `icon` and the `icons:` of the scenarios and simulator
  cards went into the page as HTML: markup or a `"` in them broke the card. Emoji and `mdi:` icons look the same.
  Recipients 0.32.1: no change of its own (it shares the code of the scenario icons).
- **Stats card (0.35.3): a priority of your own kept as text in the insights.** SuperNotify accepts priorities
  of your own; the most used one went into the insights as HTML.
- **Deliveries (0.35.1): the delivery editor's YAML tab keeps a text's line breaks.** A `|+` block at the end of
  the YAML took one more line break each time the delivery went through the tab, and a text that is only a line
  break was written as an empty block and read back empty.
- **Deliveries (0.35.2): the YAML tab reads every key as written.** A `__proto__:` key was dropped without a word,
  `toString` or `constructor` inside `{ }` were refused as written twice, and a quoted key with an escape in it
  (`'a''b':`, `"a\"b":`) on the first line or after `- ` was not read as a key.
- **Deliveries (0.35.3): a `#` in a single-quoted value after `''` is text.** `title: 'it''s # here'` was cut at
  the `#` as if a comment started there and refused as a value not closed.
- **Bands card (0.22.4) and control card (0.47.4): two bands on the same start time.** The first of them was
  taken as in force all day long, so a later band that had begun (an evening at 20:00 after two bands at 08:00)
  was never shown as the active one. A band now lasts until the next band with another start time.
- **Bands card (0.22.5): "crosses midnight" on the band that does.** It went on the last band of the list
  whatever its times: with a late night at 01:00 the late night (01:00 to 07:00) said it and the evening
  (20:00 to 01:00) did not.
- **Bands card (0.22.6): "until" of two bands on the same start.** The first of the two, the one in force, read
  "until" the start of the other (the same time), while it runs until the next band with another start time; it
  now says that time, as the second one already did.
- **Deliveries (0.35.4): a new delivery may be called `constructor`.** The name was refused as already used,
  because every object has one.
- **Archive (0.47.1): the critical / high list has every notification its chip counts.** The chip counts the
  whole first day of the 31, the list (SuperNotify 2.14+) was read from that hour of the day only: what came
  earlier that day was counted and not listed. The list is read from the start of that day.
- **Archive (0.47.2): ready for SuperNotify 2.20.1**, the fix of 1.5.1 brought to this branch. The channel errors in
  a notification's detail are read from `failed_calls` (older archives with only `failedcalls` still work), and the
  title comes from the delivery envelopes too when `condition_variables` is not archived.

## [1.5.1] - 2026-12-12

### Fixed
- **Archive (0.47.1): ready for SuperNotify 2.20.1.** The channel errors in a notification's detail are read from
  `failed_calls`, since SuperNotify 2.20.1 no longer writes the `failedcalls` copy (older archives still work). The
  title of a notification comes from its delivery envelopes too, since `condition_variables` is now archived only
  with full diagnostics. The occupancy flags in the detail show only for those notifications, as SuperNotify archives
  them.

## [1.5.0] - 2026-12-03

> **Delivery editor: needs SuperNotify 2.20 or later.** With an older SuperNotify the deliveries card shows an
> administrator a one-line note instead of the pencils; nothing else changes.

### Added
- **Deliveries (0.35.0): edit the deliveries from the card** (SuperNotify 2.20+, administrators). A 📝 on each
  delivery written in the YAML file and **+ New delivery** open an editor with a **Form** tab (transport, enabled,
  alias, action, target, inclusion, priority, fallback, selection rank, target usage, occupancy, title, message, as
  SuperNotify's schema describes them) and a **YAML** tab with the whole delivery; going from one to the other keeps
  every key and the `!secret` / `!env_var` / `!include` tags. **Validate** shows SuperNotify's errors by the field;
  **Save** validates, then saves with the file's revision and says where the backup is. A file changed on disk, a
  delivery that did not load (the previous file is put back) and comments inside the delivery that the save will
  drop are said before anything is lost. Deliveries SuperNotify made itself are marked *not in the YAML*. Nothing
  for a user who is not an administrator; one line for an administrator on an older SuperNotify or when the file
  can't be edited, with the reason. No delete. In all 11 languages.
- **Tools (0.5.0): view the cards as a user.** An administrator can see the dashboard as a user who is not one
  does: **View as user** makes every card draw that variant, with a *Viewing the cards as a user* chip at the top of
  each and **Back to administrator**. Nothing kept for administrators is called meanwhile. It is kept in this
  browser only and is not offered to, nor changes anything for, a user who is not an administrator. In all 11
  languages.

### Changed
- **Control card (0.44.0): a head that answers "are notifications arriving?"** across the room. The one word
  *Notifications* in the status bar and the alert at the top became one sentence at the top of the card, on a
  green, orange or red ground: *Notifications are getting through* (with the pauses of a part under it),
  *Notifications are paused*, *Do not disturb is on*, *Notifications are quiet*, *Everything is silenced* or
  *Notifications may not arrive*, with *Resume* or *Retry* when there is something to do. The status row keeps who
  is home and the time band; **active scenarios** show to administrators only. The **last notification** moved to
  the bottom of the card, after the controls. In all 11 languages.
  > The pause panel no longer opens from the status row; the pause tile opens it as before.
- **Control card (0.45.0): one severity for the head and the tiles.** The pause tile is red while everything is
  silenced, orange while non-critical notifications are paused for everyone and neutral for a pause of a part
  (a channel, a priority, one person, one notification), which leaves notifications arriving - it was always
  orange. Do not disturb on is orange like the head, no longer the blue of a switch that lets notifications
  through. The DND and switch tiles are `role="switch"` with `aria-checked` for screen readers.
- Docs: SuperNotify Cards is in the HACS default list (hacs/default#11548). The README's install section now starts
  from the HACS search; the custom repository is the fallback. The HACS badge says *Default*.

### Fixed
- **Bands card (0.22.2) and control card (0.47.2): keys and entity ids kept whole in the page.** A band's key
  from the YAML and its entity ids went into the page's attributes as they were: a key with a `"` made the card
  throw on every update. The control card's group pills did the same with their entity ids.
- **Time bands: a start from an `input_datetime` with date and time.** Its state reads `2026-11-25 22:00:00`:
  the band showed the date, had no start in minutes (sorted at random, never the active band). Only the time
  is used now; a start with no readable time is treated as missing, as an `unknown` one already was.
- **Stats (0.35.2): the window has the days it says across a change of clock.** It started at midnight of
  *now minus 14 × 24 hours*: in the hour after midnight, after the clocks went forward, a 14-day window took 15
  complete days; in the hour before midnight, after they went back, only 13 (the average changed with them). It
  now starts at midnight 14 calendar days before today.
- **Overview and stats: each gets the days it asked for.** When the stats card and the overview read the daily
  totals at the same moment, the second got the first one's window: the overview could count 90 days of the
  stats card in its 30-day average and in *failed in 30 days*, and the stats card on 30 days could show only the
  overview's. A reading for another window is now waited for, then each card gets its own (also from the
  counter's statistics, for a user who is not an administrator). Automations 0.23.2: no change of its own (the
  stats data lives in its part of the file).
- **Overview (0.42.2): no "no channel failed" for a user who is not an administrator.** With nothing in the
  counter's statistics for 30 days the overview fell back to the administrator's boxes and said no channel had
  failed, which only the archive knows; it now says channel failures are for administrators only, as it does
  when there are numbers.
- **Overview (0.42.1) and stats (0.35.1): release links only to web pages.** The version links take the
  `release_url` of an update entity; a `javascript:` (or other non-web) address is no longer made a link, nor
  a path that a browser reads as another site (`/\evil.example`, a slash with a tab before the second one).
- **Control card (0.47.1): names in the status row are shown as text.** The presence entity's name and state,
  the names of who is home and the time band's name were written as HTML: *Casa <Rossi>* lost *<Rossi>*.
- **Overview: a beta of the cards now sees its final release as an update.** Version comparison counted a
  pre-release as the release (`1.1.0b1` = `1.1.0`); a pre-release now comes before it (a < b < rc < release).
- **Control card (0.47.0): the pause tile no longer takes four narrow lines.** It reads *Paused*, the time left
  on one line (*15 min*, *1 h 30 min*) and what is paused. The end time (*until 01:15*) shows there only when the
  head does not already say it: with `status: false`, or for a pause of a part.
- **Control card (0.46.1): no empty green bar with `status: false`.** The hidden status head kept its grid layout
  and showed as an empty strip above the tiles; a hidden element of the card is now always hidden.
- **Control card (0.46.0): the pause panel is safe to hand to anyone.** Every opening starts from *Non-critical*
  and the configured length: *Everything* / *Until I resume* stayed selected and the next person found the red
  button ready. A pause that worked closes the panel and brings the head, which says the new state, into view;
  the toast at the bottom of the card was off screen on a phone with the panel open. A pause that failed is said
  in the panel, by the button (`role="alert"`), and the choice stays. On a touch screen the chips, *Resume*, the
  main button, ✕ and the announce box are at least 44 px (some were 30-38 px); the announce box has a name for
  screen readers.
- **Control card (0.43.0): the status line no longer says "normal" when SuperNotify is down.** *Notifications* now
  says **may not arrive**, in red, when SuperNotify has not answered for over a minute, is not loaded (its actions
  are missing) or `sensor.supernotify_notifications` is unavailable - before, "normal" in green sat under the
  "SuperNotify is not responding" alert, which now shows in these cases too. It comes before every other state and
  shows even on a card without DND or the pause tile. In all 11 languages.

## [1.4.0] - 2026-11-24

### Changed
- **Users who are not administrators.** SuperNotify keeps the archive, the last notification, the configuration,
  resuming every pause at once, the cleanups and `reset_overrides` for administrators; the cards called them anyway
  and showed errors or empty boxes. Now one place (`snAccess`) decides what the user may see and do, and every card
  asks it; an action for administrators is no longer called for anyone else.
  - **Resume every pause** (control, overview, tools, the pause tile feature) ends with `supernotify.unsnooze`, which
    any user may call, each pause in force for everyone and the user's own - another person's pause stays.
  - **Undo the changes made by hand** (tools) presses SuperNotify's *Reset overrides* button: everything at once,
    without the list of what was put back.
  - **Stats** (0.35.0) and the **overview**'s numbers (0.42.0) come from the statistics of
    `sensor.supernotify_notifications` ("from SuperNotify's counter"): per day, hour and weekday; channels, errors,
    priority and day period say they are for administrators.
  - The **archive** (0.47.0) and **why** cards show one line instead; the **last notification** (control 0.42.0,
    overview, tile feature) says it is for administrators; **tools** (0.4.0) hides the cleanups, the configuration
    and the last notification behind a line, and the link to the integration settings.
  - The **dashboard strategy** leaves the Archive view (and the archive in Home) out for them and shows the Tools
    view to everyone.
  - Appliances (0.3.2) take the state from the plug and the power, recipients show "last notified" without the
    title. Automations 0.23.1: no change of its own (the stats data lives in its part of the file).
  - Docs: [users who are not administrators](docs/configuration.md#users-who-are-not-administrators).

## [1.3.0] - 2026-11-23

> **Control card: `announce` no longer adds a tile.** The announce box under the tiles stays; its tile only
> repeated it. If the control card had four tiles in two columns, one may now sit alone on the second row:
> set `tile_columns: 3` to keep them on one row.

### Changed
- **Control** (0.41.0): the card no longer lets the risky things go unnoticed.
  - Silencing everything (critical alerts included) or pausing with no end shows what it means above the
    button, gives the button its consequence as a label ("Silence everything, critical too") and asks for a
    second tap.
  - While such a pause is in force, a notice at the top of the card says so, with its end and a Resume button.
  - "Announced" appears only once SuperNotify accepted the announcement; on a failure the text stays in the box.
  - A tile or pill is shown busy until Home Assistant answers, and a refused toggle is said in words.
  - Errors are written for people (not allowed, SuperNotify missing, no answer) and stay 6 s instead of a raw
    message for 2.4 s.
  - When SuperNotify has not answered for over a minute, the card says so, with a Retry button.
  - Space on a tile no longer scrolls the page as well.
  - The status bar has one **Notifications** state instead of **Quiet**, which read only the do-not-disturb
    switch and said "off" during a pause: all silenced (with its end), do not disturb, quiet (`quiet_entity`),
    paused (non-critical, with its end), normal with N pauses of a part, or normal. It is shown when the card has
    the pause tile or a DND / quiet entity, and a tap on it opens the pause panel.
  - The new texts are translated in all eleven languages; Polish and Hindi call the pause tile a pause, no
    longer a snooze.
  - Docs: the control card page describes the status bar, the announce box, pausing everything and what the
    card says when something fails, and documents `quiet_entity`; the control, hero and dark images are new.
  - One word per idea: in English a pause is "Pause" / "Paused" everywhere (the tile said "Snooze", the panel
    "Pause"); resuming says "Notifications resumed" (it said "Snoozes cleared"), and "tap to resume".
  - The pause tile says "Pause…" with a chevron when it opens the panel (it promised "Snooze 30 min" and opened
    a panel), and tells assistive technology whether the panel is open. "25 min" no longer breaks in two.
  - The do-not-disturb tile behaves like the other switches: blue when on, its state ("on" / "off") as subtitle,
    no longer the pause's orange.
  - `announce` in `tiles` shows the announce row only: its tile repeated the row and only focused it. With three
    other tiles left, a grid of two columns has one tile alone on the second row; `tile_columns: 3` keeps one row.
  - The pause panel takes the focus when it opens; Esc closes it and gives the focus back to the pause tile. Its
    close button is a 40 px target.
  - Colours follow `style: theme`: the delivery chips, the active pill's dot and the input's focus glow used fixed
    colours. The announce placeholder is readable on the dark panel (it was the browser's grey, 3.5:1).
  - Smaller details: the "1/4 active" counter and the pause panel's headings are 11 px (were 10.5), the fold caret
    is at full contrast, tiles no longer lift on hover, and the last notification has a border without a shadow.

### Fixed
- **Archive, why, appliances**: notifications are ordered newest first by the moment they were created, not by the
  text of their time. At the end of summer time the hour after the change was listed before the hour before it,
  and two notifications in the same second could swap (one with microseconds, one without).
- **Control** (0.40.1): the names on the group pills, on the group headers and on the toggle tiles are shown as
  text. An entity name such as "Luce <sala>" lost the part in angle brackets, and markup in a name was drawn.
- **Bands** (0.22.1): a band's own `name` is shown as text, and the labels of its time and volume fields keep the
  whole name even when it has quotes in it.
- **Scenarios** (0.34.1): the `name` of a group from `groups:` is shown as text in its header.

## [1.2.0] - 2026-11-08

> **Action needed if you use the automations card.** Its list no longer comes from
> `/local/supernotify/automations.json`: set up `sensor.supernotify_automations` as described in
> [the card's page](docs/cards/automations.md), then delete `config/www/supernotify/automations.json`.

### Security
- **automations** (0.23.0), **dashboard strategy**: the list of the automations that notify (entity id, alias,
  category, source file) was written by `tools/genera_vista_automazioni.py` to `config/www/supernotify/`, which Home
  Assistant serves at `/local/` without authentication, so anyone who could reach the instance could read it
  (hacs/default#11548). The script now writes it to `config/supernotify/automations.json` and removes the old copy
  under `www`; a `command_line` sensor exposes it in its attributes and the card and the strategy read it from
  `sensor.supernotify_automations` (option `manifest_entity`), through the same authenticated connection as every
  other entity. The list also refreshes on its own when the sensor changes.

### Removed
- **automations**: the `manifest_url` option (ignored if still in a dashboard) and the strategy's request to that URL.

## [1.1.0] - 2026-11-07

### Added
- **All cards**: `style: auto` (also "Automatic" in the visual editor's Colours): the cards follow the Home
  Assistant theme when one other than the default is in use - picked in the profile, else the server's - and keep
  the SuperNotify colours on the default theme. Switching theme from the profile redraws the card without a reload.
  The default stays `style: supernotify`.

### Changed
- **All cards**: with `style: theme` the card background is the theme's `--ha-card-background` (falling back to
  `--card-background-color`), the same as Home Assistant's own cards: glass themes with a semi-transparent card
  background now look the same on the SuperNotify cards. Buttons and fields inside keep the solid card colour.
  With the SuperNotify colours nothing changes.

### Fixed
- **All cards**: with SuperNotify 2.18, where each delivery switch is listed under its transport's own device, a
  delivery's alias was shown with the transport in front ("Mobile Push Delivery Notifica sul telefono"), and a
  delivery without an alias showed its transport and technical name as if they were one. The device part is now
  dropped, so the alias reads as before ("Notifica sul telefono"). Names from earlier SuperNotify versions are
  unchanged.
- **appliances** (0.3.1): a "time left" entity that holds a timestamp (the moment the cycle ends) is read as that
  moment. It was read as a number of minutes - the year, about 34 hours - so the end shown was a day and a half off.

## [1.0.0] - 2026-10-23

> **Breaking: requires SuperNotify 2.13+ and Home Assistant 2026.2+.** The code that kept the cards
> working on older versions is removed. On an older SuperNotify or Home Assistant, stay on 0.92.0 until
> you update. Options of the removed paths are ignored (a dashboard that still has them keeps loading).

### Removed
- **archive** (0.45.2), **why**, **recipients** (0.31.1): the bridge of before SuperNotify 2.10 - the
  `sensor.supernotify_archivio` command_line sensor, `shell_command.sn_archive_detail` and
  `tools/sn_archive_index.py`. The options `source: sensor`, `entity`, `service` (archive / why) and
  `archive_entity` (recipients) are ignored: everything comes from `supernotify.enquire_archive`.
  **If you used them:** remove the sensor, its refresh automation, the shell command and the script from
  your configuration.
- **archive** (0.45.2): the list of full documents used when SuperNotify had no `verbosity: summary`
  (before 2.12.1); the list is always the light one.
- **stats** (0.33.2): the statistics from the "last notification" helpers and the day-by-day reading of
  the archive. The options `source`, `daily`, `time_entity`, `priority_entity`, `channels_entity`,
  `period_entity`, `sent_today_entity` and `count_entity` are ignored: the figures always come from
  `enquire_archive` `verbosity: daily`, in one call. **If you used them:** remove the
  `input_datetime.supernotify_last_time` / `input_text.supernotify_last_*` helpers, the two automations
  that wrote them and the `supernotify_inviate_oggi` utility meter. The rows the card kept in the browser
  for the day-by-day reading (`supernotify-stats-archive`, up to a few hundred KB) are deleted on first load.
- **overview** (0.40.1): the "three / five numbers" of before SuperNotify 2.12.1 (sent since startup or
  today, failures from `sensor.supernotify_failures`, ...). `stats: full` and `sent_today_entity` are
  ignored: the four numbers from the archive (today, delivered, channels, silence) always.
- **composer** (0.25.2): the version checks on `update.supernotify_update` - "Try without sending" shows
  whenever SuperNotify is running (`dry_run: false` still hides it), a notification without text is no
  longer refused, and the dry run checks duplicates by default (`dry_run_dupe_check: false` skips it).
  `update_entity` is no longer used by this card.
- **simulator** (0.18.0), **deliveries** (0.33.2), **scenarios** (0.33.1): the version checks for the dry
  run; `dry_run: false` still keeps the simulator's own estimate.
- **deliveries**, **transports**, **recipients**, **scenarios**: the `binary_sensor.supernotify_*` of
  before the switches (SuperNotify 2.7 / PR #207): rows, names and toggles come from the
  `switch.supernotify_*` entities only. A manual scenario is recognised by its entity registry entry, no
  longer by its translated name.
- **control** (0.39.2), tile features: the pause fallbacks of before `supernotify.snooze` - the push
  button event for admins and the voice commands for everyone else; `snooze_via: event | voice` and
  `snooze_action` still choose them on purpose.
- **tools** (0.2.3): the note about SuperNotify 2.12.0 failing to return its configuration (#241, fixed in 2.13).
- Dashboard strategy: the Home Assistant version check for tabs with icon and name (2026.2 has it).
- The bundle is about 6% smaller again (1,008,867 → 952,625 bytes; gzip -9 284,758 → 267,934).

### Fixed
- **deliveries** (0.33.2), **transports** (0.27.2), **recipients** (0.31.1), **scenarios** (0.33.1): a switch
  that Home Assistant refuses (a user who is not an administrator gets "401 Unauthorized") goes back where it
  was and says why when you hover it, instead of staying moved as if it had worked.
- **control** (0.39.2): the pause panel and the "held back during the pause" list are no longer redrawn on every
  notification sent - an open channel / priority menu closed under your finger and the open list folded back.
- **control** (0.39.2): with `status: false` the card no longer asks SuperNotify for the active scenarios and
  who is home, which it did not show anyway; at start the last notification is read once (it was read twice)
  and who is home is read right away instead of after the first minute.
- **bands** (0.21.2): a volume slider let go on the value it started from no longer freezes the card until the
  next real change.
- **archive** (0.45.2): a detail that failed to load (a timeout, a lost connection) is asked again when you open
  it, instead of showing the error until the page is reloaded; at most 60 details are kept in memory.
- **archive** (0.45.2): a channel skipped as a duplicate is routine in the list as it already was in the detail:
  a delivered notification with one channel skipped as a duplicate is no longer flagged "to look at" in the list
  while its detail shows no problem. The list and the detail now share one set of routine skip reasons.
- **appliances** (0.2.23): the statistics kept in this browser are no longer lost for all appliances but one
  when they load together (each wrote back its own copy); values are stored with one decimal.
- **stats** (0.33.2), **automations** (0.21.5): a timeout or a lost connection on the first read of the daily
  totals no longer switches them off until the page is reloaded (the card then read notification by
  notification); only an answer without days, or `daily` refused, does.
- **stats** (0.33.2): the totals come from the archive whenever SuperNotify's `enquire_archive` action takes
  `verbosity`, also without the `update.supernotify_update` entity (the slow history path was used).
- **tools** (0.2.3), **simulator** (0.18.0), **composer** (0.25.2): the actions, the simulator's and the
  composer's dry run give up after 30 s instead of waiting forever.
- Links to a card on another view: a failed read of the dashboard configuration is tried again after a minute
  instead of never; cards removed from the dashboard are no longer kept in memory; technical names are fully
  escaped.

### Performance
- **appliances** (0.2.23): a change of a plug's power rewrites the power figures only, in the list and in the open
  panel, instead of rebuilding them (drawings keep moving): 10.2 → 2.5 ms per update with the list, 20.4 → 3.7 ms
  with a panel open (bench, 3 appliances). The statistics of the last 10 days are read again from an hour before
  the last reading (17,352 → 39 rows for 3 plugs), the 30 days of a robot's or device's history the same way, and
  two reads of the same plug at once become one. The notifications of the appliances are read again when
  SuperNotify sends one, not every 30 s; the documents read for them no longer rebuild the archive card's list.
  Two appliances cards with different options keep a list each. The minute tick draws nothing while the card is
  off screen, and no timer redraws a card that left the page.
- **archive** (0.45.2): a read of the archive that brings nothing new no longer redraws the list, and readings that
  end together redraw it once: per new notification 175 → 55 ms, 2 → 1 list redraws. The status of a row is worked
  out once per drawing (it was up to six times), the time formats are made once, and the list has one listener for
  all its rows. First drawing of 150 rows 93 → 44 ms.
- **scenarios** (0.33.1): no poll of its own - the active scenarios are shared by every card (one interval less
  per scenarios card on the page); `poll_seconds` is accepted and ignored. The rows come from the scenario
  entities alone, not a scan of every entity of the house.
- **deliveries** (0.33.2), **transports** (0.27.2), **recipients** (0.31.1), **overview** (0.40.1): a list that did
  not change is not rebuilt, and one listener serves all the rows and switches; the scenario effects, the "fallback
  for" tags and the channels per transport are worked out once per drawing. An update that concerns them:
  deliveries 3.2 → 0.9 ms, transports 2.8 → 0.8 ms, overview 5.7 → 2.9 ms.
- **overview**, **simulator** (0.18.0), **stats**, **archive**: the daily totals are read once a minute at most while
  nothing new is sent (overview, archive priority filters and stats card asked each on their own); the overview
  no longer asks for the active scenarios it already has; the simulator reads its data once at start and, in
  dry-run mode, not the default channels it does not use.
- **composer** (0.25.2), **control** (0.39.2), tile features, status badge: lists worked out once per drawing;
  the pause feature no longer works out the whole health for its text; a feature given hass, context and entity
  together draws once.
- Shared: the rows of the switches are no longer copied for every card, the people and the scenario sensors are
  listed once per update for the page, answers are copied with `structuredClone`. A page with every card mounts in
  279 ms instead of 368 ms, the card picker in 210 ms instead of 274 ms (bench, 3,045 entities). `npm run bench`
  runs the benchmark, now with an archive and an appliances scenario.

### Changed
- **Lighter bundle**: about 11% smaller (1,135,135 → 1,008,538 bytes; gzip -9 321,747 → 284,632) with no change
  in behaviour: code that nothing called any more, translations that nothing read, CSS for markup that is gone and a
  second copy of the statistics strings in every language are removed (**overview** 0.40.1: only this cleanup).
- The release history is now only in this file: the changelog at the top of `supernotify-control-card.js` (and the
  one inside the appliances card) is gone.
- **archive** (0.45.2): `supernotify-why-card`, the old name kept as an alias, now shows the archive card's version
  in its footer and the archive card's visual editor.
- **scenarios** (0.33.1), **simulator** (0.18.0): the built-in icons no longer include a few scenario names of one
  particular installation (`notifiche_vocali_solo_ufficio`, `notifiche_vocali_off`, `cn_dnd_orario`, `dnd_globale`,
  `presenza_ingresso`). New option `icons` sets the icon of any scenario: `icons: {my_scenario: "🔔"}`; without it
  a scenario that is not in the built-in list shows 🎬.
- **simulator** (0.18.0), **composer** (0.25.2), **deliveries** (0.33.2): why a channel would not send (dry run,
  "Try this channel", the last send of a channel) now uses the same words as the archive's detail, in every language -
  for example "its transport is off" instead of "transport off", "no action to call" instead of "no action",
  and, in the languages other than English and Italian, "duplicate of a recent notification" instead of "duplicate".

## [0.92.0] - 2026-10-21

### Performance
- **Lighter on every state change in the house.** The entity list is counted once per update for the whole
  page (it was counted twice per card), and a card that saw nothing relevant no longer takes a new snapshot.
  The delivery / transport / recipient rows and the scenario sensors are worked out once per update for
  every card, the status badge and the health checks, instead of each one scanning all the entities again
  (the deliveries card did it once per row).
- **stats** (0.33.1): the version boxes are redrawn only when one of the two update entities changes - it
  redrew them on every state change.
- **Accessibility pass**: after a redraw only the new elements are looked at, not every element of the
  card; the full redraw no longer triggers a second pass.
- **Cards opening together** send one "cards on the page" event instead of one each.
- **archive** (0.45.1), **devices** (appliances 0.2.22): no live preview in Home Assistant's card picker -
  it read the archive, config entries and statistics every time the picker opened. The picker shows the
  description instead; the cards are unchanged on a dashboard.

### Fixed
- **appliances** (0.2.21): a device added by hand on a plug (a boiler, a heater) is idle once the plug has drawn no more than the threshold for the grace period, instead of "running" at 0 W until the statistics of the next 5 minutes - or longer after a restart of Home Assistant - say the cycle is over.
- **appliances** (0.2.20): a plug appliance whose newest notification of Autonotify is a "live" one - its end lost, or Home Assistant restarted between the two - no longer stays "running" at 0 W: once the plug has been at rest past the grace period and 10 minutes more, and the statistics have no cycle under way, it is idle.

## [0.91.0] - 2026-10-17

### Added
- **appliances** (0.2.0), new card: the appliances [Appliance Autonotify](https://github.com/rhizomatics/appliance_autonotify)
  watches. What asks for something (finished and not emptied, a stuck robot vacuum) and what is running
  come first as cards, with the power now (W / kW) when there is a power sensor: an animated drawing of its own (washer, dryer,
  dishwasher, oven, 3D printer, boiler, dehumidifier, robot vacuum with or without its dock) that follows its state - time left
  and progress on the display, paused, to empty (with a reminder set, or for over 2 hours), needs help,
  charging, going back to its dock - else an mdi icon, coloured status dot, start → end, duration, kWh and cost of the last
  cycle, one main button - **Emptied** fires the very "Finished" button of the notification
  (`mobile_app_notification_action`), **Resume cleaning** is `vacuum.start` - and a ⋮ menu (Switch off
  the plug, Remind me later, Details, Settings). Running: the estimated end, a bar and the time left, from
  the appliance's own remaining time or the average of its short / long cycles. Idle appliances are rows
  under "Idle". On a computer the appliances that ask for something sit side by side with bigger drawings, the idle ones in columns. Drawings, their movements and the robot's dock are switches in the editor (`illustrations`, `animations`, `robot_dock`); the movements stop off screen. `?device=<device or entry id>` in the URL puts one first, outlined. A badge counts the
  appliances found and not set up yet. A tap opens the details panel (dialog; bottom sheet on a phone) on an **Overview** tab - the drawing, the state, the cycle under way or the last one, the average, the notifications sent, what the device says (plug, battery, consumables, temperatures) and the buttons for now - with the history one tab away: power now, Today /
  Week / Month / Year, energy of each cycle this month (short / long / unusual), averages, latest cycles,
  the appliance's notifications in the archive, and the last 7 days one row a day; for a robot vacuum, its cleanings (count, time, m²) from its own totals and state history; for a 3D printer (or a Home Connect appliance), its prints (duration, filament, name, failed ones marked) from its state history.
  A 3D printer is found on the device that prints, not on another device with the same name. Data: the entries (`config_entries/get`), the plug /
  vacuum / device found by name (`appliances:` overrides), the state from what Autonotify sent through
  SuperNotify (its archive), cycles and energy from the recorder's statistics. Costs only with
  `price_per_kwh` or `price_entity`. 11 languages.
- **appliances**: devices added by hand (`devices:`) next to Autonotify's - a dehumidifier, a heater, anything with a power sensor, a vacuum or a state of its own - with the same drawings, overview and history; `info:` lists entities to show in the overview. `device: <name>` shows one device alone, its overview and history inside the card. The card is now `supernotify-devices-card` ("SuperNotify devices" in the picker); `supernotify-appliances-card` stays as an alias.
- **appliances** (0.2.19): a robot that goes back to its dock to wash its mop and out again is on one cleaning, not two or three: runs up to 45 minutes apart are joined unless the area of the cleaning under way went back to zero between them.
- **appliances** (0.2.18): a notification of Autonotify whose title has not the appliance's name (a title of your own, "🧺 Bucato pronto") is found by its tag: the newest 40 rows with no name in the title are read once - a finished washer stayed "running" all night.
- **appliances** (0.2.17): Autonotify's notifications are found also when their title has an emoji or more words around the appliance's name ("🧺 Lavatrice", "🤖 Bruno ha finito") - a cycle under way showed as the last one, still to empty; the newest 16 rows of each appliance are read instead of 10.
- **appliances** (0.2.16): the overview's rows two by two, each still the name and its value side by side (one by one under 360 px).
- **appliances** (0.2.15): a row of `info:` whose value says nothing - an oven's phase "None" at rest, unknown, unavailable - is not shown.
- **appliances** (0.2.14): beside the drawing nothing the state already says - an error says what went wrong, an idle device with no average shows its last cycle there (and not again in the boxes), a plug that is off says for how long; **Commands** is a pill in the row of buttons; the full-screen chart has the day under the bars, a dashed line for the average and a tap on a bar says that cycle (time, duration, kWh, cost); a dock's state row is called **Dock**; values that open something end with a small › instead of a dotted underline.
- **appliances** (0.2.13): one head in every tab - the drawing big on the left, beside it the name, the state and what matters now (the end, how long it waits to be emptied); notifications, settings and device as round buttons in a column on the right. The usage tab shows Today / Week / Month / Year in one row and **See chart**, which opens the per-cycle chart, the last 7 days and the last cycles full screen. What is worn or due is a dot on its tab (the tooltip says what), no longer a row of the overview.
- **appliances** (0.2.12): a history read waits up to 2 minutes instead of 30 s - a Home Assistant busy at night answers late, and giving up early only made it compute the same read again.
- **appliances** (0.2.11): a history read that fails (a timeout while the phone wakes up) is tried again by itself - in 15 s, then less often - keeping what was already shown; with nothing to show the panel says the read failed, with **Try again**, instead of "timeout" or "the power sensor has no statistics".
- **appliances** (0.2.10): no ring around the drawing - the band on top says the state once; while it runs a bar under the end fills in the colour of the phase.
- **appliances** (0.2.9): the overview looks the same in every state - the drawing in its ring (filling, full orange to empty, full red on error, empty idle) with what matters now beside it (the end, how long it waits, the error, the average cycle), the cycle in four boxes (under way or last), then the rows; consumables and maintenance in a tab of their own, settings in another, the overview keeps one row of what is worn or due; switching the plug off asks for a second tap (panel and ⋮ menu).
- **appliances** (0.2.8): more than three buttons of your own go in a **Commands** menu, in groups (`group:`); `commands_menu: auto | always | never`; `when:` shows a button only in the states listed; `confirmation: double` asks for a second tap on the button instead of a dialog.
- **appliances** (0.2.7): running, the overview opens on the drawing inside a ring that fills with the cycle, coloured by phase (rinse, spin, dry, heat), the phase under the drawing, the end big beside it, program and phase (`program:` / `phase:` or from the device); the last cycle as four boxes (start → end, duration, energy, cost); an icon on every row; consumables as a grid of bars with short, distinct names; a band in the colour of the state on cards, panel and one-device card; a short drop of the source keeps the last state for 15 minutes, marked "connection lost".
- **appliances** (0.2.6): maintenance every N cycles - `maintenance:` is a list (drum and filter, filter and salt), each with the cycles done since the last one (`count:`) or left (`left:`) and `every:`; the overview shows "46 of 50 · in 4 cycles" with a bar, the card and the row a 🔧 reminder when it is near or due, and **Done** (asked first) runs `done:` - a counter is reset, a script or a button of yours.
- **appliances** (0.2.5): a device added by hand whose power sensor is unavailable (the meter offline) runs while its plug is on.
- **appliances** (0.2.4): what can be changed folds under ⚙️ Settings; two entities on one row (`entities: [from, to]`); Notifications / Settings / the device as icon buttons; "reading…" while the history loads instead of "no cycle yet"; `cycle_entity:` takes the cycles from a state when the power sensor is no use.
- **appliances** (0.2.3): a compact panel and one-device card - the drawing in the header, power / plug / battery on one line, every button in one row of small ones (the main one filled, no menu). The overview's rows open Home Assistant's own dialog of the entity, to change it; `info:` rows can be named; `actions:` adds buttons of your own (a script, a button, a toggle, or any `tap_action`, with `confirmation`); **Switch on the plug** when it is off (`switch_on_button: false` hides it).
- **strategy**: an **Appliances** view (Elettrodomestici, Haushaltsgeräte, ...) right after Archive, only when Appliance Autonotify has an appliance.

### Changed
- **archive** (0.45.0): opened from the appliances panel, it shows only that appliance's notifications.
- `tools/showcase.mjs` runs on Windows (file URLs) and has the appliances shots;
  `tools/check_card_versions.py` ignores blank lines at the end of a card.

## [0.90.0] - 2026-10-17

### Added
- **archive** (0.44.0): notifications sent by Appliance Autonotify (washing machine, dishwasher, ...)
  are recognised from their mobile push tag `appliance_<entry_id>` (`_end` at the end of the cycle):
  "🧺 Autonotify · Washing machine" under the title, an **Appliances** filter, and "Sent by 🧺 Autonotify ·
  Washing machine" in the detail instead of "sender not known". The name is the title of the config
  entry (`config_entries/get`, read once). Only full documents carry the tag - the 20 newest and any
  one opened - so the filter says it looks at those alone.

### Fixed
- **archive** (0.44.0): a summary row is redrawn from its full document once opened, as meant since
  0.86.0 (the check ran after the index had already been rebuilt, so it never fired).

## [0.89.0] - 2026-10-15

Up to date with SuperNotify 2.13-2.15.

### Added
- **deliveries** (0.33.0): how each channel's last send went - "✔ sent 5 min ago", "✖ failed 21:07",
  "⏭ skipped: snoozed" - from `last_outcome` / `last_sent_at` / `last_skip_reason` on the delivery
  switch (SuperNotify 2.14); the same as "Last send" in the detail.
- **overview** (0.40.0), status badge and tile: channels whose last send failed are a red item of the
  status ("✖ 1 channel failed on the last send"), opening them in the channels card; `ignore:` applies.

### Changed
- **archive** (0.43.0): the Critical / High filters read the whole window in one call with
  `enquire_archive` `priority` (SuperNotify 2.14), kept in the browser until the daily totals change,
  instead of one call per day that has some. Older SuperNotify: one call per day as before.
- **scenarios** (0.32.0) and every card showing active scenarios: with `scenario_control: {refresh: true}`
  (SuperNotify 2.13+) the active scenarios come from the live binary_sensors, with no
  `enquire_active_scenarios` every 30 s. With refresh off, an older SuperNotify or no update entity
  the cards ask SuperNotify as before.

## [0.88.1] - 2026-10-10

### Fixed
- **overview** (0.39.1): the 30 days behind the numbers are read through the daily store shared with
  the stats card and kept in the browser, so after the first time only today is read (30 days took
  about 4 s on a busy archive at every refresh; today about 0.5 s).

## [0.88.0] - 2026-10-10

The overview redrawn from the Panoramica study ("Proposta 2"): each piece of information in one
place, colour only for the state.

### Added
- **overview** (0.39.0): `parts:` - `status`, `numbers`, `last`, `occupancy`, `scenarios` - so two
  overview cards can split the blocks across a dashboard, each reading only what it shows.
  `repeat_entity` (🔁 Repeat on the last notification), `cards_update_entity`, `help` (a "?" with
  the legend in the status band).
- **stats** (0.33.0): `kpis: false` (no number boxes; the header says the period, the total and the
  daily average) and `versions: false` (no version boxes).

### Changed
- **overview**: the health list is a status band - state on the left, what to look at with its own
  button (▶ Resume on a pause, Open on the rest), versions of SuperNotify and of the cards on the
  right. Four numbers from the archive's daily totals (one call, 30 days): Today with yesterday and
  the 30-day average, Delivered today with the duplicates dropped and the failed channels, Channels
  on, Silence (pauses and do-not-disturb); an older SuperNotify keeps the numbers of before. The last
  notification has its time in the title and Why opens the archive card on another view too. Active
  scenarios are rows with what each changes, plus one line with the effect now.
- **stats**: the busiest day with its duplicates and today under the daily bars; peak hour and
  weekend difference in the chart titles; channel errors in their own column; priority and day
  period as text; insights folded.

## [0.87.0] - 2026-10-09

### Added
- **Dashboard strategy**: an **Archive** view of its own, right after Home (`mdi:archive-outline`,
  🗂️ with `tabs: emoji`, title in all 11 languages): the archive card at full width, with
  `max_height: calc(100vh - 300px)` and `pause_sender: true` as defaults (`cards: {archive: ...}`
  changes them).

### Changed
- Home no longer shows the archive while the Archive view is there. Like every view it can be left
  out of `views:` (e.g. `views: [home, send, setup, stats]`): the archive then goes back into Home.

## [0.86.0] - 2026-10-08

A lighter archive. Measured on a real installation (about 140 notifications a day): a notification
is about 5.7 KB in full and 1 KB as a summary; 40 full notifications covered the last 2-3 hours.

### Changed
- **archive** (0.42.0): the list is read with `enquire_archive` `verbosity: summary` (SuperNotify
  2.12.1+), 150 notifications by default (`limit`, up to 500) - about a day, for less than the 40
  full documents of before. Only the 20 newest are read in full; any other notification is read in
  full when opened, and its row is then drawn from it. With an older SuperNotify the list is `limit`
  full documents, as before.
- **overview** (0.38.0): "channel failures today" from the daily totals of today (`verbosity: daily`, a few
  KB); it counted the last 40 notifications only.
- **recipients** (0.31.0): the last notification of each person from the light list.

### Added
- **archive**: **Critical** and **High** filters over the whole archive (31 days), with their
  counts; shown when there is at least one (`priority_filters: false` hides them). How many per day
  comes from `verbosity: daily` (shared with the stats card), then only the days that have some are
  read, and kept in the browser.

## [0.85.0] - 2026-10-08

The notification history and its "why" in **one card** (archive 0.41.0).

### Changed
- **supernotify-archive-card**: list on the left, the detail of the notification you tap on the
  right (one under the other when the card is narrow). The detail is the one of the why card:
  call, scenarios, people, every channel with why it went out or not, problems first with what to
  do, folded routine skips and channels not involved, the trace; plus a verdict on top ("Arrived
  on 3 channels of 4 · Telegram failed") and the pause bar at the bottom.
- List: one line per notification with a status mark (✔ arrived, ! failed or worth a look, ⊘ went
  out on no channel) and one line saying how it went, instead of one pill per channel; priority
  only when not medium; repeats of the same notification in a row folded into "×N" (tap to open,
  `group_repeats: false` to turn off); filters with their counts; today's summary on top; "?" opens
  how to read the card (the long intro is no longer needed).
- **supernotify-why-card** (0.16.0) is now an alias of the archive card: existing dashboards keep
  working. It is no longer offered in the card picker, and the dashboard strategy no longer adds it
  to Send. `snWhyOpen()` (recipients, control, overview "Why ›") opens the notification in the
  archive card.
- With the sensor bridge and no detail service, the detail shows what the index row knows (channels
  with outcome and reason, scenarios, counts).
- `tools/showcase.mjs`: archive shot 1100 px wide, why shot in a 460 px column; `SN_CHROMIUM` to use a
  local Chromium.

## [0.84.0] - 2026-10-08

### Changed
- Dashboard strategy: view tabs show an mdi icon **and** the view name again, through Home
  Assistant's `show_icon_and_title` (2026.2 and later). On older versions the tabs keep the name
  only, never an icon alone.

### Added
- Strategy option `tabs: icons | emoji | text` (default `icons`): `emoji` puts an emoji before the
  name instead of the icon, `text` shows the name alone.
- Strategy option `icons: {view: ...}` to change one view: `mdi:xxx` goes in the tab icon, anything
  else (an emoji) is put before the name.
- README example dashboard: `show_icon_and_title: true` on every view, so the tabs keep their names.

## [0.83.0] - 2026-10-08

Visual pass on every card, checked on a real dashboard at desktop and phone width.

### Changed
- Pause reason: pauses made from the cards read "from the dashboard" / "from the archive" instead
  of the raw "Dashboard: archive".
- "Paused until" uses the latest end and shows the weekday when it is not today, everywhere:
  status badge, pause tile feature, overview tile (0.37.2), archive pause bar (0.40.1).
- Notification titles in archive, why (0.15.1), control (0.39.1), overview and the last-notification
  feature: Telegram-style `*bold*` / `_italic_` marks are dropped and an emoji that both opens and
  closes the title ("⚠️ Battery low ⚠️") is shown once.
- stats-card (0.32.3): channel errors on their own small line under the total, so totals line up.

### Fixed
- deliveries-card (0.32.1) / transports-card (0.27.1): the expand arrow was a 12px glyph stuck at
  the top of the row; now readable and centred while the row is closed.
- scenarios-card (0.31.1): a condition with no result showed "· · condition" (the unknown mark was
  the same dot as the separator).
- bands-card (0.21.1): the "no voice" badge broke over two lines as an empty pill next to "now".
- recipients-card (0.30.1): "at home" / "away" no longer split over two lines.

## [0.82.0] - 2026-10-08

### Changed
- control-card (0.39.0): the pause tile and the "Paused now" list read better.
  - Tile: time left in hours ("24 h", not "1440 min"), end time first with the weekday when it is
    not today ("until 00:50 (Fri)"), then one subject plus "+N"; text clamped to 3 lines.
  - Panel rows: name and details stacked and wrapped, Resume button aligned.

### Fixed
- control-card: in the "Paused now" list the name ran over the details (a shared `.sl` style had
  `white-space: nowrap`).
- control-card / overview-card (0.37.1): a tag pause on an automation or script showed the raw
  id ("automation.controllo dispositivi ..."): SuperNotify returns the tag with spaces instead of
  underscores, so the friendly name was never found. Now the name is shown, with 🤖 / 📜.

## [0.81.0] - 2026-10-08

### Added
- archive-card: `pause_sender: true` also offers the automation or script that sent the
  notification (found in the logbook, as the why card does), so almost every notification can be
  paused, not only the ones with `entity_id` in their data. The entity stays first when there is
  one: it is narrower than the whole automation. Needs a SuperNotify whose tag snooze matches the
  sender (rhizomatics/supernotify#270): off by default, because with an older SuperNotify the pause
  would be accepted and match nothing.

### Fixed
- archive-card: a pause made while the pauses were being read could show as not made until the next read.

## [0.80.0] - 2026-10-07

### Added
- archive-card: pause one notification. An open row gets a pause bar - 30 min, 1 h, 4 h or 24 h,
  for everyone (default) or only for me. It is SuperNotify's tag snooze (`supernotify.snooze`,
  `scope: tag`) on the entity the notification is about: `entity_id` in its data, or its camera.
  Every notification about that entity is held back until the pause ends - the "offline" and the
  "back online" alike. A row whose entity is already paused says until when, with Resume.
  Not offered for critical notifications (a tag snooze would hold back a critical too), nor when
  the call names no entity: the bar then says to add `entity_id` to the call's data.
  "Only for me" takes you off the people the notification goes to; channels with fixed targets
  (speakers, the dashboard) still play. Needs a SuperNotify with `supernotify.snooze`. `pause: false` hides it.
- Pause labels: a tag snooze on an entity shows the entity's name.

### Fixed
- A pause made a moment ago could read as already over when Home Assistant's clock is a few
  seconds ahead of the browser's (`snoozed_at` slightly "in the future" was taken as yesterday).

## [0.79.0] - 2026-10-05

### Added
- why-card: a notification dropped as a duplicate gets a box on top - when the same text went out
  and how many seconds earlier, with a link to the original. When both came from the same run of an
  automation or script (same context), it says so and names it: that run calls SuperNotify twice
  with the same text (an Alexa branch and a Google branch are the usual cause).

### Changed
- why-card: "duplicate" once in the header; the spoken text only when it differs from the message;
  the folded group says why the channels were skipped ("3 skipped · duplicate 2, channel condition
  false 1") instead of "skipped by a rule: normal"; "target required" only next to a missing target.

## [0.78.0] - 2026-10-05

### Added
- scenarios-card: each row says what the scenario does and why, without a tap. The channel chips
  show the volume it sets (🔇 muted, 🔉 vol 20%) with templates rendered now by Home Assistant,
  ⚙ for other options and 🎯 for other targets; the conditions with their result sit under the
  name; ⚠ marks a channel that another active scenario turns off (the "off" wins) or that is
  switched off. Before, a scenario setting volume 0 showed a green "✓ Alexa".
- overview-card: each active scenario chip adds what it silences or turns down, with its
  conditions as tooltip.

## [0.77.0] - 2026-10-05

### Added
- deliveries-card: a channel with a `fallback:` list shows "fallback: <channels>", and a channel
  named in another's list shows "fallback for <channel>". It reads the switch's `fallback`
  attribute (SuperNotify PR #260); nothing changes without it.

## [0.76.2] - 2026-10-05

### Added
- why-card: a channel that went out as the fallback of another (SuperNotify 2.13.0, delivery
  `fallback:`) reads "fallback for <channel>" instead of the raw `fallback:<name>`.

## [0.76.1] - 2026-10-05

### Fixed
- Cards stuck on "loading" on a page opened straight on a view (overview without last
  notification, who is home or active scenarios; stats and archive "reading"). A request sent while
  the page was still connecting could stay unanswered, and the card waited for it for ever. Every
  read the cards make now gives up after a time (10 s for SuperNotify's enquire actions, 20 s for
  the others, 60-90 s for the archive counts), so the next update asks again.

## [0.76.0] - 2026-10-05

### Added
- control-card: "while notifications were paused". Once a pause is over, the control card with the
  snooze tile shows what the pause held back: how many notifications (and how many only on some
  channels), the most frequent ones and the list, from SuperNotify's archive (notifications
  suppressed as SNOOZED). OK hides it until the next pause. `catch_up: false` turns it off.

## [0.75.2] - 2026-10-05

### Changed
- stats-card: SuperNotify reads every archive file for the daily counts (about 11 s for 30 days on
  a real installation, and the archive and why cards wait meanwhile). The daily counts are now kept
  in this browser: a finished day does not change, so after the first opening only the days since
  the last reading are asked for.

## [0.75.1] - 2026-10-05

### Fixed
- Pauses on SuperNotify 2.13.0: the snooze action became three, `supernotify.snooze` (minutes),
  `supernotify.silence` (until resumed) and `supernotify.unsnooze`, with no `command`. The cards
  call the one that fits (0.74.0 sent `command` and SuperNotify 2.13.0 refused it).

## [0.75.0] - 2026-10-05

### Added
- "Changed by hand" on the rows of the channels, transports, recipients and scenarios cards, for
  whatever was switched at runtime and so differs from the configuration (the switches'
  `overridden` attribute, SuperNotify after 2.12.1-beta2). The tooltip says that "Undo the changes
  made by hand" in the tools card puts it back.
- channels card: a channel that is off reads "off in the configuration" or "switched off by hand".

With SuperNotify versions without the attribute nothing changes.

## [0.74.1] - 2026-10-04

### Fixed
- archive-card and why-card: opened straight on their view, the list could stay on "reading the
  archive" although the archive had been read. They now redraw on the next update, and a reading
  that never answers is tried again after 20 s.

## [0.74.0] - 2026-10-04

Ready for SuperNotify's next release. Each new feature is used only when the installed SuperNotify
has it; with older versions everything works as before.

### Added
- Pauses through `supernotify.snooze`: any user gets the full pause panel (what, for whom, how long)
  and its Resume buttons, with no admin and no voice commands. The one-tap tile and the pause tile
  feature use it too. `snooze_via: action | event | voice` picks one way.
- Status badge and overview: "channels off" counts only the channels switched off by hand (the
  switches' `overridden` attribute), so channels meant to be off need no `ignore`.
- stats-card: with `enquire_archive` `verbosity: daily` the whole window comes in one call of a
  few KB, instead of reading every notification day by day. `daily: false` keeps the old way.
- control-card: `status: false` hides the status row, for a second control card in the same view.
- composer-card: `show_off: true` offers the channels that are off too.

### Fixed
- automations-card: one heading per category, also when the manifest mixes categories.
- composer-card: channels switched off, or whose transport is off, are no longer offered.

## [0.73.2] - 2026-10-04

From a look at every view on a real installation.

### Fixed
- why-card: a channel skipped for *no target* is shown as a problem only when the call asked for it
  by name, or when SuperNotify counted a missed channel. An automatic channel with nobody to reach (e.g. `notify_entity`) is routine; SuperNotify
  2.11 doesn't count it as missed either.
- archive and why: messages with markdown links show the link text, also when the archive index cut
  the link in half.
- Dashboard strategy: the view tabs show their names, and Stats and Tools use the full width.

### Added
- overview-card: `ignore: [channel, ...]`, as on the status badge.

### Changed
- Italian: the snooze tile is called "Pausa".

## [0.73.1] - 2026-10-04

### Changed
- Status badge: when the only thing to report is channels off, it shows in grey, not as a warning.
  A fallback channel switched off in the YAML is often meant to be off.

### Added
- Status badge: `ignore: [channel, ...]` leaves channels out of the count. `channels_off: false`
  leaves the count out altogether.

## [0.73.0] - 2026-10-04

Eleven languages, the same as SuperNotify's own.

### Added
- **German, Spanish, French, Dutch, Polish, Portuguese, Japanese, Simplified Chinese and Hindi**,
  besides English and Italian. They cover every card, the visual editor, the status badge, the tile
  features and the dashboard strategy. The language follows Home Assistant's, or `language:` in a
  card.
- Words the cards share with SuperNotify (priority, scenario, transport, recipient, outcomes, dry
  run) follow SuperNotify's own translation of each language.
- A string still missing in a language shows in English. The voice commands used for pauses by
  users who are not admins stay English/Italian, the only languages SuperNotify's sentences have.

### Changed
- The download is larger (about 740 KB, about 200 KB compressed, as Home Assistant serves it).

## [0.72.0] - 2026-10-04

SuperNotify in Home Assistant's own cards.

### Added
- **Status badge** `custom:supernotify-status-badge` for any view: transports with errors, channels
  off, pauses in force, otherwise *All good*. The colour and icon follow the worst of them, and the
  tooltip lists them all. A tap opens `navigation_path` or the counter's dialog. It is on top of
  *Home* in the dashboard strategy (`hide: [badge]` leaves it out).
- **Tile features**, under *Add feature* of a tile card:
  - `custom:supernotify-pause` on `sensor.supernotify_notifications`: 30 min, 1 h or 2 h, and
    *Resume* while paused. Administrators pause through the push-button event, anyone else through
    SuperNotify's voice commands;
  - `custom:supernotify-last` on the same tile: the title and age of the last notification;
  - `custom:supernotify-test` on `notify.recipient_<name>`: a test through the whole pipeline,
    with two taps.
- [docs/native.md](docs/native.md).

## [0.71.0] - 2026-10-04

A dashboard that builds itself.

### Added
- **Dashboard strategy** `custom:supernotify`: put `strategy: {type: custom:supernotify}` in a
  dashboard's raw configuration and the views come from your installation. You get Home, Send,
  Setup, Stats, and Tools for administrators only. Each card gets the configuration its card picker
  would suggest; transports, scenarios, recipients, time bands and automations appear only when
  there is something to show. Options: `title`, `views`, `hide`, `cards`. See
  [docs/dashboard.md](docs/dashboard.md).
- Links between cards work on such a dashboard too: the view map is built from the generated views.

## [0.70.0] - 2026-10-04

SuperNotify 2.12.1: statistics from the archive, dry runs without workarounds.

### Added
- stats-card: on **SuperNotify 2.12.1 or later** the figures come from SuperNotify's own archive
  (`enquire_archive` with `verbosity: summary`): notifications per day, hour and weekday, priority,
  channels sent and failed, band of the day. The "last notification" helpers, the two logging
  automations and the utility meter are no longer needed. Duplicates are left out (nothing was sent).
  - Each notification is kept as a small row in the browser (a few hundred KB for a month), so only the new
    days are read after the first opening. The first opening reads one day per call and shows its
    progress (about half a second per day).
  - The band of the day is the applied scenario named like a band (`period_scenarios`, default
    `early_morning`, `morning`, `afternoon`, `evening`, `night`, `late_night`).
  - `source: archive` or `source: history` forces one source (also in the visual editor).

### Changed
- composer-card on SuperNotify 2.12.1+: "Try without sending" checks duplicates the way a real send
  would (SuperNotify keeps simulations in a cache of their own), and Send after a try is never held
  back, so the `force_resend` workaround is gone. `dry_run_dupe_check: false` still skips the check.

### Fixed
- stats-card: an older archive file with `scenarios` as an object (seen on 2.12.1-beta1) no longer
  stops the reading.

## [0.69.0] - 2026-10-04

Daily counts without a utility meter.

### Added
- stats-card: **`count_entity`** (default `sensor.supernotify_notifications`). SuperNotify's own
  counter is kept in Home Assistant's long-term statistics with no helper, so the daily chart is
  filled from it for the days the utility meter (`sent_today_entity`) has nothing for, or for all of
  them when there is no meter. Today is the live counter minus its value at midnight, not the last
  hourly compile. `count_entity: ""` turns it off.
- overview-card: without a utility meter, **Sent today** and yesterday come from the same
  statistics instead of "since startup".

### Changed
- docs: the `utility_meter` in the stats card setup is now optional.

## [0.68.0] - 2026-10-04

Phone and accessibility, in every card.

### Added
- Keyboard: whatever can be tapped (rows, chips, links between cards) can be reached with Tab and
  used with Enter or Space, with a visible focus ring.
- Screen readers: tappable rows and chips are buttons with a name (their text, else their tooltip),
  each on/off switch is named after its row, toasts and results are read out, the icons that
  replace emoji are hidden (the text beside them says the same).
- Touch screens (pointer: coarse): rows at least 48 px high, buttons and chips 40 px, a larger touch
  area around the switches. Nothing changes with a mouse.
- No animations when the system asks for reduced motion.
- README: a complete example dashboard (four views, sections layout).

### Fixed
- bands: no console error when no band is configured yet.

## [0.67.0] - 2026-10-04

Links between cards now work across the views of a dashboard.

### Changed
- overview-card / control-card: **Show ›**, the people and scenario chips and the status links also
  reach a card on **another view of the same dashboard**: the card reads the dashboard's configuration
  once (views you cannot see are left out), opens that view, and the target card shows what was asked
  (rows opened and outlined, pause panel open) as soon as it is drawn.

## [0.66.0] - 2026-10-04

Why a scenario applies, what it changes, and a test for each channel.

### Added
- scenarios-card: **tap a scenario** to see **why it applies or not** - each condition with its result
  and, for a state that does not match, the state it has now (`enquire_active_scenarios` with
  `trace: true`) - and **What changes if it applies / without it**: two dry runs compared, the channels
  that would be added or dropped. "All attributes" opens Home Assistant's dialog.
- deliveries-card: **Try this channel** in the detail of a channel: a dry run through that channel only,
  with who would receive it or why it would not send (SuperNotify 2.12+).

### Changed
- control-card / overview-card: active scenarios come from SuperNotify's own list first. Ready for
  SuperNotify 2.12.1, whose scenario `binary_sensor`s stay `unknown` unless `scenario_control.refresh`
  is on.

## [0.65.0] - 2026-10-04

The cards are linked to each other, and things are no longer repeated.

### Added
- **Links between cards** on the same page. Overview: *transports with errors* and *channels off*
  open those cards on the right rows, a pause opens the control card's pause panel, a person the
  recipients card, an active scenario the scenarios card. Control card: *Home* and *Active scenarios*
  in the status bar do the same.
- simulator-card: **SuperNotify's own answer** (2.12+): the same dry run as the composer's *Try
  without sending*, with the scenarios you pick and a priority. `dry_run: false` keeps the estimate.

### Changed
- overview-card: the last notification is left out when a control card on the page already shows
  it. `last_notification: true` or `false` decides instead.
- "Undo the changes made by hand" only in the tools card: the button left the transports and
  channels cards.

### Fixed
- control-card: the last notification is read as soon as the card loads, not only at the next
  notification.
- docs: the overview page now describes *Who is home* and SuperNotify's repairs (added in 0.63.0).

## [0.64.0] - 2026-10-04

Code cleanup: nothing changes on screen (the README screenshots match pixel for pixel, apart from the clock).

### Changed
- Every card extends one base class: the hass handling, colours, theme, attribute dialog and grid
  size were copied in each card. A fix there now reaches all 14 cards.
- One HTML escape function instead of 19 copies; shared helpers for the version footer, the active
  scenarios and the last notification (control and overview card); one "resume everything" in the
  control card. About 200 lines less.

## [0.63.2] - 2026-10-04

### Fixed
- control-card: with `snooze_announce`, a new pause made while another pause for everyone was in
  force was not announced, because SuperNotify held back the announcement too. Then the card calls
  the announce channel's own action (e.g. `notify.alexa_media`) with its targets and data.

## [0.63.1] - 2026-10-04

### Added
- control-card: `snooze_announce: true` says a pause out loud on the announce channel
  (`announce_delivery`, e.g. Alexa): "Non-critical notifications paused for 30 minutes", "Pause over",
  "Notifications back on". Before pausing (the pause would stop its own announcement) and after
  resuming. Off by default; a switch in the visual editor turns it on and off.

## [0.63.0] - 2026-10-04

Who is home, SuperNotify's repairs, the detail of channels and transports, and the rest of the composer.

### Added
- overview-card / control-card: **who is home for SuperNotify** (`enquire_occupancy`), the people and
  the occupancy its conditions see. `occupancy: false` hides it.
- overview-card: **SuperNotify's repairs** in the health list (admin users), with their title and a
  link to Settings › Repairs. `repairs: false` leaves them out.
- transports-card: when the last error happened and in which step; **tap a row** for the defaults
  (action, targets, priorities, options in plain words).
- deliveries-card: **tap a row** for transport, action, targets, options and data; **All attributes ›**
  opens Home Assistant's dialog.
- control-card: pauses show **why they were set** (by hand, by voice, by the assistant); users who
  are **not admin** pause through SuperNotify's voice commands (their own pauses). `snooze_via`
  forces one way.
- composer-card: text for email (`message_html`), video clip URL, **buttons** (`actions`,
  `action_groups`) and **per-channel settings** (`delivery_control`).

### Changed
- archive-card: what a voice channel said is recognised from SuperNotify's data, not from the
  channel's name, and named after that channel.
- deliveries-card / transports-card: a tap opens the detail instead of the attributes dialog.

### Fixed
- composer-card: the picture URL field had no input style.

## [0.62.0] - 2026-10-04

A tools card, a test button for each person, and the composer's advanced options.

### Added
- **supernotify-tools-card** (new): refresh entities, resume every pause, clean the archive and the
  pictures older than N days, undo the changes made by hand (all or one kind), each with its result
  on the same row. Every `enquire_*` question as a chip, with the answer as a readable tree and
  Copy JSON. Explains the 2.12.0 configuration error (#241).
- recipients-card: **Send a test** button, sends a short notification to that person only (second tap to
  confirm), and the **device list** (name, maker, model, system, app version) behind the devices chip.
- composer-card: **Advanced** section with spoken message, apply / require / constrain scenarios,
  snapshot URL and debug.

### Changed
- Icons: 🗂 and ↩ are now drawn as MDI icons like the others.

## [0.61.0] - 2026-10-04

Pause what you want, and see a notification as soon as it is done.

### Added
- control-card: the snooze tile opens a **pause panel**. Pause non-critical notifications, everything,
  one channel or one priority, for everyone or only you, for 15 minutes to 4 hours or until you
  resume. The panel lists the pauses in force, each with **Resume**, plus **Resume everything**.
  It uses the same `mobile_app_notification_action` event as the buttons of a push notification
  (SNOOZE, SILENCE, NORMAL). `snooze_panel: false` keeps the one-tap snooze.
- **Live updates**: the cards listen to SuperNotify's `supernotify_notification` event (2.10.3+), so
  archive, why, overview and control show a notification as soon as it is done - also one that
  nothing delivered, which the notifications counter does not count. Admin users only; the others
  keep the usual polling.
- why-card: **who sent it** (the automation or script, from the logbook, or the person), how long it
  took, the slowest channel and the share of channels that succeeded, the **targets no channel took**
  and **names that do not exist** in the call.

## [0.60.0] - 2026-10-04

Real data: what the cards show now matches what SuperNotify does.

### Fixed
- Active scenarios come from SuperNotify itself (`enquire_active_scenarios`, read every 30 s and right
  after a change made from a card). SuperNotify 2.12.0 can leave the scenario binary_sensors at their
  startup value, so the scenarios, overview and control cards could show the wrong scenarios as active.
- The last notification's title is shown again: SuperNotify keeps it in `condition_variables` and in
  each delivery, not at the top level of the notification.
- Overview "Failures" counts the channel sends that failed today (from the archive).
  `sensor.supernotify_failures` only counts crashes inside SuperNotify, so it stayed at 0 when a
  channel failed. Without the native archive the card still falls back to the sensor.
- Control: tiles and group pills toggle any domain - a `switch.*` do-not-disturb did nothing.
- Overview and composer list each channel once, by its name, also where the deprecated
  binary_sensor still exists next to the switch; the transports card counts "used by" over all of them.

## [0.59.2] - 2026-10-03

### Changed
- README: a link to this changelog and to the releases near the top, so it shows in HACS.

## [0.59.1] - 2026-10-03

Contrast checked on every text of every card, light and dark theme.

### Fixed
- The active row in the bands and scenarios cards was never highlighted: its colour was missing from
  the palette. It is now tinted green, with the "now" / "active now" badge on a solid background.
- Light theme: the green used for "delivered", "active now", "up to date" is a little darker
  (#17733d), so it passes WCAG AA (4.5:1) also on the green chips; it was 4.2-4.4:1.
- No more faded text where it fell under 4.5:1: the overview's health sentence, the version and
  "list updated" lines, the why card's skipped channels, the technical name in the scenarios card.

### Added
- `tools/contrast_audit.mjs`: measures the contrast of every text of the 13 cards in both themes
  (same demo data as the screenshots). What is left on purpose: the decorative "▾" and disabled
  rows, which WCAG does not require to meet contrast.

## [0.59.0] - 2026-10-03

Design review, part 2: finishing touches.

### Changed
- bands-card 0.20.0: one line per band - name and "until 13:00", start time, volume slider and
  percent - about 40% shorter. On a narrow card the name goes on its own line.
- scenarios-card: a manual scenario's "Apply now" is a button ("Applied" while on), so every row
  has a single switch, the one that enables the scenario.
- control-card: the snooze tile reads "Snoozed · 25 min" with "garden · until 22:05" under it.
- transports-card: the readable name comes first (Alexa Media Player, Mobile app, Text to
  speech...), with the technical name and "used by 2 channels" under it.
- stats-card: the hour and weekday charts are drawn at their real width when side by side, so
  their labels stay readable (10.5 px, hours every 6); day periods use the band names.
- why-card: step 4 (channels) is stacked like the other steps.
- archive-card: scenarios in force by name, not by id.
- simulator-card: the reason sits next to the channel name on wide cards.
- Archive and why: times follow the time format chosen in the Home Assistant profile (12/24 h).

## [0.58.0] - 2026-10-03

Design review, part 1: the cards look like one family, and six visible defects are gone.

### Changed
- One rule for technical names in every card: small and monospaced, and hidden when it says the
  same as the readable name (no more "Email · email" or "Morning · morning"). The transport in the
  channels card follows the same rule.
- Channels, transports, recipients and scenarios: a thin line between rows instead of a bottom
  border bent by the row's rounded corners.
- Stats-card number tiles are filled like the overview's, without a border.
- Archive: priority uses the same colours as the stats card - critical red, high orange, medium
  blue, low grey.

### Fixed
- Archive: "6 in the archive" when the total is not known, instead of "6 of ?".
- Why: "1 call" instead of "1 calls".
- Composer: "loading the picker…" instead of an orphan "…" under Target; it disappears if Home
  Assistant never provides the picker (the custom targets field still works).
- Stats: a channel with only errors shows "✖ 26" instead of "26 ✖26".
- Overview and stats: tile labels wrap instead of spilling out of the tile.
- Control: the last notification's title wraps to two lines (chips move below) instead of being cut
  with "…" in a narrow column.

## [0.57.0] - 2026-10-03

Fewer calls, a better card picker.

### Changed
- Cards on the same view share their reads of SuperNotify: control, overview, scenarios and
  simulator ask for the last notification, snoozes and active scenarios once between them (a
  request in flight or less than 2.5 s old is reused) instead of once each. A snooze, a clear or a
  send from the composer drops the shared copy and the other cards read again straight away.

### Added
- Card picker (**Add card**): every card shows a live preview and links to its documentation page.
- Starting configurations that fit any installation: the control card uses a do-not-disturb switch
  only if one exists, archive and why use SuperNotify's own archive (no sensor needed), and the
  bands card picks up helpers named like the README's (`input_datetime.…start_<band>` +
  `input_number.…<band>_volume`).
- bands-card with no bands shows how to add them instead of an error.

## [0.56.1] - 2026-10-03

Fixes seen on a real dashboard.

### Fixed
- overview-card 0.28.1: with `stats: full` the five numbers sit 3+2 (one row when the card is wide)
  instead of leaving an empty cell; four numbers sit 2+2.
- overview-card: a last notification without a title is shown as plain text, not as a bold headline,
  and is clamped to three lines instead of being cut mid-word.
- overview-card and control-card 0.29.1: markdown in the message (`[text](url)`, `**bold**`, `` `code` ``)
  is shown as plain text instead of the raw link.
- overview-card: space between the icon and the name in the active-scenario chips.

## [0.56.0] - 2026-10-03

One way to read the last notification.

### Changed
- overview-card 0.28.0: the last notification now looks like the control card's - title and message,
  coloured priority and "4 min ago" instead of a raw timestamp, channel counts ("2 delivered",
  "1 missed", "2 skipped") with the names in the tooltip, and **Why ›** when a why card is present.

### Added
- `last_notification: false` on the overview hides the block (and skips the
  `enquire_last_notification` call) when the control card already shows it. Also in the visual editor.

## [0.55.0] - 2026-10-03

Visual editor and a simulator that explains.

### Added
- Visual editor for every card: **Add card** / **Edit card** show a form drawn by Home Assistant
  (entity pickers, switches, numbers, dropdowns) for the common options, with a folded "Look and
  text" section (colours, icons, version, intro). Options a form cannot express (control tiles
  and groups, time bands, scenario groups) stay in the code editor, and the form keeps them.
  Labels in English and Italian.

### Changed
- simulator-card: one row per channel with the reason. *Would go out*: starts on its own,
  turned on by a scenario. *Would not go out*: turned off by a scenario, only when named in the
  call, only with a scenario, backup, switched off.

## [0.54.0] - 2026-10-03

Polish after the redesign.

### Fixed
- Singular and plural: "1 channel off", "1 failure", "1 device", "1 skipped by a rule" instead
  of "1 channels off" and the like. In Italian the channel counts are masculine plural
  ("2 consegnati", "1 mancato"); the archive and the control card said "consegnata", "consegnate".

### Changed
- Readable names where the technical ones were left: simulator (scenarios and channels),
  scenarios card (channel tags), stats card (top channel and insights). The technical name is
  in the tooltip.
- Time bands: translated names ("Late night", "Notte fonda") and listed from the morning, with
  the band that starts after midnight last (bands card and control status bar).
- Archive card: priorities capitalised in English too; the notification id left the details
  (it is in the row's tooltip).

## [0.53.1] - 2026-10-03

### Fixed
- composer-card (0.17.1) and automations-card (0.18.1) still showed their version (composer
  footer, automations header), missed by 0.49.0's `show_version`.

### Docs
- New screenshots of every card in the README and in `docs/cards`, showing the redesign
  (0.49.0 to 0.53.0), from a demo installation with invented data.
- `tools/showcase.mjs` makes them again: headless Chromium, Home Assistant icons drawn from
  `@mdi/js`, light and dark theme.

## [0.53.0] - 2026-10-03

Fifth and last step of the redesign: the why-card answers first, the details come on demand.

### Changed
- why-card (0.9.0): under the title, the path in four steps: the call (channels named, or
  normal routing), the scenarios in force, who was home, the channels (sent / to look at /
  skipped).
- Problems first: a failed channel (red) or one asked for but not sent (orange) gets its own
  box with the reason and what to do about it. "Asked for but not sent" is a skip whose reason
  is not a routine one (snooze, presence, priority, condition, scenario, switched off).
- Then the channels that went out. Routine skips, channels not involved and the full selection
  trace are folded; `expand: true` opens them.

## [0.52.1] - 2026-10-03

### CI
- HACS validation action (`hacs/action`, category plugin) on every push and weekly; repository
  description and topics set. Released after the validation passed, as the HACS default store
  requires. No card changed.

## [0.52.0] - 2026-10-03

Fourth step of the redesign: the control and overview cards.

### Changed
- control-card (0.27.0): the status bar is one line of text; tiles have the icon on the left
  and one colour logic (on = blue tint, needs attention = orange tint), two per row on a phone
  (`tile_layout: stacked` keeps the old tall tiles); the last notification shows counts
  (delivered, failed, missed, skipped, with the channel names in the tooltip;
  `last_channels: true` keeps one chip per channel) and a "Why ›" button when a why-card is on
  the dashboard.
- overview-card (0.25.0): health is one sentence on top ("2 things to look at", or "All good"
  with how many channels are on) and a list of what to look at, each with its detail (which
  channels are off, by readable name; the transport's last error) and an "Open" link where
  there is one (`health: chips` keeps the old chips). Three numbers instead of five
  (`stats: full` keeps all five).

### Fixed
- control-card: the text under an active snooze tile was white on the light orange tint (0.49.0).

## [0.51.0] - 2026-10-03

Third step of the redesign: the deliveries card says how each channel starts and what it is doing now.

### Changed
- deliveries-card (0.24.0): channels grouped by how they start (on their own, only when named
  in the call, only with a scenario, backup), each group with its count, instead of the same
  "always on" tag on every row. Header "Channels · 7 of 8 on".
- One status line per channel: switched off, transport off, "paused now by <scenario>" when an
  active scenario turns it off, "on now through <scenario>" for a scenario-only channel.
  Switched-off rows are dimmed; the other tags are quieter.
- "Reset overrides" is a real button at the bottom. New options `title:` and `group: false`.

## [0.50.0] - 2026-10-03

Second step of the redesign: Home Assistant icons instead of emoji.

### Changed
- The emoji the cards used (channels, scenarios, tiles, chips, section headings, outcome signs,
  about 80 of them) are now Home Assistant icons (`ha-icon`, Material Design Icons): the same
  drawing on iOS, Android and Windows, in the theme's text colour, at the size the emoji had.
  `icons: emoji` on a card keeps the old look. Emoji you wrote yourself in a card's config
  stay as they are; `mdi:...` icons in the config already worked and still do.
- Priority colours follow the palette: "High" in the control and overview cards was `#f0a020`
  (2.2:1 on white), now the same readable warning colour as the rest.
- "Critica ⚠️" and "Inviata 🚀" lost their emoji.

## [0.49.0] - 2026-10-03

First step of the redesign: the same colours and the same signs in every card.

### Changed
- One palette for all 13 cards instead of 13 diverging copies. The light theme now passes WCAG
  AA for text on the card: blue `#0277bd` instead of `#03a9f4` (2.6:1, also under white text),
  warning `#a04f00`, success `#1b7f45`, error `#c62828`, secondary text `#5b6b7c`. In the dark
  theme text on a blue fill is dark. `style: theme` still takes every colour from Home
  Assistant.
- The readable name of a channel (its `alias`) comes first in the deliveries, why, archive and
  composer cards; the technical name is small and monospaced next to it, or in a tooltip.
- why-card: a channel skipped by a rule (snooze, scenario, no target) is grey: it is normal.
  Orange is for missed, red for failed, as in the control card's last notification, whose
  "missed" chip is now orange too.
- control-card: an active snooze tile is a tinted surface, not white text on orange.
- The card version at the bottom of every card is hidden; `show_version: true` shows it.

## [0.48.5] - 2026-10-03

### Docs
- Short README for HACS: what the cards do, who they are for, install, quick start, one line per
  card. Each card's options and examples moved to its own page in `docs/cards/`, common options
  and required SuperNotify versions to `docs/configuration.md`.
- Released so that HACS shows the new README: HACS reads the README of the latest release, not
  of the main branch. No card changed.

## [0.48.4] - 2026-10-03

### Added
- README: screenshots of every card from a demo installation, a "cards at a glance" table, a
  dark-theme picture and a section for the transports card (images in `docs/images`, linked
  with absolute URLs so HACS shows them).

### Fixed
- archive-card (0.31.1): skip reasons on the rows follow the UI language (an English dashboard
  showed the Italian "pausa", "nessun target"), and priorities are translated in Italian.

## [0.48.3] - 2026-10-03

### Changed
- composer-card (0.15.3): camera names instead of entity ids in the picker and the preview; the
  preview shows the "📷 <camera>" text that goes out when the message is empty; the dry-run box
  shows scenario names as the why-card does.

## [0.48.2] - 2026-10-03

### Fixed
- composer-card (0.15.2): a notification with a camera and no text gets "📷 <camera name>" as its
  text. SuperNotify sends a photo-only push with `message: ""`, and the Android companion app
  showed nothing on the phone.

## [0.48.1] - 2026-10-03

### Fixed
- composer-card (0.15.1): the "Try without sending" button showed as soon as HACS had downloaded
  SuperNotify 2.12, before Home Assistant was restarted, and failed with "An action which does not
  return responses can't be called with return_response=True". It now follows what Home Assistant
  is running (the `supernotify.notify` description says whether it can answer), and that error is
  explained as "restart needed".

## [0.48.0] - 2026-10-03

### Changed
- **composer-card (0.15.0): "Try without sending" uses SuperNotify 2.12's dry run.** 2.12 has
  no separate action: it is `supernotify.notify` with `dry_run: simulate`, answering with the
  notification itself (the archive JSON). The button shows on SuperNotify 2.12 or later
  (`update.supernotify_update`, or `dry_run: true`), and the answer shows the channels that
  would send and to whom, skipped ones with the reason, missed channels, priority, scenarios
  and who is home.
- The dry run carries `force_resend` by default: on 2.12.0-beta1 a simulated notification is
  written into the duplicate cache, so the real Send right after would be dropped as a
  duplicate. `dry_run_dupe_check: true` simulates the duplicate check and makes the next Send of
  the same content carry `force_resend`.

### Removed
- `dry_run_action:` (the action name guessed in 0.44.0, never released upstream).

## [0.47.0] - 2026-10-03

Lighter, and checked on a phone-sized screen in both themes.

### Changed
- **Cards redraw only when something they show changed.** control, overview, bands,
  deliveries, transports, recipients, scenarios and automations used to rescan every state and
  rebuild their lists on every state change in the house (a temperature sensor included). Now
  each card notes which entities it looked at and redraws when one of them changes, when the
  entity list changes (cards that scan it), on language / theme / entity registry / services
  changes, and once a minute for relative times. In a test, 20 updates of an unrelated sensor
  caused 0 redraws (before: 20).
- **composer-card (0.14.0)**: a notification can go out without text (SuperNotify 2.11.1) when
  a camera or a channel is picked; on older SuperNotify it says 2.11.1 is needed. Errors from
  the action are shown instead of always "Sent".
- **`getGridOptions()`** on every card, so sections dashboards give them a sensible size
  (lists half width, composer / simulator / stats / archive / why full width). A card's own
  `grid_options:` still wins.

### Fixed
- **Dark theme**: native controls (the time pickers of the bands card, selects, scrollbars)
  follow the Home Assistant theme (`color-scheme`): their icons were dark on dark.
- **Phone**: stats-card (0.23.0) charts are drawn at the card's width, so the labels are about
  9 px instead of ~5 px on a 390 px screen, with fewer day labels when narrow; redrawn on resize.
- control-card (0.24.0): snooze tile shortened to "subject · end time".
- overview (0.22.0), scenarios (0.19.0) and simulator (0.10.0) load their data as soon as they get
  `hass`; before, the overview showed "0 snoozed" and no last notification until the first 60 s
  poll. The overview's last notification shows missed channels and the translated priority.
- recipients-card (0.22.0): "2 h fa" was capitalised as "2 H Fa".

## [0.46.0] - 2026-10-03

Aligned with SuperNotify 2.11 / 2.11.1.

### Added
- **`missed` deliveries** (SuperNotify 2.11): a channel that was asked for but could not go out.
  archive-card (0.30.0) lists it next to delivered / failed / skipped, why-card (0.5.0) shows it
  in the header, and the control-card (0.23.0) last-notification block shows a "missed" chip.
  Archive rows carry it as `mi` (also written by `tools/sn_archive_index.py`).
- **What a snooze is about**: SuperNotify 2.11.1 can snooze by name or tag ("porch camera"),
  besides camera, channel, priority and transport. The control-card snooze tile and the
  overview-card (0.21.0) chip now say it (e.g. "Snoozed: 🏷️ porch"), with every snooze in the
  chip tooltip.

### Fixed
- Skip reason **`SNOOZED`** (the name SuperNotify uses) was shown raw: the cards looked for
  `SNOOZE`. `TRANSPORT_DISABLED`, `NO_SCENARIO`, `NO_ACTION`, `INVALID_ACTION_DATA` and
  `UNKNOWN` now have a text too, in the archive rows and in the why-card.
- Outcomes **`error`** and **`fallback_delivery`** are translated in the why-card (only
  `failed`, which SuperNotify does not write, was known).

### Changed
- archive-card "Problems only" and the why-card dot colour no longer flag routine skips
  (snooze, presence, priority, delivery condition, scenario, switched-off channel or transport,
  implicit channel with no target): on 2.11 `partial_delivery` means a channel was missed.
  Failures, missed channels, other skip reasons, duplicates and fallbacks still count.
  Shared helper `snArchiveProblem()`.

## [0.45.1] - 2026-09-26

### Fixed
- control-card (0.22.2) and overview-card (0.20.3): an **expired snooze was shown as one ending
  tomorrow** ("1078 min left, until 09:41" for a snooze that had ended at 09:41 the same
  morning). `supernotify.enquire_snoozes` returns only `HH:MM:SS` and keeps expired snoozes
  until the nightly housekeeping, and the card moved any end time already past to the next day.
  The new helper `snLiveSnoozes()` anchors the end on `snoozed_at` (next day only for a snooze
  that crosses midnight), drops the snoozes that are over, and uses full ISO timestamps when
  SuperNotify provides them.
- control-card: when clearing snoozes fails, the tile shows the error instead of
  "Snoozes cleared".

## [0.45.0] - 2026-09-25

### Changed
- archive-card (0.29.0), why-card (0.4.0) and recipients-card (0.21.0) read the archive through
  SuperNotify's own **`supernotify.enquire_archive`** action (SuperNotify 2.10.0) when Home
  Assistant has it. The command_line sensor, the automation, `shell_command.sn_archive_detail`
  and `tools/sn_archive_index.py` are no longer needed, and can be removed.
- One store is shared by every card on the page: the latest 40 notifications at first
  (`limit:`), then only the newest few each time `sensor.supernotify_notifications` changes
  (`trigger_entity:`).
- The rows and the detail are built in the card by a port of `sn_archive_index.py`, checked
  field by field against the script on 48 real archived notifications plus synthetic ones with
  errors, a full trace and suppressed channels, so both cards look exactly as before.
- On older SuperNotify, or with `source: sensor`, the cards keep using the bridge as before.

### Fixed
- The why-card shows "no longer in the archive" instead of a raw error when a notification was
  purged after the list was read.

## [0.44.0] - 2026-09-24

### Added
- composer-card (0.13.0): **Try without sending** button. Shows which channels would fire right
  now and to whom, which would be skipped and why, the active scenarios, and whether the
  notification would be suppressed or fall back, without sending anything. It uses SuperNotify's
  dry-run action (issue #218, not released yet): the button stays hidden until Home Assistant has
  `supernotify.enquire_dry_run` (or the action named with `dry_run_action:`).

## [0.43.4] - 2026-09-23

### Fixed
- why-card (0.3.2): `delivery_provenance` read from where SuperNotify 2.8 archives it (top level,
  every notification) as well as from the debug trace; the "selection trace" section is only drawn
  when a trace was archived, instead of an empty box; `call` and `recipient:<name>` are no longer
  shown as scenarios that would switch a channel off.

## [0.43.3] - 2026-09-22

### Fixed
- stats-card (0.22.1): the channel icon and the delivery alias are read from the delivery switch,
  falling back to the deprecated `binary_sensor`. They only read the `binary_sensor`, so on
  SuperNotify 2.8 with the deprecated mirrors removed the Statistics card showed the technical
  channel names and a default icon.

## [0.43.2] - 2026-09-22

### Fixed
- deliveries and transports cards: the **Reset overrides** button is found through the entity
  registry (platform `supernotify`, translation_key `reset_overrides`). With SuperNotify 2.8.0
  its entity_id follows the language Home Assistant was set up in, e.g.
  `button.supernotify_ripristina_override` in Italian, so the cards did not show it.

## [0.43.1] - 2026-09-22

### Changed
- why-card (0.3.1): opens the latest notification by itself (`auto_select: false` to wait for a
  pick), so it is never an empty box next to the archive.

## [0.43.0] - 2026-09-22

### Added
- archive-card (0.28.0) and why-card (0.3.0): optional `max_height` (any CSS length, e.g.
  `calc(100vh - 330px)`) keeps the list / the detail within the screen and scrolls inside, so two
  cards side by side end at about the same height.

### Changed
- bands-card (0.13.0): the bands flow into two columns when the card is wide.

## [0.42.0] - 2026-09-22

### Changed
- Layout uses the width the card gets, on a PC as on a phone: the lists of the recipients,
  transports, deliveries, scenarios, automations and archive cards flow into as many columns as
  fit the card (one on a phone or in a narrow section, two or three in a wide one).
- composer and stats cards fold their two-column parts on the card's own width (container
  queries), so they also fold in a narrow dashboard column on a desktop.
- stats-card: per-day labels thinned out on long windows; more room for channel names on
  narrow cards. deliveries-card: Reset overrides sits on the summary line.

## [0.41.1] - 2026-09-22

### Fixed
- overview-card (0.20.2): the active-scenario chips showed the raw `binary_sensor` entity_id;
  they show the scenario name again.

## [0.41.0] - 2026-09-22

### Added
- stats-card (0.21.0): 7 / 14 / 30 day switch in the header (`periods:` for other choices,
  `days:` for the default); the choice is remembered per browser. When recorder history is
  shorter than the window, the card says over how many days hours, channels and priorities were
  computed (the daily series comes from long-term statistics and covers the whole window).

## [0.40.1] - 2026-09-22

### Fixed
- why-card (0.2.0): the selection trace is only recorded when the notify call has `debug: true`;
  the note said diagnostics alone were enough.

### Added
- why-card: when the trace carries `delivery_provenance` (which source switched each delivery
  on or off, proposed upstream), "selected by" and the reasons of the channels that did not start
  come from it. `tools/sn_archive_index.py --detail` passes it through.

## [0.40.0] - 2026-09-22

### Added
- **New supernotify-why-card** (0.1.0): for one notification, the scenarios in force, who was
  home, what the call asked for, and for every channel whether it went out, why not, to which
  targets and what selected it; also the channels that did not start, with the reason
  reconstructed from the current configuration, and the full selection trace when the archive
  has it. Detail fetched on demand through `shell_command.sn_archive_detail`
  (`tools/sn_archive_index.py --detail`).
- recipients-card (0.19.0): last notification received by each recipient, from
  `notify.recipient_<name>` (SuperNotify 2.7.0), with the archive title; tap to open it in the
  Why? card.
- archive-card (0.26.0): a Why? link on an expanded row.

### Changed
- deliveries-card (0.19.0) and transports-card (0.17.0) ready for the delivery/transport switches
  of SuperNotify PR #207: one row per channel (switch preferred over the binary_sensor mirror),
  toggle through `switch.turn_on/off`, a "transport off" tag, and a Reset overrides button when
  `button.supernotify_reset_overrides` exists. Older SuperNotify keeps working as before.
- `tools/sn_archive_index.py`: a suppressed channel (e.g. a duplicate) now carries its reason.

## [0.30.1] - 2026-09-22

### Added
- **Manual scenarios (SuperNotify 2.7.0).** A scenario without conditions now has a read/write
  "Scenario manuale / Scenario Manual" `binary_sensor`: while it is on (and the scenario is
  enabled) the scenario applies, and its state is restored across restarts.
  - scenarios-card (0.17.0): such a scenario shows a "✋ manual" tag and a second switch,
    "apply now", which writes the binary_sensor state (how SuperNotify expects it to be driven
    from outside); the "enabled" switch is unchanged. Detection uses the entity registry
    `translation_key` (`scenario_manual`), with the translated name as fallback.
- Names also drop the "Scenario manuale / Scenario Manual" prefix.

## [0.30.0] - 2026-09-21

### Fixed
- **SuperNotify 2.7.0 switches.** From 2.7.0 (beta5+) every scenario and recipient has a real
  `switch.supernotify_{scenario,recipient}_<name>`; the recipient `binary_sensor` is only a
  deprecated mirror and the scenario `binary_sensor` exists only for scenarios with conditions,
  meaning "conditions hold now". The cards matched both domains, so:
  - recipients-card (0.18.0): each recipient was listed twice and the toggle wrote a fake state
    that no longer enables anything. Now one row per recipient, switch preferred, toggled with
    `switch.turn_on` / `switch.turn_off`;
  - scenarios-card (0.16.0): each scenario was listed twice and every enabled switch counted as
    "active now". Now one row per scenario (switch + condition sensor merged); "active now"
    needs conditions true **and** the scenario enabled;
  - control-card (0.22.1) and overview-card (0.20.1): active-scenario count skips disabled ones.
- Names drop the translated "SuperNotify Scenario / Recipient … abilitato" wrapping.

### Added
- scenarios-card: live on/off switch on each row (SuperNotify ≥ 2.7.0).

Older SuperNotify versions (binary_sensor only) keep working through fallbacks.

## [0.23.1] - 2026-09-15

### Fixed
- **deliveries** (0.17.0): SuperNotify 2.5.0 renamed the delivery attribute `selection` to `inclusion` and made it a
  list, so the channel tag showed "implicit" for every delivery. The card reads `inclusion`, with `selection` as a
  fallback, and labels each entry of the list.

## [0.23.0] - 2026-09-11

### Added
- **New `supernotify-archive-card`** — the notification history. SuperNotify writes one JSON
  file per notification under `/config/supernotify/archive`, but a card cannot read the
  filesystem: `media_source` only serves audio/image/video (a signed URL for a `.json` returns
  404). So a small script (`tools/sn_archive_index.py`, shipped here) is run by a `command_line`
  sensor and publishes a compact index of the last 40 notifications (~8 KB) in the attributes of
  `sensor.supernotify_archivio`; the card reads those, so the data travels over the
  authenticated WebSocket and nothing is exposed under `/local`. Rows are grouped by day and
  show time, title, message, per-channel outcome (delivered / failed / skipped with reason),
  priority and duration; a row expands to the scenarios in force and the notification id.
  Free-text search and filters (all / problems only / today). i18n en/it.
  The index halves its size by sharing two lookup tables (`chan`, `scen`) that rows cite by
  position, and by omitting defaults (priority `medium`, outcome `success`, counters at zero).
  This is a **bridge**: when SuperNotify gains a native `enquire_archive` service the card will
  read that instead and the script can go. README documents the sensor and the recorder exclude.

## [0.22.0] - 2026-09-11

### Changed
- **Per-card versions.** Each card now has its own version (`SN_CARD_VERSIONS` in the
  bundle), bumped only when that card changes, and prints only that in its footer — so
  "v0.16.0" on the deliveries card means the card has not changed since 0.16.0 even if the
  bundle is newer. The bundle version (this changelog, the HACS release tag, the stats-card
  version strip, the console banner) keeps moving at every release. Initial values are the
  release in which each card last changed: control 0.21.0, overview 0.20.0, stats 0.20.0,
  recipients 0.17.0, deliveries 0.16.0, transports 0.16.0, scenarios 0.15.0,
  automations 0.14.0, composer 0.11.0, bands 0.9.0, simulator 0.9.0.

### Added
- `tools/check_card_versions.py`: splits the bundle into per-card regions, compares each
  with the previous commit and fails when a card's code changed without a bump. Run by the
  CI workflow on every push/PR.

## [0.21.0] - 2026-09-11

### Added
- Control card: **native "last notification" block** (`last_notification: true`), meant to
  replace a markdown card: title from `last_notification_entity`, message (optional
  `last_notification_strip` regex, e.g. to drop a trailing timestamp line), priority chip,
  relative time, channels with ✔/✖ (+ skipped count) labelled with the delivery `alias:`,
  optional repeat button (`repeat_entity`, an `input_button`). Refreshed on every change of
  `sensor.supernotify_notifications` and once a minute.
- Control card: **collapsible groups** — each group header shows `active/total` and folds on
  tap; a folded group still shows its ON pills. State is kept per browser (localStorage);
  `collapsible: false` disables it, per-group `collapsed: true` folds it by default.
- Control card: **snooze countdown** — while a snooze is active the tile shows "⏳ N min left"
  (refreshed every 30 s) next to the end time.

### Changed
- Control card: tiles sit on a uniform grid (auto-fit, min 84 px — five tiles fit one row in a
  two-column section); `tile_columns: N` forces a fixed number of columns. Slightly smaller
  tile labels.

## [0.20.0] - 2026-09-10

### Added
- Overview card: **health strip** on top (`health: true` by default) — one chip per thing
  worth a glance: SuperNotify version (up to date / update available / restart required, from
  the HACS update entity `update_entity`, default `update.supernotify_update`), engine
  failures, transports with `error_count > 0`, channels switched off, DND active (new optional
  `quiet_entity`), active snoozes. A single green "All good" chip when nothing is wrong.
- Stats card: channel rows show the delivery `alias:` (surfaced as `friendly_name` on the
  delivery entity) when configured, with the technical name underneath.

## [0.19.0] - 2026-09-10

### Added
- **New `supernotify-stats-card`** — usage analytics built only from entities that
  already exist (no extra sensor, no archive parsing): KPIs (notifications in the
  window, per day, today vs. average, peak hour, top channel, channel errors), inline-SVG
  bar charts per day / hour / weekday, channels most used with error share, priority and
  day-period mix, auto-generated insights (share, peak, night share, weekend delta, 7-day
  trend, errors) and a version strip with installed vs. latest version of SuperNotify and
  of these cards from the HACS `update.*` entities (brand icon + release link).
  Per-day series come from the long-term statistics of a daily `utility_meter`; the
  per-notification detail from the recorder history of the "last notification" helpers;
  channels from an `input_text` written after delivery via
  `supernotify.enquire_last_notification` (`a, b, ✖c`, ✖ = errored). README documents the
  helpers and the two small automations the card expects. i18n en/it.

## [0.18.0] - 2026-09-09

### Removed
- Overview card: the "Transports" section (one row per transport with an ok/off badge).
  It duplicated what `supernotify-transports-card` already shows in the dedicated
  "Transport" dashboard view — same on/off state, rendered there as a live switch — so
  transport status now lives in one place only. The i18n keys `transports` /
  `no_transports` are kept (still used by the transports card).

### Changed
- Overview card description no longer mentions transport status.

## [0.17.0] - 2026-09-08

### Added
- Recipients card: explicit ⚙️ gear icon at the end of each row, next to the on/off switch,
  so tap-for-details is visible instead of implicit on the whole row. Tapping it fires the
  same `hass-more-info` event as before (native HA dialog, read-only — SuperNotify has no
  recipient Config Flow yet, contacts still live in `recipients.yaml`).
- New i18n key `details` (en/it).

## [0.16.0] - 2026-09-08

### Added
- **Live on/off switches on deliveries-card and recipients-card rows**, replacing the
  previous read-only badge. Toggling calls the HA REST states endpoint directly
  (`POST /api/states/<entity_id>` via `hass.callApi`) since SuperNotify's new
  `binary_sensor.supernotify_delivery_*` / `_recipient_*` entities (2.4.0-beta1) are
  raw states with no dedicated HA service — SuperNotify's own
  `DeliveryRegistry`/`PeopleRegistry.handle_entity_state_change()` listener reacts to
  any state change on the entity, which is exactly what this writes.
- **New `supernotify-transports-card`**: auto-discovers `binary_sensor.supernotify_transport_*`,
  shows an error tag when `error_count > 0`, and the same live on/off switch. Transports
  previously had no dedicated card (only read-only display in the overview card or
  native HA tiles).

### Changed
- Shared `snSetBinaryState()` helper and `SN_SWITCH_CSS` block reused by all three
  toggle-capable cards.

## [0.15.0] - 2026-09-07

### Changed
- **Overview card and scenarios card now use Live Scenarios (SuperNotify
  ≥ 2.4.0) for their "active now" count/badge**: they read the reactive
  `binary_sensor.supernotify_scenario_*` state directly — instant, no
  polling delay — instead of waiting for the next `enquire_active_scenarios`
  poll (up to `poll_seconds`, default 60s stale). Only the control card had
  this; the other two still called the polled service every time. On
  SuperNotify < 2.4.0, where that state stays `unknown`, both cards fall
  back to the polled count exactly as before — no behavior change there.

## [0.14.0] - 2026-09-07

### Added
- **Automations card: tap a row to open its more-info dialog** (same
  `hass-more-info` pattern already used by the deliveries/recipients/
  scenarios cards) — the toggle switch keeps its own click target so
  enabling/disabling still works with a single tap.
- **Automations card: "🔕 disabled only" filter chip**, alongside the
  category chips, to spot silenced automations quickly in a long list.
- **CI**: a GitHub Action now runs on every push/PR — `node -c` on the
  card bundle, `python3 -m py_compile` on the tools scripts, and a JSON
  validity check on `hacs.json`.

## [0.13.0] - 2026-09-07

### Added
- **Automations card: version shown in the header**, next to the automation
  count (`v0.13.0`), not only in the footer below the list — with hundreds
  of automations the footer is a long scroll away, so this makes it obvious
  at a glance which version is actually loaded.

## [0.12.0] - 2026-09-07

### Added
- **New card: `supernotify-automations-card`**, restored — it existed only
  as a manually-deployed copy on one installation (never committed to this
  repository), so a HACS update overwriting that installation's files with
  the tracked repository content removed it. Now tracked here for good.
  Live list of the automations that call `notify.supernotify`: search,
  category filters, state and "last triggered", enable/disable toggle.
  Discovery is hybrid — a scanner script (`tools/genera_vista_automazioni.py`)
  writes a JSON manifest, the card layers live state on top of it.

## [0.11.0] - 2026-09-07

### Added
- **Composer: NO_TARGET warning** — an inline warning now appears when the
  target holds only areas/floors/labels with no person/device added
  directly and no explicitly picked channel known to resolve them natively.
  SuperNotify only resolves indirect target categories for transports that
  call an HA entity service (`notify_entity`, `alexa_devices`, `html5`,
  `ntfy`, `kodi`, `media_player`, `tts`, `chime` — see upstream
  [issue #9](https://github.com/rhizomatics/supernotify/issues/9)); with any
  other channel, or the default/implicit routing when nothing is picked, the
  notification can silently end up with no recipient at all.
- **Deliveries card: "🎯 native area/floor/label" tag** on deliveries whose
  transport is in that same native-target list, so it's clear at a glance
  where the composer's target selector fully applies.

## [0.10.0] - 2026-09-07

### Added
- **Composer: native HA target selector** — the target field (people,
  devices, areas, floors, labels) is now a real `ha-selector` with
  `selector: target:`, the same widget SuperNotify's own `supernotify.notify`
  action shows in Developer Tools/the automation editor. Replaces the
  person-only recipient chips.
- **Composer: custom targets field** — comma-separated free text for
  recipients with no HA selector (email addresses, Telegram chat IDs, …),
  sent as `custom_target`.
- **Composer now sends via the dedicated `supernotify.notify` action**
  (SuperNotify ≥ 2.3.0) instead of `notify.supernotify`'s generic `data:`
  field — typed top-level fields (`priority`, `target`, `custom_target`,
  `camera_entity_id`, `delivery_selection`, `delivery`), full HA `Context`
  propagation end to end.
- **Composer: translated priority options** — minimum/low/medium/high/
  critical now follow the card's Italian/English localization instead of
  being hardcoded in English.

### Changed
- README: documented the existing localization (Italian/English, follows
  `hass.language`, `language:` override), the SuperNotify version needed per
  feature, and that scenario sensors report a live state from SuperNotify
  2.4.0 (`scenario_control`) rather than staying `unknown` pending upstream.

## [0.9.1] - 2026-07-04

### Changed
- Control card can now be used as a **modes-only board**: with
  `tiles: []` the intercom row is hidden (it renders only when the
  `announce` tile is configured) and the status bar hides itself when it
  has nothing to show. Useful for a dedicated "house modes" view with
  just grouped toggles.

## [0.9.0] - 2026-07-04

### Added
- **Italian translations**: card strings now follow `hass.language`
  automatically (override with `language:` in the card config). English
  fallback.
- **Overview: `sent_today_entity` option** — point it to a daily
  `utility_meter` on `sensor.supernotify_notifications` to show "sent
  today" with yesterday's total (from the meter `last_period` attribute)
  instead of the since-startup counter.
- **Control: `quiet_entity` option** — show a computed quiet state (e.g.
  a template binary_sensor combining DND switch, schedules and voice
  toggle) in the status bar, while the DND tile keeps toggling the manual
  switch.
- **Composer: recipients and camera** — recipient chips (auto-discovered,
  sent as `target:`) and a camera selector that attaches a snapshot via
  `data.media.camera_entity_id`, both reflected in the phone preview.

## [0.8.0] - 2026-07-04

### Added
- **`intro` option on every card**: renders a prototype-style info banner
  at the top of the card with the text (HTML allowed) from the config.
  Lets dashboards carry the explanatory copy of the SuperNotify prototype
  in any language without hard-coding strings in the cards.

## [0.7.0] - 2026-07-04

### Added
- **New card: `supernotify-simulator-card`** — "who receives?": pick
  scenarios (pre-selected with the ones active right now) and see which
  deliveries would fire. Built on real engine data
  (`enquire_implicit_deliveries` + `enquire_deliveries_by_scenario`),
  suppressed deliveries shown struck-through; disabled wins over enabled,
  matching the runtime merge semantics.
- **New card: `supernotify-composer-card`** — try & send: title, message,
  priority selector, optional explicit channel chips (auto-discovered),
  live phone preview, confirmation guard on critical, sends via
  `notify.supernotify` (`delivery_selection: fixed` when channels picked).

## [0.6.0] - 2026-07-04

### Added
- **New card: `supernotify-scenarios-card`** (same bundle). Scenarios
  dashboard auto-discovered from exposed entities: prototype emoji per
  scenario, "active now" badge (from `enquire_active_scenarios`, polled),
  per-delivery override tags (green enabled / red disabled), action
  groups and media tags, optional `groups` config to reproduce the
  prototype categories, more-info on tap.

### Changed
- **Overview card closer to the prototype dashboard**: new "Snoozed"
  counter (from `enquire_snoozes`, with expiry time), priority badge on
  the last notification, channel count hidden when zero.

## [0.5.0] - 2026-07-03

### Added
- **New card: `supernotify-recipients-card`** (same bundle). Recipients
  dashboard auto-discovered from exposed entities: alias/name, home or
  away state read from the linked `person.*` entity, contact tags (email,
  phone, mobile devices count, delivery overrides count, warning when a
  recipient has no contact points), enabled badge, more-info on tap.

## [0.4.0] - 2026-07-03

### Added
- **New card: `supernotify-deliveries-card`** (same bundle). Delivery
  dashboard that auto-discovers the delivery entities SuperNotify exposes:
  transport icon, name and alias, selection/action/fixed-target/target_usage
  tags, enabled badge, enabled-first sorting. Tap a row for the full
  attributes (more-info dialog). `hide_defaults` option (default true)
  filters out the auto-generated `DEFAULT_*` deliveries.

## [0.3.0] - 2026-07-03

### Added
- **New card: `supernotify-bands-card`** (same bundle). Time bands editor
  mirroring the prototype's Fasce page: one row per band with icon and
  name, active range, "now" badge on the currently active band (handles
  the cross-midnight band), inline start-time input writing to
  `input_datetime` and volume slider writing to `input_number`.

## [0.2.0] - 2026-07-03

### Added
- **New card: `supernotify-overview-card`** (same bundle file). Dashboard
  overview with sent/failure counters (from `sensor.supernotify_notifications`
  and `sensor.supernotify_failures`), active scenarios and last notification
  (via `supernotify.enquire_*` WebSocket response services), delivery
  enabled/total count and transport status (from exposed entities).
  Configurable `poll_seconds` (default 60) and the same `style` option as
  the control card.

## [0.1.5] - 2026-07-03

### Added
- **Stateful snooze tile**: the card polls `supernotify.enquire_snoozes`
  (via WebSocket service call with response) every minute and after each
  action. While a snooze is active the tile turns amber, shows the expiry
  time ("Snoozed · until HH:MM") and tapping it clears all snoozes via
  `supernotify.clear_snoozes`.

## [0.1.4] - 2026-07-03

### Added
- Version badge on the card footer, to make it obvious which version is
  actually loaded (HACS redownload + browser cache can otherwise hide it).

## [0.1.3] - 2026-07-03

### Fixed
- **Snooze tile now works.** There is no `supernotify.snooze` service —
  snoozing in SuperNotify is event-driven, the same mechanism used by the
  push notification action buttons. The tile now fires a
  `mobile_app_notification_action` event with
  `SUPERNOTIFY_SNOOZE_EVERYONE_NONCRITICAL_<minutes>`, so critical
  notifications keep flowing during the snooze.

### Added
- `snooze_action` config option to override the snooze command
  (e.g. `SUPERNOTIFY_SNOOZE_EVERYONE_EVERYTHING_30` to pause critical too).

## [0.1.2] - 2026-07-03

### Changed
- **Default look now matches the SuperNotify prototype identity**: own
  palette (SuperNotify blue `#03a9f4`, amber DND, green status dots) with
  automatic dark variant, boxed status bar, emoji tile icons.
- New `style: theme` config option to follow the active HA theme instead.
- Tile `icon` accepts either an emoji or an `mdi:*` icon name.

## [0.1.1] - 2026-07-03

### Changed
- First palette pass: prototype colors embedded instead of raw HA theme
  variables (superseded by 0.1.2).

## [0.1.0] - 2026-07-02

### Added
- Initial release: status bar (presence, active time band with volume from
  `input_number`, quiet state, active scenarios when exposed), quick-action
  tiles (DND toggle, snooze, `input_boolean` toggles, announce), intercom
  input calling `notify.supernotify` with `delivery_selection: fixed`,
  grouped `input_boolean` mode toggles. Vanilla custom element, no build
  step, no dependencies.
