# supernotify-control-card

[← SuperNotify Cards](../../README.md) · [Common options](../configuration.md)

Touch-first control center: a head that says whether notifications get through, big
quick-action tiles, an announce box and grouped mode toggles. Implements the "control center" concept from the SuperNotify
UI roadmap (feature #27, statistics and dashboard).

<img src="../images/control.png" alt="supernotify-control-card" width="420">

### Configuration

```yaml
type: custom:supernotify-control-card
presence_entity: person.alex
dnd_entity: input_boolean.notifier_dnd
announce_delivery: alexa_announce
snooze_minutes: 30
last_notification: true
last_notification_entity: input_text.supernotify_last_title
repeat_entity: input_button.supernotify_show_last
tiles:
  - dnd
  - snooze
  - toggle: input_boolean.notifier_speech_notifications
    name: Voice
    icon: mdi:account-voice
  - toggle: input_boolean.notifier_phone_notifications
    name: Push
    icon: mdi:cellphone
  - announce
groups:
  - name: Notification channels
    entities:
      - input_boolean.notifier_speech_notifications
      - input_boolean.notifier_phone_notifications
      - input_boolean.notifier_screen_notifications
  - name: Quiet and schedules
    entities:
      - input_boolean.notifier_dnd
      - input_boolean.notifier_holidays
      - input_boolean.notifier_dnd_workdays
  - name: People and home
    collapsed: true
    entities:
      - input_boolean.modo_ospite
      - input_boolean.tata_presente
bands:
  early_morning: {start: input_datetime.notifier_start_early_morning, volume: input_number.notifier_early_morning_volume}
  morning:       {start: input_datetime.notifier_start_morning,       volume: input_number.notifier_morning_volume}
  afternoon:     {start: input_datetime.notifier_start_afternoon,     volume: input_number.notifier_afternoon_volume}
  evening:       {start: input_datetime.notifier_start_evening,       volume: input_number.notifier_evening_volume}
  night:         {start: input_datetime.notifier_start_night,         volume: input_number.notifier_night_volume}
  late_night:    {start: input_datetime.notifier_start_late_night,    volume: input_number.notifier_late_night_volume}
```

| Option | Required | Description |
|---|---|---|
| `presence_entity` | no | `person.*` shown in the status bar |
| `occupancy` | no | without `presence_entity`, the status bar shows who is home for SuperNotify (`enquire_occupancy`, what its conditions see). `false` hides it |
| `snooze_via` | no | how pauses are made: `action` (`supernotify.snooze`, `silence` and `unsnooze`, any user, full panel), `event` (the push buttons event, needs an admin), `voice` (SuperNotify's voice commands, the user's own pauses). Default: `action` |
| `catch_up` | no | `false` hides "while notifications were paused": when no pause is in force, the card with the snooze tile lists what a pause held back since the last OK in this browser (at most 24 h), from SuperNotify's archive. Default `true` |
| `status` | no | `false` hides the head and the status row (who is home, time band, active scenarios): for a second control card in the same view. Default `true` |
| `dnd_entity` | no | `input_boolean` (or `switch`) used by the DND tile and by the head |
| `quiet_entity` | no | a computed quiet state (e.g. a template `binary_sensor` combining DND, schedules and the voice switch): the head says *Notifications are quiet* while it is on; the DND tile keeps toggling `dnd_entity` |
| `announce_delivery` | no | SuperNotify delivery used by the announce box (default `alexa_announce`) |
| `snooze_minutes` | no | minutes for the pause tile with `snooze_panel: false`, and the panel's first choice (default 30) |
| `snooze_panel` | no | `true` (default): the pause tile (*Pause…*) opens a panel to pause non-critical notifications, everything, one channel or one priority, for everyone or only you, for 15 min to 4 h or until resumed, and lists the pauses in force with Resume. `false`: one tap pauses non-critical notifications as before (`snooze_minutes`, `snooze_action`). Pausing goes through `supernotify.snooze` (any user); with `snooze_via: event` or `snooze_action` it fires the same `mobile_app_notification_action` event as the push buttons, which needs an admin user. |
| `snooze_announce` | no | `true` says a pause out loud on the announce channel (`announce_delivery`, e.g. Alexa): before pausing, since the pause would stop its own announcement, and after resuming one or all. With a pause for everyone already in force SuperNotify would hold the announcement back, so the card then calls the channel's own action (e.g. `notify.alexa_media`) with its targets and data. Default `false`; a switch in the visual editor |
| `snooze_action` | no | override the snooze command (default `SUPERNOTIFY_SNOOZE_EVERYONE_NONCRITICAL_<minutes>`; e.g. use `..._EVERYTHING_...` to pause critical too) |
| `tiles` | no | list of `dnd`, `snooze` (the pause tile), `announce`, or `{toggle, name, icon}`. `announce` shows the announce box under the tiles (since control 0.41.0 it no longer adds a tile of its own) |
| `groups` | no | grouped `input_boolean` toggles with a `name` |
| `bands` | no | time bands (`input_datetime` start + `input_number` volume) for the status bar |
| `last_notification` | no | `true` shows the native last-notification block (title, message, priority, relative time, how many channels delivered / failed / missed / skipped, and "Why ›" when a why-card is on the dashboard) |
| `last_channels` | no | `true` = one chip per channel in the last-notification block instead of the counts |
| `last_notification_entity` | no | `input_text` holding the last title (fallback when the engine has no title) |
| `last_notification_strip` | no | regex removed from the message, e.g. `\\s*🕐 Ora:.*$` to drop a timestamp line |
| `repeat_entity` | no | `input_button` (or `script`) pressed by the "Repeat" button of the block |
| `collapsible` | no | groups fold on header tap with an active/total counter (default `true`); per-group `collapsed: true` folds by default |
| `tile_columns` | no | force N tile columns (default: as many 150 px tiles as fit, 2 on a phone) |
| `tile_layout` | no | `stacked` = the tall tiles with the icon on top (before 0.52) |

Active scenarios are read from `binary_sensor.supernotify_scenario_*`. With
`scenario_control: {refresh: true}` in the SuperNotify config these report a live `on`/`off`
state (recomputed reactively plus a periodic sweep); with refresh off, or for a scenario
configured with `expose_state: false`, they stay `unknown` and the cards ask
`enquire_active_scenarios` instead (at most every 30 s). A scenario also has a
`switch.supernotify_scenario_*` (enabled or not): a scenario counts as active only when its
conditions hold **and** its switch is not off.

**The head** (control 0.44.0) answers "are notifications arriving?" in a sentence large enough to read
from across the room, on a green, orange or red ground, with a line under it and at most one button. In
order:

| Head | Colour | Line under it | Button |
|---|---|---|---|
| *Notifications may not arrive* | red | the notification system is not responding (SuperNotify has not answered for over a minute, is not loaded or `sensor.supernotify_notifications` is unavailable) | *Retry* |
| *Everything is silenced* | red | critical alerts too · until 23:00 (or *until resumed*) | *Resume* |
| *Do not disturb is on* | orange | | |
| *Notifications are quiet* | orange | (`quiet_entity` on) | |
| *Notifications are paused* | orange | critical alerts still get through · until 23:00 (or *until resumed*) | *Resume* |
| *Notifications are getting through* | green | the pauses of a part, if any: *1 pause: garden* (a channel, a priority, one person, one notification) | |

*Resume* ends that pause; it is not shown when the user may not end it or pauses go by voice.

**Tiles** (control 0.45.0) use the same colours as the head: the pause tile is red while everything is
silenced, orange while non-critical notifications are paused for everyone and neutral for a pause of a part
(it still says which pause); the DND tile is orange while do not disturb is on. A switch tile that is on (Voice,
Push...) stays blue. The DND tile and the switch tiles are switches for screen readers (`role="switch"`,
`aria-checked`); the pause tile is a button that opens the panel. While a pause is on, the pause tile reads
*Paused*, the time left on one line and what is paused (control 0.47.0); the end time shows there only when the
head does not already say it (with `status: false`, or for a pause of a part). Under the head,
the status row shows who is home, the time band and, for administrators, the active scenarios. The last
notification sits at the bottom of the card, after the controls.

**Announce.** The box calls `notify.supernotify` with
`data: {delivery_selection: fixed, delivery: {<announce_delivery>: {}}}`. *Announced* appears once
SuperNotify accepted the message; when it fails the text stays in the box and the card says why.

**Pausing everything.** In the panel, *Everything* or *Until I resume* shows what it means above the
button (alarms and critical alerts reach no one / the pause does not end on its own), the button says
so (*Silence everything, critical too*) and a second tap confirms. While such a pause is in force the
head says it, with its end and *Resume*: in red when everything is silenced, in orange when non-critical
notifications are paused (see the table above). A pause of one channel, one priority or one notification is
a narrow choice: the head stays green and names it on the line under it. The panel takes the keyboard focus
when it opens; Esc closes it.

**The pause panel is safe to hand to anyone** (control 0.46.0). Every time it opens it starts from
*Non-critical* and `snooze_minutes`, whatever was picked last time. A pause that worked closes the panel and
brings the head into view, which says the new state; a pause that failed is said in the panel, right above the
button, and the choice stays so you can try again. On a touch screen every control of the panel and the announce
box is at least 44 px high.

**When something fails.** A tile or a group pill is dimmed until Home Assistant answers; a refused
change, a failed announce or pause is said in words (not allowed for this user, SuperNotify not
available, no answer) for 6 seconds. When SuperNotify has not answered for over a minute, the head
says notifications may not arrive, with *Retry*.

**Pauses in force** show why they were set: *by hand* (the panel or a push button), *by voice* or
*by the assistant*.

**Users who are not admin** can't fire the push buttons event, so for them the panel pauses through
SuperNotify's own voice commands (`conversation/process` with "pause my notifications for 30
minutes", "silence my notifications until I say", "resume my notifications"). Those pause only the
person linked to the user. They work when the voice commands are on in SuperNotify's options;
otherwise the card says so.

**Links to the other cards** (0.65.0): in the status bar, *Home* opens the recipients card and
*Active scenarios* the scenarios card, on the same page or on another view of the same dashboard (0.67.0). The overview's pause row opens
this card's pause panel.
