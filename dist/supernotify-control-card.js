/**
 * SuperNotify Control Card — the SuperNotify cards in one file (bundle version: VERSION below)
 * Touch-first control center for SuperNotify (https://github.com/rhizomatics/supernotify)
 *
 * Status bar + big action tiles + grouped mode toggles.
 * Vanilla Custom Element, no build step, no dependencies.
 *
 * Example config: see README.md
 * Changelog: see CHANGELOG.md
 */

const VERSION = "1.4.0"; // bundle / HACS release

/**
 * Per-card versions: bumped ONLY when that card changes (the bundle VERSION
 * above is what HACS tracks and moves at every release). Each card footer
 * prints its own entry, so "v0.16.0" on the deliveries card means the card
 * has not changed since 0.16.0 even if the bundle is newer.
 * tools/check_card_versions.py fails the release when a card's code changed
 * without a bump here.
 */
const SN_CARD_VERSIONS = {
  control: "0.47.2",
  overview: "0.42.2",
  bands: "0.22.2",
  deliveries: "0.34.0",
  transports: "0.28.0",
  recipients: "0.32.0",
  scenarios: "0.34.1",
  simulator: "0.19.0",
  composer: "0.26.0",
  automations: "0.23.2",
  stats: "0.35.2",
  archive: "0.47.0",
  appliances: "0.3.2",
  tools: "0.5.0",
};

/**
 * i18n: strings follow hass.language (override with `language:` in the card
 * config). English and Italian here; the other nine languages are in
 * SN_I18N_EXTRA at the end of the file (0.73.0). English fallback.
 */
const SN_STRINGS = {
  en: {
    presence: "Presence", time_band: "Time band", quiet: "Quiet",
    act_scen: "Active scenarios", on: "on", off: "off", active: "active",
    dnd: "Do not disturb", tap_silence: "tap to silence",
    snooze: "Pause", min: "min", pause_nc: "pause non-critical",
    snoozed: "Paused", until: "until", tap_clear: "tap to resume",
    announce: "Announce", intercom: "intercom",
    announce_ph: "Announce on all speakers…", send: "Send",
    announced: "Announced", cleared: "Notifications resumed",
    snoozed_for: "Non-critical notifications paused for",
    sent: "Sent",
    yesterday: "yesterday", deliveries: "Deliveries",
    last_notif: "Last notification",
    transports: "Transports", delivered: "delivered", failed: "failed",
    channels: "channels", none: "none", no_transports: "no transport entities found", tr_used: "used by", tr_unused: "no channel uses it",
    start: "start", volume: "volume", now: "now", crosses: "crosses midnight",
    no_voice: "no voice", mute_hint: "A band at <b>0%</b> sends <b>no voice announcement</b> at all (Alexa and TTS off, push and dashboard still delivered). Critical and high-priority alerts always speak.",
    enabled: "enabled",
    grp_auto: "Start on their own", grp_named: "Only when named in the call", grp_scen: "Only with a scenario",
    grp_fallback: "Backup, when the others fail", ch_title: "Channels", ch_count: "{on} of {tot} on",
    off_manual: "switched off", off_config: "off in the configuration", fb_list: "fallback:", fb_for: "fallback for", hand: "changed by hand",
    hand_tip: "Switched at runtime, so it differs from the configuration. \"Undo the changes made by hand\" (tools) puts it back.",
    paused_by: "paused now by", on_by: "on now through",
    fixed_targets: "fixed targets", no_deliveries: "no delivery entities found",
    home: "home", away: "away", devices: "devices", devices_1: "device", rc_test: "Send a test", rc_test_confirm: "Tap again to send",
    rc_test_sent: "Test sent", rc_test_title: "SuperNotify test", rc_test_msg: "Test message from the dashboard,", overrides: "delivery overrides", overrides_1: "delivery override",
    no_contact: "no contact points", no_recipients: "no recipient entities found",
    details: "Details",
    h_update: "update available:", h_restart: "restart Home Assistant to finish the update",
    h_uptodate: "up to date", h_transport_err: "transports with errors", h_channels_off: "channels off",
    h_all_good: "All good",
    h_failures: "failures", h_failures_1: "failure", h_transport_err_1: "transport with errors",
    h_channels_off_1: "channel off", channels_1: "channel",
    band_early_morning: "Early morning", band_morning: "Morning", band_afternoon: "Afternoon",
    band_evening: "Evening", band_night: "Night", band_late_night: "Late night",
    h_look_1: "1 thing to look at", h_look_n: "{n} things to look at", h_rest_ok: "everything else works",
    h_ch_on: "{on} of {tot} channels on", h_open: "Open", ln_delivered: "delivered", ln_failed: "failed",
    ln_why: "Why", tgt_loading: "loading the picker…", bands_empty_t: "No time bands yet",
    bands_empty: "Add one band per part of the day: an input_datetime for its start and an input_number for the voice volume.",
    active_now: "active now", disabled: "disabled", other: "Other",
    manual: "manual", apply_now: "apply now", applied: "Applied", apply_off: "tap to stop applying it", enabled_lbl: "enabled",
    reset_overrides: "Reset overrides", reset_done: "overrides reset",
    // 1.4.0: what is for administrators only (snAccess)
    adm_only: "for administrators only", adm_archive: "SuperNotify keeps its archive for administrators: ask one to see what was sent, when and why.", adm_tools: "Archive and picture cleanup, the configuration and the last notification: for administrators only.", adm_stats: "Channels, errors, priority and day period come from the archive: for administrators only.", adm_fail: "channel failures: administrators only", st_from_counters: "from SuperNotify's counter",
    // view as user (tools card, every card while it is on)
    vau_title: "View the cards as a user", vau_hint: "Only in this browser: nothing changes for anyone else.",
    vau_on: "View as user", vau_off: "Back to administrator", vau_chip: "Viewing the cards as a user",
    transport_off: "transport off", last_notified: "last notified", never_notified: "never notified",
    media: "media", no_scenarios: "no scenario entities found",
    sim_pick: "🎬 Scenarios — tap to simulate", sim_fire: "📤 Channels",
    sim_hint: "Real engine data (enquire services). Priority-based delivery filtering happens engine-side and is not simulated here. Disabled wins over enabled, like the runtime merge.",
    sim_none: "no deliveries would fire",
    sim_go: "Would go out", sim_stop: "Would not go out", sim_r_default: "starts on its own",
    sim_r_on: "turned on by", sim_r_off: "turned off by", sim_r_named: "only when named in the call",
    sim_r_scen: "only with a scenario that turns it on", sim_r_fallback: "backup, when the others fail",
    sim_r_switched: "switched off",
    title: "Title", message: "Message", priority: "Priority",
    channels_lbl: "Channels — none picked = normal routing",
    camera_lbl: "Camera snapshot", preview: "Preview",
    no_title: "(no title)", no_message: "(no message)",
    default_prio: "default (medium)",
    comp_hint: "Picked channels are sent with delivery_selection: fixed (only those fire). Critical really is critical — sirens included.",
    critical_confirm: "Send a CRITICAL notification? Sirens and max volume included.",
    sent_toast: "Sent",
    write_or_pick: "Write a message, or pick a camera or a channel",
    send_err: "Not sent",
    dry_btn: "Try without sending", dry_title: "If you sent it now",
    dry_err: "Dry run failed",
    dry_nobody: "no recipient, direct targets only",
    dry_none: "No channel selected", dry_scen: "Active scenarios", dry_raw: "Raw response",
    dry_prio: "Priority", dry_would_n: "channels would send", dry_nothing: "Nothing would be sent",
    dry_dupe: "Duplicate of a recent notification: it would be dropped",
    dry_no_dupe: "Duplicate check not simulated, so the real Send right after is not blocked.",
    dry_home: "Home", dry_empty: "SuperNotify gave no answer: is it 2.12 or later?",
    prio_minimum: "Minimum", prio_low: "Low", prio_medium: "Medium",
    prio_high: "High", prio_critical: "Critical",
    target_lbl: "Target — people, devices, areas, floors, labels",
    custom_target_lbl: "Custom targets (email, Telegram IDs, …) — comma separated",
    adv_title: "Advanced options", adv_spoken: "Spoken message (Alexa, TTS)", adv_spoken_ph: "what the speakers say, if different from the text",
    adv_apply: "Apply these scenarios", adv_require: "Send only if these scenarios are active", adv_constrain: "Consider only these scenarios",
    adv_snapshot: "Picture from a URL", adv_debug: "Debug: record the full selection trace (shown by the why card)",
    custom_target_ph: "e.g. user@example.com, 123456789",
    native_target_tag: "🎯 native area/floor/label",
    target_warn: "⚠️ Areas, floors and labels are only resolved by notify_entity, alexa_devices, html5, ntfy, kodi, media_player, tts and chime. With any other channel — or the default routing when no channel is picked above — the notification can silently end up with no target. Pick a compatible channel, or add a person/device directly.",
    aut_search: "Search automations…", aut_all: "All", aut_none: "No matches",
    aut_err: "Automations list not found — set up the sensor described in the card's docs (tools/genera_vista_automazioni.py)",
    aut_updated: "list updated", aut_count: "automations", aut_count_1: "automation", never: "never",
    ago_now: "now", ago_min: "min ago", ago_h: "h ago", ago_d: "d ago",
    aut_disabled_only: "Disabled only",
    grp_active: "active", repeat: "Repeat", skipped_n: "skipped", left: "left", missed_n: "missed",
    snz_all: "everything", snz_nc: "non-critical", snz_prio: "priority", snz_transport: "transport", snz_for: "for",
    snz_choose: "choose what and how long", cu_title: "While notifications were paused", cu_held: "{n} held back", cu_part: "{n} only on some channels", cu_ok: "OK", cu_list: "Show them", cu_from: "from", cu_to: "to", snz_title: "Pause notifications", snz_what: "What", snz_nc_l: "Non-critical",
    snz_all_l: "Everything", snz_ch: "A channel", snz_pr: "A priority", snz_who: "For whom", snz_everyone: "Everyone",
    snz_me: "Only me", snz_len: "How long", snz_forever: "Until I resume", snz_go: "Pause", snz_close: "Close",
    rs_hand: "by hand", rs_voice: "by voice", rs_assist: "by the assistant", rs_dash: "from the dashboard", rs_arch: "from the archive",
    snz_voice_info: "Your pauses go through SuperNotify's voice commands: they are yours only.",
    snz_voice_off: "SuperNotify's voice commands are off: turn them on in the integration options.",
    snz_resume_mine: "Resume mine",
    go_open: "Show",
    dl_probe: "Try this channel", probe_msg: "Channel test from the dashboard",
    sc_why: "Why", sc_yes: "Applies now", sc_no: "Does not apply now", sc_manual_why: "Manual scenario: applied by hand",
    sc_no_cond: "No conditions", sc_off_sw: "Switched off", sc_not_eval: "not checked", sc_now: "now",
    sc_diff_btn_on: "What changes if it applies", sc_diff_btn_off: "What changes without it",
    sc_diff_on: "If it applied, for a medium notification now:", sc_diff_off: "Without it, for a medium notification now:",
    sc_diff_add: "would also send", sc_diff_rem: "would no longer send", sc_diff_none: "no difference",
    c_state: "{e} is {s}", c_template: "template condition", c_time: "time", c_after: "after", c_before: "before",
    c_numeric: "{e}", c_above: "above", c_below: "below", c_and: "all of these", c_or: "at least one of these", c_not: "none of these",
    c_or_join: " or ", sc_muted: "muted", sc_vol: "vol", sc_opts: "other options: {k}", sc_tgt: "other targets",
    sc_by: "{d}: turned off by {s} (turning off wins)", sc_chan_off: "{d}: the channel is switched off",
    sc_eff_off: "turns off {d}", sc_eff_on: "uses {d}", sc_when: "When", sim_hint_dry: "SuperNotify's own answer (dry run, nothing is sent): a notification now, with the priority and only the scenarios picked above.",
    sim_msg: "Simulator test", sim_prio: "Priority",
    sa_snooze: "{what} paused for {len}.", sa_silence: "{what} silenced until further notice.",
    sa_resume: "{what} back on.", sa_resume_one: "Pause over: {x}.", sa_resume_all: "Notifications back on.",
    sa_w_nc: "Non-critical notifications", sa_w_all: "All notifications", sa_w_ch: "Channel {x}",
    sa_w_pr: "{x} priority notifications", sa_w_mine: "Your notifications", sa_for: "for {x}",
    sa_min: "{n} minutes", sa_hour: "one hour", sa_hours: "{n} hours",
    occ_title: "Who is home", occ_home_l: "Home", occ_ALL_HOME: "Everyone home", occ_ALL_AWAY: "Everyone away",
    occ_LONE_HOME: "Only one home", occ_MULTI_HOME: "Some at home", occ_UNDEFINED_OCCUPANTS: "No one tracked",
    h_repairs: "SuperNotify repairs", h_repairs_1: "SuperNotify repair",
    det_more: "All attributes", det_yes: "yes", det_no: "no", det_action: "Action", det_target: "Fixed targets",
    det_target_req: "Needs a target", det_target_use: "Targets use", det_inclusion: "Used when", det_prio: "Priorities",
    det_occ: "Who must be home", det_transport: "Transport", det_data: "Data", det_debug: "Debug",
    det_last: "Last send", ls_ok: "sent", ls_err: "failed", ls_skip: "skipped",
    h_ch_err: "channels failed on the last send", h_ch_err_1: "channel failed on the last send",
    det_err_last: "Last error", det_err_in: "In", det_err_n: "Errors since start", det_select: "Selection",
    adv_html: "Text for email (HTML)", adv_clip: "Video clip from a URL", adv_actions: "Buttons on the notification",
    adv_act_id: "action id", adv_act_title: "button text", adv_act_add: "+ button", adv_groups: "Button groups (comma)",
    adv_dc: "Channel settings for this notification", adv_dc_ph: "key: value, one per line", adv_dc_add: "+ channel",
    snz_active: "Paused now", snz_resume: "Resume", snz_resume_all: "Resume everything", snz_until_resumed: "until resumed",
    snz_done: "Paused", snz_resumed: "Resumed",
    snz_go_all: "Silence everything, critical too", snz_go_forever: "Pause until I resume", snz_confirm: "Tap again to confirm",
    snz_warn_all: "Alarms and critical alerts will not reach anyone either.",
    snz_warn_all_me: "Alarms and critical alerts will not reach you either.",
    snz_warn_forever: "This pause does not end on its own: resume it when you are done.",
    alert_all: "Everything is silenced, critical alerts too", alert_forever: "Notifications are paused with no end time",
    sn_down: "SuperNotify is not responding: pauses and the last notification may be out of date.", sn_retry: "Retry",
    err_generic: "That did not work.", err_perm: "This user is not allowed to do it: ask an administrator.",
    err_missing: "SuperNotify is not available: check that it is installed and loaded.",
    err_timeout: "Home Assistant did not answer: check the connection and try again.",
    err_announce: "Couldn't announce on {x}.", err_toggle: "Couldn't change {x}.",
    st_notif: "Notifications", st_normal: "normal", st_unreach: "may not arrive",
    hd_ok: "Notifications are getting through", hd_down: "Notifications may not arrive", hd_down_why: "The notification system is not responding", hd_all: "Everything is silenced", hd_all_sub: "Critical alerts too", hd_paused: "Notifications are paused", hd_paused_sub: "Critical alerts still get through", hd_dnd: "Do not disturb is on", hd_quiet: "Notifications are quiet", st_all: "all silenced", st_dnd: "do not disturb", st_quiet: "quiet",
    st_paused: "paused", st_part_1: "normal · 1 pause", st_part: "normal · {n} pauses",
    no_notif: "no notification yet",
  },
  it: {
    presence: "Presenza", time_band: "Fascia oraria", quiet: "Silenzioso",
    act_scen: "Scenari attivi", on: "attivo", off: "spento", active: "attivo",
    dnd: "Non disturbare", tap_silence: "tocca per silenziare",
    snooze: "Pausa", min: "min", pause_nc: "pausa ai non critici",
    snoozed: "In pausa", until: "fino alle", tap_clear: "tocca per riprendere",
    announce: "Annuncia", intercom: "interfono",
    announce_ph: "Annuncia su tutti gli Echo di casa…", send: "Invia",
    announced: "Annunciato", cleared: "Notifiche riprese",
    snoozed_for: "Notifiche non critiche in pausa per",
    sent: "Inviate",
    yesterday: "ieri", deliveries: "Delivery",
    last_notif: "Ultima notifica",
    transports: "Transport", delivered: "consegnata", failed: "fallite",
    channels: "canali", none: "nessuno", no_transports: "nessuna entità transport trovata", tr_used: "usato da", tr_unused: "nessun canale lo usa",
    start: "inizio", volume: "volume", now: "ora", crosses: "attraversa mezzanotte",
    no_voice: "niente voce", mute_hint: "Una fascia a <b>0%</b> <b>non manda proprio</b> l'annuncio vocale (Alexa e TTS spenti; push e notifica a schermo arrivano lo stesso). Gli avvisi critici e urgenti parlano sempre.",
    enabled: "attiva",
    grp_auto: "Partono da soli", grp_named: "Solo se chiamati per nome", grp_scen: "Solo con uno scenario",
    grp_fallback: "Di riserva, se gli altri falliscono", ch_title: "Canali", ch_count: "{on} di {tot} accesi",
    off_manual: "spento a mano", off_config: "spento da configurazione", fb_list: "riserva:", fb_for: "riserva di", hand: "modificato a mano",
    hand_tip: "Cambiato con l'interruttore, quindi diverso dalla configurazione. «Annulla le modifiche fatte a mano» (Strumenti) lo rimette com'era.",
    paused_by: "in pausa ora:", on_by: "acceso ora da",
    fixed_targets: "target fissi", no_deliveries: "nessuna entità delivery trovata",
    home: "in casa", away: "fuori", devices: "dispositivi", devices_1: "dispositivo", rc_test: "Manda una prova", rc_test_confirm: "Tocca ancora per inviare",
    rc_test_sent: "Prova inviata", rc_test_title: "Prova SuperNotify", rc_test_msg: "Messaggio di prova dalla dashboard, ore", overrides: "override delivery",
    no_contact: "nessun recapito", no_recipients: "nessuna entità destinatario trovata",
    details: "Dettagli",
    h_update: "aggiornamento disponibile:", h_restart: "riavvia Home Assistant per completare l'aggiornamento",
    h_uptodate: "aggiornato", h_transport_err: "transport con errori", h_channels_off: "canali spenti",
    h_all_good: "Tutto ok",
    h_failures: "fallimenti", h_failures_1: "fallimento", h_channels_off_1: "canale spento", channels_1: "canale",
    band_early_morning: "Mattina presto", band_morning: "Mattina", band_afternoon: "Pomeriggio",
    band_evening: "Sera", band_night: "Notte", band_late_night: "Notte fonda",
    h_look_1: "1 cosa da guardare", h_look_n: "{n} cose da guardare", h_rest_ok: "il resto funziona",
    h_ch_on: "{on} di {tot} canali accesi", h_open: "Apri", ln_delivered: "consegnati", ln_delivered_1: "consegnato", ln_failed: "falliti", ln_failed_1: "fallito",
    ln_why: "Perché", tgt_loading: "carico il selettore…", bands_empty_t: "Nessuna fascia oraria",
    bands_empty: "Aggiungi una fascia per ogni parte della giornata: un input_datetime per l'inizio e un input_number per il volume della voce.",
    active_now: "attivo ora", disabled: "disattivato", other: "Altro",
    manual: "manuale", apply_now: "applica ora", applied: "Applicato", apply_off: "tocca per non applicarlo più", enabled_lbl: "abilitato",
    reset_overrides: "Ripristina override", reset_done: "override ripristinati",
    adm_only: "solo per amministratori", adm_archive: "SuperNotify tiene l'archivio per gli amministratori: chiedi a uno di loro cosa è stato inviato, quando e perché.", adm_tools: "Pulizia di archivio e foto, configurazione e ultima notifica: solo per amministratori.", adm_stats: "Canali, errori, priorità e periodo del giorno vengono dall'archivio: solo per amministratori.", adm_fail: "canali falliti: solo per amministratori", st_from_counters: "dal contatore di SuperNotify",
    vau_title: "Guarda le card come un utente", vau_hint: "Solo in questo browser: per gli altri non cambia niente.",
    vau_on: "Guarda come utente", vau_off: "Torna amministratore", vau_chip: "Stai guardando le card come un utente",
    transport_off: "transport spento", last_notified: "ultimo avviso", never_notified: "nessun avviso",
    media: "media", no_scenarios: "nessuna entità scenario trovata",
    sim_pick: "🎬 Scenari — tocca per simulare", sim_fire: "📤 Canali",
    sim_hint: "Dati reali del motore (servizi enquire). Il filtro per priorità delle delivery avviene lato motore e non è simulato qui. Lo spegnimento vince sull'accensione, come nel merge reale.",
    sim_none: "nessun canale partirebbe",
    sim_go: "Partirebbero", sim_stop: "Non partirebbero", sim_r_default: "parte da solo",
    sim_r_on: "acceso da", sim_r_off: "spento da", sim_r_named: "solo se chiamato per nome",
    sim_r_scen: "solo con uno scenario che lo accende", sim_r_fallback: "di riserva, se gli altri falliscono",
    sim_r_switched: "spento a mano",
    title: "Titolo", message: "Messaggio", priority: "Priorità",
    channels_lbl: "Canali — nessuno scelto = instradamento normale",
    camera_lbl: "Foto camera", preview: "Anteprima",
    no_title: "(senza titolo)", no_message: "(nessun messaggio)",
    default_prio: "default (media)",
    comp_hint: "I canali scelti partono con delivery_selection: fixed (solo quelli). Il critical è critical davvero — sirene incluse.",
    critical_confirm: "Inviare una notifica CRITICA? Sirene e volume massimo inclusi.",
    sent_toast: "Inviata",
    write_or_pick: "Scrivi un messaggio, oppure scegli una camera o un canale",
    send_err: "Non inviata",
    dry_btn: "Prova senza inviare", dry_title: "Se la inviassi adesso",
    dry_err: "Simulazione non riuscita",
    dry_nobody: "nessun destinatario, solo target diretti",
    dry_none: "Nessun canale selezionato", dry_scen: "Scenari attivi", dry_raw: "Risposta completa",
    dry_prio: "Priorità", dry_would_n: "canali partirebbero", dry_nothing: "Non partirebbe niente",
    dry_dupe: "Doppione di una notifica recente: verrebbe scartata",
    dry_no_dupe: "Controllo doppioni non simulato, così l'Invia subito dopo non viene bloccato.",
    dry_home: "In casa", dry_empty: "SuperNotify non ha risposto: è la 2.12 o successiva?",
    prio_minimum: "Minima", prio_low: "Bassa", prio_medium: "Media",
    prio_high: "Alta", prio_critical: "Critica",
    target_lbl: "Target — persone, dispositivi, aree, piani, etichette",
    custom_target_lbl: "Target personalizzati (email, ID Telegram, …) — separati da virgola",
    adv_title: "Opzioni avanzate", adv_spoken: "Frase parlata (Alexa, TTS)", adv_spoken_ph: "cosa dicono gli altoparlanti, se diverso dal testo",
    adv_apply: "Applica questi scenari", adv_require: "Invia solo se questi scenari sono attivi", adv_constrain: "Considera solo questi scenari",
    adv_snapshot: "Foto da un indirizzo", adv_debug: "Debug: registra il trace completo della selezione (lo mostra la card Perché)",
    custom_target_ph: "es. utente@esempio.com, 123456789",
    native_target_tag: "🎯 area/piano/etichetta nativi",
    target_warn: "⚠️ Aree, piani ed etichette vengono risolti solo da notify_entity, alexa_devices, html5, ntfy, kodi, media_player, tts e chime. Con qualsiasi altro canale — o con l'instradamento di default se non scegli nessun canale qui sopra — la notifica può restare senza target senza nessun errore visibile. Scegli un canale compatibile, oppure aggiungi anche una persona/dispositivo diretto.",
    aut_search: "Cerca automazione…", aut_all: "Tutte", aut_none: "Nessun risultato",
    aut_err: "Elenco automazioni non trovato — configura il sensore descritto nella documentazione della card (tools/genera_vista_automazioni.py)",
    aut_updated: "elenco aggiornato", aut_count: "automazioni", aut_count_1: "automazione", never: "mai",
    ago_now: "ora", ago_min: "min fa", ago_h: "h fa", ago_d: "g fa",
    aut_disabled_only: "Solo disattivate",
    grp_active: "attivi", repeat: "Ripeti", skipped_n: "saltati", skipped_n_1: "saltato", left: "rimasti", missed_n: "mancati", missed_n_1: "mancato",
    snz_all: "tutto", snz_nc: "non critici", snz_prio: "priorità", snz_transport: "transport", snz_for: "per",
    snz_choose: "scegli cosa e per quanto", cu_title: "Mentre le notifiche erano in pausa", cu_held: "{n} trattenute", cu_part: "{n} solo su alcuni canali", cu_ok: "OK", cu_list: "Mostrale", cu_from: "dalle", cu_to: "alle", snz_title: "Metti in pausa le notifiche", snz_what: "Cosa", snz_nc_l: "Non critiche",
    snz_all_l: "Tutto", snz_ch: "Un canale", snz_pr: "Una priorità", snz_who: "Per chi", snz_everyone: "Tutti",
    snz_me: "Solo io", snz_len: "Per quanto", snz_forever: "Finché non riprendo", snz_go: "Metti in pausa", snz_close: "Chiudi",
    rs_hand: "a mano", rs_voice: "a voce", rs_assist: "dall'assistente", rs_dash: "dalla dashboard", rs_arch: "dall'archivio",
    snz_voice_info: "Le tue pause passano dai comandi vocali di SuperNotify: valgono solo per te.",
    snz_voice_off: "I comandi vocali di SuperNotify sono spenti: accendili nelle opzioni dell'integrazione.",
    snz_resume_mine: "Riprendi le mie",
    go_open: "Mostra",
    dl_probe: "Prova questo canale", probe_msg: "Prova del canale dalla dashboard",
    sc_why: "Perché", sc_yes: "Attivo adesso", sc_no: "Non attivo adesso", sc_manual_why: "Scenario manuale: si attiva a mano",
    sc_no_cond: "Nessuna condizione", sc_off_sw: "Spento con l'interruttore", sc_not_eval: "non valutata", sc_now: "ora",
    sc_diff_btn_on: "Cosa cambia se si attiva", sc_diff_btn_off: "Cosa cambia senza",
    sc_diff_on: "Se si attivasse, per una notifica media adesso:", sc_diff_off: "Senza questo scenario, per una notifica media adesso:",
    sc_diff_add: "partirebbe anche", sc_diff_rem: "non partirebbe più", sc_diff_none: "nessuna differenza",
    c_state: "{e} è {s}", c_template: "condizione con modello", c_time: "orario", c_after: "dopo le", c_before: "prima delle",
    c_numeric: "{e}", c_above: "sopra", c_below: "sotto", c_and: "tutte vere", c_or: "almeno una vera", c_not: "nessuna vera",
    c_or_join: " o ", sc_muted: "muto", sc_vol: "vol", sc_opts: "altre opzioni: {k}", sc_tgt: "altri destinatari",
    sc_by: "{d}: la spegne {s} (vince lo spegnimento)", sc_chan_off: "{d}: il canale è spento",
    sc_eff_off: "spegne {d}", sc_eff_on: "usa {d}", sc_when: "Quando", sim_hint_dry: "Risposta vera di SuperNotify (prova senza inviare, non parte niente): una notifica adesso, con la priorità e solo gli scenari scelti sopra.",
    sim_msg: "Prova dal simulatore", sim_prio: "Priorità",
    sa_snooze: "{what} in pausa per {len}.", sa_silence: "{what} in silenzio fino a nuovo ordine.",
    sa_resume: "{what} di nuovo attive.", sa_resume_one: "Pausa finita: {x}.", sa_resume_all: "Notifiche di nuovo attive.",
    sa_w_nc: "Le notifiche non critiche", sa_w_all: "Tutte le notifiche", sa_w_ch: "Il canale {x}",
    sa_w_pr: "Le notifiche a priorità {x}", sa_w_mine: "Le tue notifiche", sa_for: "per {x}",
    sa_min: "{n} minuti", sa_hour: "un'ora", sa_hours: "{n} ore",
    occ_title: "Chi è in casa", occ_home_l: "In casa", occ_ALL_HOME: "Tutti in casa", occ_ALL_AWAY: "Tutti fuori",
    occ_LONE_HOME: "Uno solo in casa", occ_MULTI_HOME: "Alcuni in casa", occ_UNDEFINED_OCCUPANTS: "Nessuno da seguire",
    h_repairs: "riparazioni di SuperNotify", h_repairs_1: "riparazione di SuperNotify",
    det_more: "Tutti gli attributi", det_yes: "sì", det_no: "no", det_action: "Azione", det_target: "Destinatari fissi",
    det_target_req: "Serve un destinatario", det_target_use: "Uso dei destinatari", det_inclusion: "Si usa", det_prio: "Priorità",
    det_occ: "Chi deve essere in casa", det_transport: "Transport", det_data: "Dati", det_debug: "Debug",
    det_last: "Ultimo invio", ls_ok: "inviata", ls_err: "fallita", ls_skip: "saltata",
    h_ch_err: "canali falliti all'ultimo invio", h_ch_err_1: "canale fallito all'ultimo invio",
    det_err_last: "Ultimo errore", det_err_in: "In", det_err_n: "Errori dall'avvio", det_select: "Selezione",
    adv_html: "Testo per l'email (HTML)", adv_clip: "Video da un indirizzo", adv_actions: "Pulsanti sulla notifica",
    adv_act_id: "id azione", adv_act_title: "testo del pulsante", adv_act_add: "+ pulsante", adv_groups: "Gruppi di pulsanti (virgola)",
    adv_dc: "Impostazioni di un canale per questa notifica", adv_dc_ph: "chiave: valore, uno per riga", adv_dc_add: "+ canale",
    snz_active: "In pausa adesso", snz_resume: "Riprendi", snz_resume_all: "Riprendi tutto", snz_until_resumed: "finché non riprendi",
    snz_done: "In pausa", snz_resumed: "Ripreso",
    snz_go_all: "Silenzia tutto, anche le critiche", snz_go_forever: "Metti in pausa finché non riprendo", snz_confirm: "Tocca di nuovo per confermare",
    snz_warn_all: "Nemmeno allarmi e avvisi critici arriveranno a nessuno.",
    snz_warn_all_me: "Nemmeno allarmi e avvisi critici ti arriveranno.",
    snz_warn_forever: "Questa pausa non finisce da sola: riprendi quando hai finito.",
    alert_all: "Tutto silenziato, anche gli avvisi critici", alert_forever: "Notifiche in pausa senza scadenza",
    sn_down: "SuperNotify non risponde: pause e ultima notifica potrebbero non essere aggiornate.", sn_retry: "Riprova",
    err_generic: "Non è andata.", err_perm: "Questo utente non può farlo: chiedi a un amministratore.",
    err_missing: "SuperNotify non è disponibile: controlla che sia installato e caricato.",
    err_timeout: "Home Assistant non ha risposto: controlla la connessione e riprova.",
    err_announce: "Annuncio non riuscito su {x}.", err_toggle: "Non sono riuscito a cambiare {x}.",
    st_notif: "Notifiche", st_normal: "normali", st_unreach: "potrebbero non arrivare",
    hd_ok: "Le notifiche arrivano", hd_down: "Le notifiche potrebbero non arrivare", hd_down_why: "Il sistema delle notifiche non risponde", hd_all: "Tutto silenziato", hd_all_sub: "Anche gli avvisi critici", hd_paused: "Notifiche in pausa", hd_paused_sub: "Gli avvisi critici arrivano comunque", hd_dnd: "Non disturbare attivo", hd_quiet: "Notifiche silenziose", st_all: "tutte silenziate", st_dnd: "non disturbare", st_quiet: "silenziose",
    st_paused: "in pausa", st_part_1: "normali · 1 pausa", st_part: "normali · {n} pause",
    no_notif: "nessuna notifica ancora",
  },
};

/**
 * What a snooze is about, for people: "everything", "non-critical", a channel alias,
 * a camera name, a tag (SuperNotify 2.11.1, e.g. "porch"), a priority or a transport,
 * plus "for <person>" when it only covers one recipient. Fields from enquire_snoozes.
 */
/** 1.0.0: an entity's friendly name, else `fallback`. */
function snFname(hass, id, fallback) {
  const s = hass && hass.states && hass.states[id];
  return (s && s.attributes && s.attributes.friendly_name) || fallback;
}

function snSnoozeLabel(hass, s, T) {
  const st = (hass && hass.states) || {};
  const tt = String((s && s.target_type) || "").toUpperCase();
  const raw = s ? s.target : null;
  const tg = Array.isArray(raw) ? raw.join(", ") : (raw == null ? "" : String(raw));
  const fname = (id) => snFname(hass, id, "");
  let what;
  if (tt === "EVERYTHING") what = T.snz_all;
  else if (tt === "NONCRITICAL") what = T.snz_nc;
  else if (tt === "DELIVERY") what = snDeliveryAlias(hass, tg) || tg;
  else if (tt === "CAMERA") what = "📷 " + (fname(tg) || tg.replace(/^camera\./, ""));
  else if (tt === "TAG") { // 0.80.0: a paused entity by name; 0.82.0: automation/script too
    const us = tg.trim().replace(/\s+/g, "_");
    const id = st[tg] ? tg : (st[us] ? us : tg);
    const dom = id.split(".")[0];
    const nice = fname(id) || (/^(automation|script)\./.test(us)
      ? us.replace(/^[a-z_]+\./, "").replace(/_/g, " ").replace(/^./, (ch) => ch.toUpperCase()) : tg);
    what = (dom === "automation" ? "🤖 " : dom === "script" ? "📜 " : "🏷️ ") + nice;
  }
  else if (tt === "PRIORITY") what = `${T.snz_prio} ${tg}`;
  else if (tt === "TRANSPORT") what = `${T.snz_transport} ${tg}`;
  else what = tg || tt.toLowerCase();
  if (String((s && s.recipient_type) || "").toUpperCase() === "USER" && s.recipient) {
    const who = fname(s.recipient) || String(s.recipient).replace(/^person\./, "");
    what += ` (${T.snz_for} ${who})`;
  }
  return what || "?";
}

/** 1.0.0: two digits ("07"), the local time "HH:MM" and the local day "YYYY-MM-DD" of a Date (or a time in ms). */
function snPad2(n) { return String(n).padStart(2, "0"); }
function snHm(d) { d = new Date(d); return `${snPad2(d.getHours())}:${snPad2(d.getMinutes())}`; }
function snDayKey(d) { d = new Date(d); return `${d.getFullYear()}-${snPad2(d.getMonth() + 1)}-${snPad2(d.getDate())}`; }

/** 0.82.0: end of a pause, "00:50" today, "00:50 (gio)" on another day. */
function snSnzUntil(end, hass) {
  const hm = snHm(end);
  if (end.toDateString() === new Date().toDateString()) return hm;
  let day;
  try { day = end.toLocaleDateString((hass && hass.language) || undefined, { weekday: "short" }); }
  catch (e) { day = `${snPad2(end.getDate())}/${snPad2(end.getMonth() + 1)}`; }
  return `${hm} (${day})`;
}

/** 0.82.0: minutes left, "25 min", "1 h 30 min", "24 h". */
function snSnzDur(mins, T) {
  if (mins < 60) return `${mins} ${T.min}`;
  if (mins >= 180) return `${Math.round(mins / 60)} h`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h} h ${m} ${T.min}` : `${h} h`;
}

/**
 * 0.83.0: a notification title as people read it - Telegram-style *bold* / _italic_ marks go, and
 * an emoji that opens and closes the title ("⚠️ Battery low ⚠️") is shown once.
 */
function snTitleShow(v) {
  let t = String(v == null ? "" : v).trim();
  if (!t) return "";
  t = t.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/gu, "$1$2")
       .replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,!?:;]|$)/gu, "$1$2");
  t = snPlainMsg(t);
  const lead = t.match(/^(\p{Extended_Pictographic}\uFE0F?)/u);
  if (lead) {
    const bare = (x) => x.replace(/\uFE0F/g, "");
    const e = lead[1];
    if (t.length > e.length + 1 && bare(t).endsWith(bare(e))) {
      t = t.endsWith(e) ? t.slice(0, -e.length) : t.slice(0, -bare(e).length);
      t = t.replace(/\uFE0F$/, "").trim();
    }
  }
  return t;
}

/** Labels of active snoozes, at most `max` and "+N" for the rest. */
/** 1.0.0: the first `max` of a list joined with ", ", then "+N" for the rest. */
function snJoinMax(list, max) {
  return list.length > max ? list.slice(0, max).join(", ") + ` +${list.length - max}` : list.join(", ");
}

function snSnoozeLabels(hass, list, T, max = 2) {
  const labels = [...new Set((list || []).map((s) => snSnoozeLabel(hass, s, T)))];
  return snJoinMax(labels, max);
}

/**
 * Active snoozes only, each with `_end` (Date or null = no end).
 * enquire_snoozes returns snoozed_at / snooze_until as local "HH:MM:SS" (no date) and
 * keeps expired snoozes until the nightly housekeeping. The end is anchored on
 * snoozed_at: the start is today (yesterday if that time is still ahead), the end is on
 * the start's day, +1 day only when it is not after the start (snooze across midnight).
 * Full ISO timestamps, when SuperNotify sends them, are used as they are.
 */
function snLiveSnoozes(list, now) {
  now = now || new Date();
  const hms = (s) => {
    const m = String(s || "").match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    return m ? [+m[1], +m[2], +(m[3] || 0)] : null;
  };
  const iso = (s) => {
    if (!s || !/\d{4}-\d{2}-\d{2}T/.test(String(s))) return null;
    const d = new Date(s);
    return isNaN(d) ? null : d;
  };
  const out = [];
  for (const s of list || []) {
    if (!s) continue;
    if (!s.snooze_until) { out.push({ ...s, _end: null }); continue; }
    let end = iso(s.snooze_until);
    if (!end) {
      const u = hms(s.snooze_until);
      if (!u) { out.push({ ...s, _end: null }); continue; }
      const a = hms(s.snoozed_at);
      const start = new Date(now);
      if (a) {
        start.setHours(a[0], a[1], a[2], 0);
        if (start - now > 300000) start.setDate(start.getDate() - 1); // 0.80.0: clock skew
      }
      end = new Date(start);
      end.setHours(u[0], u[1], u[2], 0);
      if (a ? end <= start : end < now) end.setDate(end.getDate() + 1);
    }
    if (end > now) out.push({ ...s, _end: end });
  }
  return out;
}

/* ── 0.64.0 shared helpers: one copy of what every card used to carry ── */
/** Text for innerHTML and attribute values. */
function snEsc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** A link taken from an entity (release_url): http(s) or a path of this Home Assistant, else "" (no javascript:). */
function snSafeUrl(u) {
  const s = String(u == null ? "" : u).trim();
  if (/^https?:\/\//i.test(s)) return s;
  // a path: a browser drops tabs and newlines and reads "\" as "/", so "/\evil" and "/<tab>/evil" open another site
  return /^\/(?![/\\])/.test(s.replace(/[\t\n\r]/g, "")) ? s : "";
}

/** The "supernotify-<kind>-card vX" footer of `show_version: true`. */
function snVer(config, kind, p) {
  if (!config || !config.show_version) return "";
  return `<div class="ver" style="text-align:right;font-size:10px;color:${p.muted};margin-top:8px">supernotify-${kind}-card v${SN_CARD_VERSIONS[kind]}</div>`;
}

/** Active scenarios from the binary_sensors (with snScenarioActive), null when not exposed. */
function snActiveScenarioIds(hass) {
  if (!hass) return null;
  // 0.66.0: SuperNotify's own answer first - from 2.12.1 the binary_sensors stay "unknown" unless
  // scenario_control.refresh is on
  snActiveEnsure(hass);
  if (snActive.names) {
    return [...snActive.names].filter((n) => {
      const sw = hass.states[`switch.supernotify_scenario_${n}`];
      return !sw || sw.state !== "off";
    }).map((n) => `binary_sensor.supernotify_scenario_${n}`);
  }
  const ids = snScenarioSensorIds(hass); // 1.0.0 (perf): listed once per states object
  if (!ids.length) return null;
  const known = ids.filter((e) => !["unknown", "unavailable"].includes(hass.states[e].state));
  if (!known.length) return null; // scenario state not exposed yet
  return known.filter((e) => snScenarioActive(hass, e));
}

/** Channels of a notification: delivered / failed (readable names) and how many were skipped. */
function snLastDeliveries(hass, n) {
  const ok = [], err = [];
  let skipped = 0;
  if (n && n.deliveries && typeof n.deliveries === "object") {
    for (const [name, d] of Object.entries(n.deliveries)) {
      const isOk = d && Array.isArray(d.success) && d.success.length;
      const isErr = d && Array.isArray(d.error) && d.error.length;
      if (!isOk && !isErr) { skipped++; continue; }
      (isErr ? err : ok).push(snDeliveryAlias(hass, name) || name);
    }
  }
  return { ok, err, skipped };
}

/** 1.0.0: "Repeat" on the last notification - press the button (input_button, button) or run the script. */
function snRepeat(hass, entity) {
  const [dom] = entity.split(".");
  return hass.callService(dom, dom === "script" ? "turn_on" : "press", { entity_id: entity });
}

/**
 * 1.0.0: the chips of the last notification (control and overview): delivered / failed - one chip a channel
 * with `perChannel`, else counts with the names in the tooltip - missed and skipped. `k`: the classes
 * (ok, err, skip) and the attributes of the missed chip; `fb`: the counts of the notification when the
 * channels do not say.
 */
function snLastChips(hass, n, T, k, perChannel, fb) {
  const esc = snEsc;
  const chips = [];
  const { ok, err, skipped } = snLastDeliveries(hass, n);
  if (perChannel) {
    for (const l of ok) chips.push(`<span class="${k.ok}">✔ ${esc(l)}</span>`);
    for (const l of err) chips.push(`<span class="${k.err}">✖ ${esc(l)}</span>`);
  } else {
    if (ok.length) chips.push(`<span class="${k.ok}" title="${esc(ok.join(", "))}">✔ ${snPl(T, "ln_delivered", ok.length)}</span>`);
    else if (fb && +n.delivered > 0) chips.push(`<span class="${k.ok}">✔ ${snPl(T, "ln_delivered", +n.delivered)}</span>`);
    const nErr = err.length || (fb ? +n.failed || 0 : 0);
    if (nErr > 0) chips.push(`<span class="${k.err}" title="${esc(err.join(", "))}">✖ ${snPl(T, "ln_failed", nErr)}</span>`);
  }
  if (n && +n.missed > 0) chips.push(`<span ${k.mis}>⚠ ${snPl(T, "missed_n", +n.missed)}</span>`);
  if (skipped) chips.push(`<span class="${k.skip}">${snPl(T, "skipped_n", skipped)}</span>`);
  return chips;
}

function snPrioColor(p, prio) {
  return { critical: p.crit, high: p.warn, medium: p.brandD, low: p.muted, minimum: p.muted }[prio];
}

/**
 * Base of every card (0.64.0). The hass setter, palette, state read, more-info dialog and the
 * default grid size were the same in each card. A card says what to do with a new hass in
 * _onHass(hass, fresh, changed, first): fresh = (re)draw from scratch, changed = something it
 * read before changed (only with `static snTracked = true`, the default), first = first hass.
 */
class SnCard extends HTMLElement {
  set hass(hass) {
    const first = !this._hass;
    snCardRegister(this);
    snDash.hass = hass;
    this._snRaw = hass; // view as user: what the card draws again with
    let changed = true;
    if (this.constructor.snTracked !== false) {
      const raw = hass;
      const tr = this._snTr || (this._snTr = snTracker());
      changed = snChanged(tr, raw);
      hass = snTrackedHass(raw, tr);
      // after this setter and its synchronous reads; 0.92.0 (perf): nothing changed = the last
      // snapshot still holds, so no new Map per card per unrelated update
      if (changed) queueMicrotask(() => snSnap(tr, raw));
    }
    const wasDark = this._dark;
    this._hass = hass;
    this._dark = !!(hass.themes && hass.themes.darkMode);
    // native controls (time pickers, selects, scrollbars) follow the HA theme too
    // 0.92.0 (perf): written only when it changes - a style write on every state change in the house
    if (wasDark !== this._dark || !this._rendered) this.style.colorScheme = this._dark ? "dark" : "light";
    // `style: auto`: a theme picked or dropped redraws the card like a dark / light switch
    const wasStyle = this._snStyle;
    this._snStyle = snStyle(hass, this._config && this._config.style);
    this._onHass(hass, !this._rendered || wasDark !== this._dark || (!first && wasStyle !== this._snStyle), changed, first);
    snA11yInit(this);
    snVauMark(this);
  }

  _onHass(hass, fresh, changed) {
    if (fresh) this._render();
    else if (changed) this._update();
  }

  _palette() {
    return snPalette(this._dark, snStyle(this._hass, this._config && this._config.style));
  }

  _st(id) {
    const s = this._hass && this._hass.states[id];
    return s ? s.state : undefined;
  }

  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      detail: { entityId }, bubbles: true, composed: true,
    }));
  }

  // Sections dashboards (0.47.0): the size HA gives the card by default; a card's own
  // `grid_options:` in the dashboard still wins.
  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }
}

/* ── 0.68.0: phone and accessibility, for every card ──
 * The cards draw with innerHTML and attach onclick to plain divs and spans. After every draw
 * (a MutationObserver on the shadow root, delivered once the drawing code has finished)
 * snA11yScan gives each tappable element that is not a native control: tabindex 0, role
 * button and a name (its title when it has no text); Enter and Space then click it. Switches
 * get the name of their row, toasts and results are announced (aria-live). SN_A11Y_CSS adds a
 * visible focus ring, 48 px rows / 40 px buttons on touch screens (pointer: coarse) and no
 * animations when the system asks for reduced motion.
 */
const SN_A11Y_CSS = `
  [data-sn-a11y]:focus-visible, button:focus-visible, select:focus-visible, input:focus-visible,
  textarea:focus-visible, a:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; border-radius: 6px; }
  .sw:has(input:focus-visible) { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; border-radius: 12px; }
  @media (pointer: coarse) {
    [data-sn-a11y="row"] { min-height: 48px; box-sizing: border-box; }
    [data-sn-a11y="tap"], button { min-height: 40px; }
    [data-sn-a11y="tap"].chip, [data-sn-a11y="tap"].go { display: inline-flex; align-items: center; }
    .sw input { position: absolute; inset: -13px -4px; width: auto; height: auto; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
  }
`;
const SN_A11Y_NATIVE = /^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY|LABEL|OPTION|HA-CARD)$/;
const SN_A11Y_TAP = ".chip, .who";
const SN_A11Y_LIVE = ".toast, .res, .dres, .err";
const SN_A11Y_ROWTAG = /^(DIV|LI|TR|SECTION|ARTICLE)$/;

function snA11yText(el) {
  return (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
}

/**
 * 0.92.0 (perf): `scope` = the elements added since the last scan (from the MutationObserver
 * records). Only they and their descendants are looked at, instead of every element of the card
 * after every small redraw. Without `scope` the whole root is scanned, as before.
 */
function snA11yAll(root, scope, sel) {
  if (!scope) return root.querySelectorAll(sel);
  const out = [];
  for (const n of scope) {
    if (n.matches && n.matches(sel)) out.push(n);
    if (n.querySelectorAll) for (const x of n.querySelectorAll(sel)) out.push(x);
  }
  return out;
}

function snA11yScan(root, scope) {
  if (!root) return;
  if (!root.querySelector("style[data-sn-a11y-css]")) {
    const st = document.createElement("style");
    st.setAttribute("data-sn-a11y-css", "");
    st.textContent = SN_A11Y_CSS;
    root.appendChild(st);
  }
  if (scope && !scope.length) return;
  snA11yAll(root, scope, "*").forEach((el) => {
    if (el.hasAttribute("data-sn-a11y")) return;
    const tag = el.tagName;
    if (!(el.onclick || el.matches(SN_A11Y_TAP))) return;
    if (SN_A11Y_NATIVE.test(tag) || (tag.includes("-") && tag !== "HA-ICON")) return;
    el.setAttribute("data-sn-a11y", SN_A11Y_ROWTAG.test(tag) && !el.classList.contains("chip") ? "row" : "tap");
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
    if (!el.hasAttribute("role")) el.setAttribute("role", "button");
    if (!el.hasAttribute("aria-label") && !snA11yText(el)) {
      const name = el.getAttribute("title") || el.dataset.label || el.getAttribute("icon") || "";
      if (name) el.setAttribute("aria-label", name);
    }
  });
  // icon-only native buttons: their title is their name
  snA11yAll(root, scope, "button:not([aria-label])").forEach((b) => {
    if (!snA11yText(b) && b.title) b.setAttribute("aria-label", b.title);
  });
  // a switch says what it switches: the text of its row
  snA11yAll(root, scope, 'input[type="checkbox"]:not([aria-label])').forEach((i) => {
    if (i.id && root.querySelector(`label[for="${i.id}"]`)) return;
    const own = i.closest("label");
    if (own && snA11yText(own)) return;
    const row = i.closest("[data-e], [data-id], [data-n], [data-sn-a11y], .row, .it, .tile, li");
    const name = i.title || (row && snA11yText(row));
    if (name) i.setAttribute("aria-label", name);
  });
  snA11yAll(root, scope, SN_A11Y_LIVE).forEach((el) => {
    if (!el.hasAttribute("aria-live")) el.setAttribute("aria-live", "polite");
  });
}

function snA11yInit(card) {
  const root = card.shadowRoot;
  if (!root || card._snA11y) return;
  card._snA11y = true;
  snA11yScan(root);
  if (typeof MutationObserver !== "undefined") {
    // 0.92.0 (perf): only the added elements; the a11y <style> put back after a full redraw is skipped
    new MutationObserver((recs) => {
      const added = [];
      for (const r of recs) for (const n of r.addedNodes) {
        if (n.nodeType === 1 && n.isConnected && !(n.tagName === "STYLE" && n.hasAttribute("data-sn-a11y-css"))) added.push(n);
      }
      if (added.length) snA11yScan(root, added);
      // a card that drew itself again keeps the "viewing as a user" chip
      if (added.length && card._hass) snVauMark(card);
    }).observe(root, { childList: true, subtree: true });
  }
  root.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const t = e.target;
    if (!t || !t.hasAttribute || !t.hasAttribute("data-sn-a11y") || e.defaultPrevented) return;
    e.preventDefault();
    t.click();
  });
}

/* ── 0.65.0: the cards on the page know each other ── */
// 1.0.0: weak references - a card on another view is only disconnected and HA keeps it, so it
// stays reachable; a card HA threw away (an edited dashboard) is no longer kept alive here
const snCards = new Set();
const snCardsSeen = new WeakSet();
const snCardRef = (c) => (typeof WeakRef === "function" ? new WeakRef(c) : { deref: () => c });
function snCardRegister(card) {
  if (snCardsSeen.has(card)) return;
  snCardsSeen.add(card);
  snCards.add(snCardRef(card));
  // the others may now show a link to this one; 0.92.0 (perf): one event for all the cards that
  // arrive together, not one per card (each listener redrew N times while a dashboard opened)
  if (!snCardsT) snCardsT = setTimeout(() => { snCardsT = 0; window.dispatchEvent(new CustomEvent("supernotify-cards")); }, 0);
}
let snCardsT = 0;

/** The first card of that kind on the page (connected), or null. */
function snCardOn(kind, filter) {
  const tag = `supernotify-${kind}-card`.toUpperCase();
  // 0.67.0: a card on another view is only disconnected - it comes back when that view opens
  for (const ref of snCards) {
    const c = ref.deref();
    if (!c) { snCards.delete(ref); continue; } // collected: prune
    if (c.isConnected && c.tagName === tag && (!filter || filter(c))) return c;
  }
  return null;
}

/**
 * 0.67.0: which view of this dashboard holds each kind of card, from the dashboard's own
 * configuration (WS lovelace/config), read once per dashboard. Views the user cannot see
 * (`visible:` users) are left out.
 */
const snDash = { key: null, map: null, busy: false, hass: null, failedAt: 0 };
function snDashKey() {
  const seg = String((window.location && window.location.pathname) || "").split("/")[1] || "";
  return seg || "lovelace";
}
function snDashEnsure(hass) {
  if (!hass || !hass.callWS) return;
  const key = snDashKey();
  if (snDash.busy || (snDash.key === key && snDash.map)) return;
  // 1.0.0: after a failed read, try again for this dashboard only after 60 s
  if (snDash.key === key && snDash.failedAt && Date.now() - snDash.failedAt < 60000) return;
  snDash.busy = true;
  snDash.key = key;
  const uid = hass.user && hass.user.id;
  snWS(hass, { type: "lovelace/config", url_path: key === "lovelace" ? null : key }).then((cfg) => {
    // 0.71.0: a strategy dashboard stores only {strategy: ...}; build its views the same way HA does
    const strat = cfg && !cfg.views && cfg.strategy;
    const m0 = strat && typeof strat.type === "string" && strat.type.match(/^custom:(.+)$/);
    const gen = m0 && customElements.get(`ll-strategy-dashboard-${m0[1]}`);
    return gen && gen.generate ? gen.generate(strat, hass) : cfg;
  }).then((cfg) => {
    const map = {};
    const walk = (o, path) => {
      if (Array.isArray(o)) { o.forEach((x) => walk(x, path)); return; }
      if (!o || typeof o !== "object") return;
      const m = typeof o.type === "string" && o.type.match(/^custom:supernotify-(\w+)-card$/);
      if (m && !(m[1] in map)) map[m[1]] = path;
      for (const k of ["cards", "sections", "card", "elements"]) if (o[k]) walk(o[k], path);
    };
    ((cfg && cfg.views) || []).forEach((v, i) => {
      if (Array.isArray(v.visible) && uid && !v.visible.some((x) => x && x.user === uid)) return;
      walk([...(v.sections || []), ...(v.cards || [])], v.path || String(i));
    });
    snDash.map = map;
    snDash.failedAt = 0;
    window.dispatchEvent(new CustomEvent("supernotify-cards"));
  }).catch(() => { snDash.map = null; snDash.failedAt = Date.now(); }).finally(() => { snDash.busy = false; });
}

/** A card of that kind on this page or on another view of the dashboard. */
function snCardReach(kind) {
  if (snCardOn(kind)) return true;
  snDashEnsure(snDash.hass); // read only when a link might be needed
  return !!(snDash.map && snDash.key === snDashKey() && snDash.map[kind]);
}

/** Bring a card into view and let it show what was asked (its _focus) - on another view too. */
function snGo(kind, detail) {
  const show = (c) => {
    if (c._focus) c._focus(detail || {});
    c.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const c = snCardOn(kind);
  if (c) { show(c); return true; }
  const path = snDash.map && snDash.key === snDashKey() && snDash.map[kind];
  if (!path) return false;
  snNavigate(`/${snDash.key}/${path}`);
  // the view draws its cards after the navigation: wait for this one (at most 8 s)
  let n = 0;
  const t = setInterval(() => {
    const d = snCardOn(kind);
    if (d && d._rendered) { clearInterval(t); setTimeout(() => show(d), 150); }
    else if (++n > 40) clearInterval(t);
  }, 200);
  return true;
}

/** Outline the rows a link pointed at, for a moment. */
function snFlash(card, selector) {
  const root = card.shadowRoot;
  if (!root) return;
  const rows = [...root.querySelectorAll(selector)];
  const p = card._palette();
  rows.forEach((r) => { r.style.outline = `2px solid ${p.brand}`; r.style.outlineOffset = "-2px"; r.style.borderRadius = "10px"; });
  if (rows[0] && rows[0].scrollIntoView) setTimeout(() => rows[0].scrollIntoView({ behavior: "smooth", block: "center" }), 250);
  setTimeout(() => rows.forEach((r) => { r.style.outline = ""; }), 2600);
}

/**
 * Dashboard strategy (0.71.0): `strategy: {type: custom:supernotify}` builds the whole dashboard
 * from what SuperNotify has in this installation, for the user who opens it.
 *   title   - dashboard title (default "SuperNotify")
 *   views   - which views and in what order: home, archive, appliances, send, setup, stats, tools (tools: admins
 *             only; appliances: only with Appliance Autonotify set up, 0.91.0);
 *             without `archive` the archive card goes back into Home (0.87.0)
 *   hide    - card kinds to leave out, e.g. [automations, simulator]
 *   cards   - extra configuration per card kind, merged over the suggested one,
 *             e.g. {control: {tiles: [dnd, snooze]}, archive: {limit: 30}}
 *   tabs    - icons (default: mdi icon + name), emoji (emoji + name) or text (name only)
 *   icons   - per view, e.g. {home: mdi:home, stats: "📈"}: mdi:xxx = tab icon, else put before the name
 */
const SN_STRATEGY_VIEWS = {
  home: { icon: "mdi:bell", cols: 2, sections: [["control"], ["overview", "archive"]] },
  // 0.87.0: the archive in a view of its own, full width; Home keeps it only when this view is left out
  // 1.4.0: `admin` = the view needs SuperNotify's archive, which is for administrators only
  archive: { icon: "mdi:archive-outline", cols: 1, sections: [["archive"]], admin: true,
    defaults: { archive: { max_height: "calc(100vh - 300px)", pause_sender: true } } },
  // 0.91.0: the appliances of Appliance Autonotify, only when it has some
  appliances: { icon: "mdi:washing-machine", cols: 1, sections: [["appliances"]] },
  send: { icon: "mdi:send", cols: 2, sections: [["composer"], ["simulator"]] }, // 0.85.0: why is in archive
  setup: { icon: "mdi:tune-variant", cols: 3,
    sections: [["deliveries", "transports"], ["scenarios", "recipients"], ["bands", "automations"]] },
  stats: { icon: "mdi:chart-bar", cols: 1, sections: [["stats"]] },
  // 1.4.0: for everyone - the card shows each user what they may do
  tools: { icon: "mdi:toolbox-outline", cols: 1, sections: [["tools"]] },
};
// 0.84.0: `tabs: emoji`
const SN_STRATEGY_EMOJI = { home: "🔔", archive: "🗂️", appliances: "🧺", send: "✉️", setup: "⚙️", stats: "📊", tools: "🧰" };
const SN_STRATEGY_TITLES = {
  en: { home: "Home", archive: "Archive", appliances: "Appliances", send: "Send", setup: "Setup", stats: "Stats", tools: "Tools", title: "SuperNotify" },
  it: { home: "Casa", archive: "Archivio", appliances: "Elettrodomestici", send: "Invia", setup: "Configurazione", stats: "Statistiche", tools: "Strumenti", title: "SuperNotify" },
};

/**
 * 1.2.0: where the automations card and the dashboard strategy find the list. It used to be
 * /local/supernotify/automations.json, i.e. a file under /config/www served without authentication
 * (hacs/default#11548): now tools/genera_vista_automazioni.py writes it outside www and a command_line
 * sensor exposes it in its attributes (`automations`, `generated`). Returns null when the sensor is
 * missing, unavailable or has no list.
 */
const SN_AUT_ENTITY = "sensor.supernotify_automations";
function snAutManifest(st) {
  const a = st && st.attributes;
  if (!a || !Array.isArray(a.automations)) return null;
  return { automations: a.automations, generated: a.generated };
}

class SupernotifyDashboardStrategy extends HTMLElement {
  static async generate(config, hass) {
    const cfg = config || {};
    const st = (hass && hass.states) || {};
    const T = SN_STRATEGY_TITLES[snLang(null, hass)] || SN_STRATEGY_TITLES.en;
    const admin = snAccess(hass).archive;
    const hide = new Set((cfg.hide || []).map(String));
    if (!admin) hide.add("archive"); // 1.4.0: no archive for anyone else, in Home either
    const extra = cfg.cards || {};
    const has = (re) => Object.keys(st).some((id) => re.test(id));
    // 1.2.0: the automations list comes from an entity (authenticated), not from a file under /local/
    const manEnt = (extra.automations && extra.automations.manifest_entity) || SN_AUT_ENTITY;
    const manifest = !hide.has("automations") && !!snAutManifest(st[manEnt]);
    const wanted = {
      transports: has(/^switch\.supernotify_transport_/),
      scenarios: has(/^switch\.supernotify_scenario_/),
      recipients: has(/^switch\.supernotify_recipient_/) || has(/^notify\.recipient_/),
      automations: manifest,
      appliances: false,
    };
    // 0.91.0: the appliances view only when Appliance Autonotify has an appliance
    if (!hide.has("appliances") && hass && hass.callWS) {
      wanted.appliances = snApplUsable(await snAppliances.read(hass)).length > 0;
    }
    const card = (kind, base) => {
      if (hide.has(kind) || wanted[kind] === false) return null;
      const cls = customElements.get(`supernotify-${kind}-card`);
      if (!cls) return null;
      let stub = {};
      try { stub = (cls.getStubConfig && cls.getStubConfig(hass)) || {}; } catch (e) { stub = {}; }
      if (kind === "bands" && !(extra.bands && extra.bands.bands) && !Object.keys(stub.bands || {}).length) return null;
      return { type: `custom:supernotify-${kind}-card`, ...stub, ...(base || {}), ...(extra[kind] || {}) };
    };
    const order = (Array.isArray(cfg.views) && cfg.views.length ? cfg.views : Object.keys(SN_STRATEGY_VIEWS)).map(String);
    // 0.87.0: with its own view the archive is not repeated in Home
    const ownArchive = order.includes("archive");
    const views = [];
    for (const key of order) {
      const v = SN_STRATEGY_VIEWS[key];
      if (!v || (v.admin && !admin)) continue;
      const sections = v.sections
        .map((kinds) => kinds
          .filter((k) => !(key === "home" && k === "archive" && ownArchive))
          .map((k) => card(k, v.defaults && v.defaults[k])).filter(Boolean))
        .filter((cards) => cards.length)
        .map((cards) => ({ type: "grid", cards }));
      if (!sections.length) continue;
      // one section = the full width
      if (sections.length === 1) sections[0].column_span = 2;
      const view = { title: T[key], path: key, type: "sections",
        max_columns: sections.length === 1 ? 2 : Math.min(v.cols, sections.length), sections };
      // 0.84.0: tab = icon + name (default), emoji + name, or name only
      const mode = String(cfg.tabs || "icons");
      const own = cfg.icons && cfg.icons[key] != null ? String(cfg.icons[key]).trim() : "";
      const mark = own || (mode === "emoji" ? SN_STRATEGY_EMOJI[key] : mode === "icons" ? v.icon : "");
      if (mark && /^[a-z]+:/i.test(mark)) {
        view.icon = mark; view.show_icon_and_title = true;
      } else if (mark) view.title = `${mark} ${view.title}`;
      // 0.72.0: SuperNotify's health as a badge on top of Home
      if (key === "home" && !hide.has("badge")) view.badges = [{ type: "custom:supernotify-status-badge", ...(extra.badge || {}) }];
      views.push(view);
    }
    return { title: cfg.title || T.title, views };
  }
}
if (!customElements.get("ll-strategy-dashboard-supernotify")) {
  customElements.define("ll-strategy-dashboard-supernotify", SupernotifyDashboardStrategy);
}
window.customStrategies = window.customStrategies || [];
if (!window.customStrategies.some((x) => x && x.type === "supernotify")) {
  window.customStrategies.push({
    type: "supernotify",
    strategyType: "dashboard",
    name: "SuperNotify",
    description: "Every SuperNotify card, in views built from what your installation has.",
    documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/dashboard.md",
  });
}

/**
 * 0.72.0: SuperNotify inside Home Assistant's own cards. Shared by the badge and the tile features.
 */
const SN_NATIVE_STR = {
  en: { all_good: "All good", paused: "Paused", resume: "Resume", test: "Send a test",
    sure: "Tap again to send", sent: "Sent", last: "Last", none: "No notification yet", ago: "ago",
    h: "h", err: "transports with errors", off: "channels off", ch_err: "channels failed" },
  it: { all_good: "Tutto ok", paused: "In pausa", resume: "Riprendi", test: "Manda una prova",
    sure: "Tocca di nuovo per inviare", sent: "Inviata", last: "Ultima", none: "Nessuna notifica ancora", ago: "fa",
    h: "h", err: "transport con errori", off: "canali spenti", ch_err: "canali falliti" },
};
function snNativeT(hass) {
  return SN_NATIVE_STR[snLang(null, hass)] || SN_NATIVE_STR.en;
}
/** The entity a card feature is on (context.entity_id: HA 2026.2 always sets it). */
function snFeatureEntity(el) {
  return (el.context && el.context.entity_id) || "";
}
/**
 * customCardFeatures.supported: HA 2026.2 still calls it with (stateObj) - only `isSupported`
 * gets (hass, context) - so both shapes are read.
 */
function snFeatureSupports(test) {
  return (a, b) => {
    const id = (b && b.entity_id) || (a && a.entity_id) || "";
    return test(String(id));
  };
}
const SN_CU_KEY = "supernotify-catchup-seen"; // 0.76.0: last OK on "while you were paused"
/** 0.74.0: supernotify.snooze is loaded (open to any user); false only while SuperNotify is not running. */
function snHasSnoozeAction(hass) {
  const svc = hass && hass.services && hass.services.supernotify;
  return !!(svc && svc.snooze);
}
/**
 * supernotify.snooze / silence / unsnooze (SuperNotify 2.13): `command` snooze | silence | resume
 * picks the action, then scope, name, person, minutes.
 */
async function snSnoozeCall(hass, data) {
  const d = { reason: "Dashboard" };
  for (const [k, v] of Object.entries(data || {})) if (v !== undefined && v !== null && v !== "") d[k] = v;
  if (d.command === "resume") delete d.reason;
  const service = d.command === "resume" ? "unsnooze" : d.command === "silence" ? "silence" : "snooze";
  delete d.command;
  if (service !== "snooze") delete d.minutes;
  return hass.callWS({ type: "call_service", domain: "supernotify", service, service_data: d, return_response: true });
}
/**
 * 0.80.0: what "pause this notification" can name an archived notification by - the entities
 * in its data (`entity_id`) and its camera. SuperNotify's tag snooze matches a notification on
 * these (Notification.snooze_tags), so a pause on the entity holds back every notification about it.
 */
function snPauseSubjects(doc) {
  if (!doc) return [];
  const ed = snIsObj(doc.extra_data) ? doc.extra_data : {};
  const raw = ed.entity_id;
  const ids = (Array.isArray(raw) ? raw : raw ? [raw] : []).map(String);
  const cam = snIsObj(doc.media) ? doc.media.camera_entity_id : null;
  if (cam) ids.push(String(cam));
  return [...new Set(ids.map((x) => x.trim()).filter((x) => /^[a-z0-9_]+\.[a-z0-9_]+$/i.test(x)))];
}
/**
 * 0.81.0: the automations and scripts that sent an archived notification - the logbook entries in
 * its context, as the why card reads them. Cached per notification; [] when unknown.
 * 1.0.0: one cache for the pause panel and the archive's "sent by": snSenderEvents keeps the logbook
 * entries (automation / script), snSenders gives their entity ids.
 */
const SN_SENDERS = new Map();
function snSenderEvents(hass, doc) {
  const ctx = (doc && snIsObj(doc.original_context)) ? doc.original_context : {};
  if (!hass || !hass.callWS || !ctx.id) return Promise.resolve([]);
  if (SN_SENDERS.has(doc.id)) return SN_SENDERS.get(doc.id);
  while (SN_SENDERS.size >= 60) SN_SENDERS.delete(SN_SENDERS.keys().next().value); // 1.0.0: bounded, like the details
  const t = Date.parse(doc.created || "") || Date.now();
  const p = hass.callWS({ type: "logbook/get_events", start_time: new Date(t - 120000).toISOString(),
    end_time: new Date(t + 5000).toISOString(), context_id: ctx.id })
    .then((ev) => (ev || []).filter((e) => /^(automation|script)\./.test(e.entity_id || "")))
    .catch(() => []);
  SN_SENDERS.set(doc.id, p);
  return p;
}
function snSenders(hass, doc) {
  return snSenderEvents(hass, doc).then((ev) => [...new Set(ev.map((e) => e.entity_id))]);
}
/** A name as SuperNotify's spoken_name() has it: case, underscores and extra spaces ignored. */
function snSpoken(name) {
  return snSquash(String(name || "").replace(/_/g, " ").toLowerCase());
}
/** The active tag pauses on this entity (from enquire_snoozes, see snLiveSnoozes). */
function snPausesOn(snoozes, entityId) {
  const want = snSpoken(entityId);
  return snLiveSnoozes(snoozes || []).filter((s) => String(s.target_type || "").toUpperCase() === "TAG"
    && typeof s.target === "string" && snSpoken(s.target) === want);
}
/** person.* linked to the logged-in user, or null. */
function snMyPerson(hass) {
  return snPersonOfUser(hass, hass && hass.user && hass.user.id);
}
/**
 * 1.0.0 (perf): person.* of a Home Assistant user, or null - the people listed once per states
 * object for the page instead of a scan of every entity at each look.
 */
const snPeopleW = new WeakMap();
function snPersonOfUser(hass, uid) {
  if (!uid || !hass || !hass.states) return null;
  const st = hass.states;
  const raw = snRawStates(st);
  let by = snPeopleW.get(raw);
  if (!by) {
    by = new Map();
    for (const e of Object.keys(raw)) {
      if (!e.startsWith("person.")) continue;
      const u = (raw[e].attributes || {}).user_id;
      if (u && !by.has(u)) by.set(u, e);
    }
    snPeopleW.set(raw, by);
  }
  const pid = by.get(uid) || null;
  if (st !== raw) { void st[SN_SCAN]; if (pid) void st[pid]; } // a tracked card depends on them, as before
  return pid;
}
/**
 * 0.74.0: delivery rows that count as "channels off". Once SuperNotify gives its switches the
 * `overridden` attribute, only the ones switched off by hand: a channel off in the YAML is meant
 * to be off. Before that, every channel off. DEFAULT_ ones and `ignore` are left out either way.
 */
function snChannelsOff(hass, rows, ignore) {
  const ign = ignore instanceof Set ? ignore : new Set((ignore || []).map((x) => String(x).toLowerCase()));
  const attrs = (d) => d.a || ((hass.states[d.id] || {}).attributes) || {};
  const known = rows.some((d) => "overridden" in attrs(d));
  return rows.filter((d) => {
    const off = d.state !== undefined ? d.state === "off" : !d.on;
    return off && !/^default_/i.test(d.name) && !ign.has(String(d.name).toLowerCase())
      && (!known || attrs(d).overridden === true);
  });
}
/** 0.75.0: the switch's `overridden` attribute - true/false, or null before SuperNotify had it. */
function snOverridden(a) {
  return a && typeof a.overridden === "boolean" ? a.overridden : null;
}
/** 0.75.0: the "changed by hand" tag for a row, or "" (raw: an HTML span, else plain text). */
function snHandTag(a, T, raw) {
  if (snOverridden(a) !== true) return "";
  return raw ? `<span class="tag" style="border-style:dashed;font-weight:600" title="${snEsc(T.hand_tip)}">✏️ ${snEsc(T.hand)}</span>` : `✏️ ${T.hand}`;
}
/** SuperNotify's health: [{k: crit|off|pause, n, text, title}] worst first, [] = all good. */
/**
 * 1.0.0: what is wrong with the channels (overview health strip and the badge / features): transports with
 * errors, channels whose last send failed (SuperNotify >= 2.14), channels switched off by hand among `offRows`
 * (rows of snEntityRows, or {id, name, state}: an unavailable switch is then not "off"; null: not looked at).
 * `ignore`: the channel names left out.
 */
function snHealthFacts(hass, ignore, offRows) {
  const ign = new Set((ignore || []).map((x) => String(x).toLowerCase()));
  const tr = snEntityRows(hass, "transport").filter((t) => {
    const st = hass.states[t.id];
    return st && st.state !== "unavailable" && +((st.attributes || {}).error_count || 0) > 0;
  });
  return { tr, chErr: snChannelsFailed(hass, ign), off: offRows ? snChannelsOff(hass, offRows, ign) : [] };
}
function snNativeHealth(hass, snoozes, opts) {
  opts = opts || {};
  const T = snNativeT(hass);
  const out = [];
  const { tr, chErr, off } = snHealthFacts(hass, opts.ignore, opts.channels_off !== false && snEntityRows(hass, "delivery"));
  if (tr.length) out.push({ k: "crit", n: tr.length, text: `${tr.length} ${T.err}`,
    title: tr.map((t) => (t.a.last_error_message ? `${t.name}: ${t.a.last_error_message}` : t.name)).join(" · ") });
  // 0.89.0: channels whose last send failed (SuperNotify >= 2.14)
  if (chErr.length) out.push({ k: "crit", n: chErr.length, text: `${chErr.length} ${T.ch_err || T.err}`,
    title: chErr.map((d) => snDeliveryAlias(hass, d.name) || d.name).join(", ") });
  if (off.length) out.push({ k: "off", n: off.length, text: `${off.length} ${T.off}`,
    title: off.map((d) => snDeliveryAlias(hass, d.name) || d.name).join(", ") });
  const live = snLiveSnoozes(snoozes || []);
  if (live.length) {
    out.push({ k: "pause", n: live.length, text: snPauseText(hass, live, T),
      title: snSnoozeLabels(hass, live, snT({}, hass), 4) });
  }
  return out;
}
/** "Paused until 18:30" for live pauses (snLiveSnoozes), as in snNativeHealth. */
function snPauseText(hass, live, T) {
  const end = live.map((x) => x._end).filter(Boolean).sort((a, b) => b - a)[0];
  const hm = end ? snSnzUntil(end, hass) : "";
  return hm ? `${T.paused} ${T.until} ${hm}` : T.paused;
}
/** 1.0.0: supernotify.clear_snoozes - every pause ends (one copy for the tile, the panel, the overview, the feature). */
function snClearSnoozes(hass) {
  return hass.callWS({ type: "call_service", domain: "supernotify", service: "clear_snoozes", service_data: {}, return_response: true });
}

/** 1.0.0: the supernotify.unsnooze data that ends this pause (snSnoozeCall with command resume). */
function snResumeData(s) {
  const scope = String(s.target_type || "NONCRITICAL").toLowerCase();
  const data = { command: "resume", scope };
  if (!["noncritical", "everything"].includes(scope)) data.name = Array.isArray(s.target) ? s.target.join("_") : (s.target || "");
  if (String(s.recipient_type || "").toUpperCase() === "USER" && s.recipient) data.person = s.recipient;
  return data;
}

/** 1.0.0: a message through one SuperNotify channel only (the announce channel). */
function snAnnounce(hass, delivery, message) {
  return hass.callService("notify", "supernotify", { message, data: { delivery_selection: "fixed", delivery: { [delivery]: {} } } });
}

/** 1.0.0: an administrator - or a user Home Assistant does not say is not one (no user object). */
function snRealAdmin(hass) {
  return !hass || !hass.user || hass.user.is_admin !== false;
}

/**
 * View as user: an administrator sees every card as a user who is not one would, in this browser only
 * (localStorage). While it is on snIsAdmin answers no, so snAccess, snWS and every card follow. It only
 * takes away: for a user who is not an administrator nothing changes, whatever the browser keeps.
 */
const SN_VAU_KEY = "supernotify-view-as-user";
const snVau = {
  v: null,
  on() {
    if (this.v === null) {
      try { this.v = window.localStorage.getItem(SN_VAU_KEY) === "1"; } catch (e) { this.v = false; }
    }
    return this.v;
  },
  set(on) {
    this.v = !!on;
    try {
      if (on) window.localStorage.setItem(SN_VAU_KEY, "1"); else window.localStorage.removeItem(SN_VAU_KEY);
    } catch (e) { /* private mode: for this page only */ }
    snVauRedraw();
  },
};
try {
  // another tab of this browser switched it
  window.addEventListener("storage", (e) => { if (e.key === SN_VAU_KEY) { snVau.v = null; snVauRedraw(); } });
} catch (e) { /* no window */ }

/** Every card on the page draws again, as the user it now is (and what it read is read again). */
function snVauRedraw() {
  for (const ref of snCards) {
    const c = ref.deref();
    if (!c) { snCards.delete(ref); continue; }
    c._rendered = false;
    c._rowsHtml = null;
    const h = c._snRaw || snDash.hass;
    if (h) c.hass = h;
  }
  snEnquireBust(0);
}

/** The administrator of the cards: a real one, not viewing them as a user. */
function snIsAdmin(hass) {
  return snRealAdmin(hass) && !snVau.on();
}

/** View as user: the chip at the top of every card while it is on, with the way back. */
function snVauMark(card) {
  const root = card.shadowRoot;
  if (!root) return;
  const have = root.querySelector(".sn-vau");
  const hc = root.querySelector("ha-card");
  if (!(snVau.on() && snRealAdmin(card._hass) && hc)) { if (have) have.remove(); return; }
  if (have && have.parentNode === hc) return;
  if (have) have.remove();
  const T = snT(card._config, card._hass);
  const el = document.createElement("div");
  el.className = "sn-vau";
  el.setAttribute("role", "status");
  el.style.cssText = "display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0 0 10px;padding:6px 8px 6px 12px;"
    + "border-radius:999px;background:#fdf1e3;color:#5c3200;border:1px solid #f0c48a;font-size:12.5px;font-weight:700";
  el.innerHTML = `<span style="flex:1;min-width:0">👤 ${snEsc(T.vau_chip)}</span>`
    + `<button type="button" style="font:inherit;font-size:12px;font-weight:700;cursor:pointer;border-radius:999px;`
    + `border:1px solid #a04f00;background:#fff;color:#5c3200;padding:4px 12px;min-height:30px">${snEsc(T.vau_off)}</button>`;
  el.querySelector("button").onclick = () => snVau.set(false);
  hc.insertBefore(el, hc.firstChild);
}

/**
 * 1.4.0: SuperNotify's actions for administrators only (async_register_admin_service): what notifications
 * said, the configuration, and what deletes or resets. Home Assistant refuses them to anyone else.
 */
const SN_ADMIN_ACTIONS = new Set(["enquire_archive", "enquire_last_notification", "enquire_configuration",
  "clear_snoozes", "purge_archive", "purge_media", "reset_overrides", "reload"]);

/**
 * 1.4.0: the one place that decides what this user may see and do; every card asks here. An administrator
 * has it all. Anyone else: no archive, no last notification, no configuration, no cleanup, no live event and
 * no repairs; resuming every pause goes through supernotify.unsnooze one pause at a time (`resume_all`) and
 * putting the overrides back through SuperNotify's button (`reset`, its entity id, or "").
 */
function snAccess(hass) {
  const admin = snIsAdmin(hass);
  const svc = (hass && hass.services && hass.services.supernotify) || {};
  return {
    admin, archive: admin, last: admin, config: admin, purge: admin, live: admin, repairs: admin,
    resume_all: admin || !!(svc.unsnooze && svc.enquire_snoozes),
    reset: admin ? "action" : snResetButton(hass),
  };
}

/** 1.4.0: SuperNotify's "Reset overrides" button (any user may press it), or "". */
function snResetButton(hass) {
  const st = (hass && hass.states) || {};
  const ents = (hass && hass.entities) || {};
  const id = Object.keys(ents).find((e) => /^button\./.test(e) && ents[e] && ents[e].platform === "supernotify"
    && /reset/.test(String(ents[e].translation_key || e))) || "button.supernotify_reset_overrides";
  return st[id] ? id : "";
}

/**
 * 1.4.0: every pause ends. An administrator: supernotify.clear_snoozes. Anyone else: the pauses in force
 * (enquire_snoozes, open to any user) that are for everyone or for their own person - not another person's -
 * each ended with supernotify.unsnooze. Gives how many ended.
 */
async function snResumeAll(hass) {
  if (snIsAdmin(hass)) {
    const r = await snClearSnoozes(hass);
    return +((r && r.response && r.response.cleared) ?? (r && r.cleared)) || 0;
  }
  const r = await snWS(hass, { type: "call_service", domain: "supernotify", service: "enquire_snoozes",
    service_data: {}, return_response: true });
  const me = hass.user && hass.user.id;
  const mine = (s) => String(s.recipient_type || "").toUpperCase() !== "USER"
    || !!(s.recipient && hass.states[s.recipient] && (hass.states[s.recipient].attributes || {}).user_id === me);
  const live = snLiveSnoozes((r && r.response && r.response.snoozes) || []).filter(mine);
  const done = await Promise.allSettled(live.map((x) => snSnoozeCall(hass, snResumeData(x))));
  const bad = done.find((x) => x.status === "rejected");
  if (bad && !done.some((x) => x.status === "fulfilled")) throw bad.reason;
  return done.filter((x) => x.status === "fulfilled").length;
}

/**
 * 1.4.0: back to the configuration. An administrator: supernotify.reset_overrides (`kind` = one kind, with
 * what was put back). Anyone else: SuperNotify's button, everything at once - gives null (no details).
 */
async function snResetOverrides(hass, kind) {
  if (snIsAdmin(hass)) {
    const r = await snWS(hass, { type: "call_service", domain: "supernotify", service: "reset_overrides",
      service_data: kind ? { kind } : {}, return_response: true });
    return (r && r.response) || {};
  }
  const id = snResetButton(hass);
  if (!id) throw { code: "unauthorized", message: "admin" };
  await hass.callService("button", "press", { entity_id: id });
  return null;
}

/** Pause for everyone (non-critical, supernotify.snooze: any user) or resume, as the control card does. */
async function snNativePause(hass, minutes) {
  if (minutes) {
    await snSnoozeCall(hass, { command: "snooze", scope: "noncritical", minutes });
  } else {
    await snResumeAll(hass);
  }
  snEnquireBust(800);
}
const SN_NATIVE_CSS = `:host { display: block; }
  .row { display: flex; gap: 8px; height: var(--feature-height, 42px); align-items: stretch; }
  button { flex: 1 1 0; min-width: 0; border: 0; cursor: pointer; font: inherit; font-size: 13px; font-weight: 600;
    border-radius: var(--feature-border-radius, 12px); padding: 0 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    color: var(--primary-text-color); background: var(--secondary-background-color, rgba(127,127,127,.15)); }
  button.on { background: var(--state-icon-color, var(--primary-color)); color: var(--text-primary-color, #fff); }
  button.arm { background: var(--warning-color, #e3a008); color: #fff; }
  button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .txt { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--secondary-text-color);
    height: var(--feature-height, 42px); overflow: hidden; white-space: nowrap; }
  .txt b { color: var(--primary-text-color); font-weight: 600; overflow: hidden; text-overflow: ellipsis; }`;

// 1.0.0 (perf): SuperNotify's own entity ids, once per states object (every badge used to list them)
const snSnIdsW = new WeakMap();
function snSupernotifyIds(states) {
  let ids = snSnIdsW.get(states);
  if (!ids) { ids = Object.keys(states).filter((id) => id.includes(".supernotify")); snSnIdsW.set(states, ids); }
  return ids;
}

/** Badge: SuperNotify's health in one pill, for any view. */
class SupernotifyStatusBadge extends HTMLElement {
  setConfig(config) { this._config = { ...(config || {}) }; }
  set hass(hass) {
    // 0.92.0 (perf): the badge reads only SuperNotify's own entities - a new states object where
    // none of them changed (and the entity count is the same) is not worth working the health out again
    const prev = this._hass;
    this._hass = hass;
    const now = Date.now();
    if (!this._at || now - this._at > 60000) {
      this._at = now;
      snEnquire(hass, "enquire_snoozes").then((r) => { this._snz = ((r && r.response) || {}).snoozes || []; this._draw(); }).catch(() => {});
    }
    if (prev && hass && prev.states && hass.states && prev.language === hass.language && this._snIds &&
        snCount(prev.states) === snCount(hass.states) && this._snIds.every((id) => prev.states[id] === hass.states[id])) return;
    if (hass && hass.states) this._snIds = snSupernotifyIds(hass.states);
    this._draw();
  }
  connectedCallback() {
    this._onRefresh = this._onRefresh || (() => { this._at = 0; if (this._hass) this.hass = this._hass; });
    window.addEventListener("supernotify-refresh", this._onRefresh);
  }
  disconnectedCallback() { window.removeEventListener("supernotify-refresh", this._onRefresh); }
  _draw() {
    if (!this._hass) return;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const T = snNativeT(this._hass);
    const h = snNativeHealth(this._hass, this._snz, this._config);
    const top = h[0];
    const icon = !top ? "mdi:bell-check" : top.k === "crit" ? "mdi:bell-alert" : top.k === "off" ? "mdi:bell-off" : "mdi:bell-sleep";
    const color = !top ? "var(--success-color, #43a047)" : top.k === "crit" ? "var(--error-color, #db4437)"
      : top.k === "off" ? "var(--secondary-text-color, #727272)" : "var(--info-color, #039be5)";
    const text = !top ? T.all_good : top.text + (h.length > 1 ? ` +${h.length - 1}` : "");
    const title = h.length ? h.map((x) => `${x.text}${x.title ? ": " + x.title : ""}`).join("\n") : T.all_good;
    const key = icon + text + title;
    if (key === this._key) return;
    this._key = key;
    const label = this._config.name || "SuperNotify";
    this.shadowRoot.innerHTML = `<style>
      :host { display: inline-block; }
      .b { display: inline-flex; align-items: center; gap: 8px; height: var(--ha-badge-size, 36px); box-sizing: border-box;
        padding: 0 12px 0 8px; border-radius: var(--ha-badge-border-radius, 18px); cursor: pointer;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        -webkit-backdrop-filter: var(--ha-card-backdrop-filter, none); backdrop-filter: var(--ha-card-backdrop-filter, none); }
      .b:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
      ha-icon { --mdc-icon-size: 18px; color: ${color}; }
      .i { display: flex; flex-direction: column; line-height: 1.15; }
      .l { font-size: 10px; font-weight: 500; color: var(--secondary-text-color); }
      .c { font-size: 12px; font-weight: 500; color: var(--primary-text-color); white-space: nowrap; }
    </style><div class="b" role="button" tabindex="0" title="${snEsc(title)}" aria-label="${snEsc(label + ": " + text)}">
      <ha-icon icon="${icon}"></ha-icon><span class="i">${this._config.show_name === false ? "" : `<span class="l">${snEsc(label)}</span>`}
      <span class="c">${snEsc(text)}</span></span></div>`;
    const b = this.shadowRoot.querySelector(".b");
    const go = () => {
      if (this._config.navigation_path) snNavigate(this._config.navigation_path);
      else this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true,
        detail: { entityId: this._config.entity || "sensor.supernotify_notifications" } }));
    };
    b.onclick = go;
    b.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } };
  }
}
if (!customElements.get("supernotify-status-badge")) customElements.define("supernotify-status-badge", SupernotifyStatusBadge);
window.customBadges = window.customBadges || [];
if (!window.customBadges.some((x) => x && x.type === "supernotify-status-badge")) {
  window.customBadges.push({ type: "supernotify-status-badge", name: "SuperNotify status", preview: true,
    description: "SuperNotify's health in one badge: transports with errors, channels off, pauses, else all good.",
    documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/native.md" });
}

/** Base for the tile features: hass, entity from either feature API, config. */
class SnFeature extends HTMLElement {
  static getStubConfig() { return { type: this.featureType }; }
  setConfig(config) { if (!config) throw new Error("Invalid configuration"); this._config = config; }
  // 1.0.0 (perf): HA sets hass, context and stateObj together - one draw for the three
  set hass(hass) { this._hass = hass; this._queueDraw(); }
  get hass() { return this._hass; }
  set context(c) { this._context = c; this._queueDraw(); }
  get context() { return this._context; }
  set stateObj(s) { this._stateObj = s; this._queueDraw(); }
  get stateObj() { return this._stateObj; }
  _queueDraw() {
    if (this._drawQ) return;
    this._drawQ = true;
    queueMicrotask(() => { this._drawQ = false; this._draw(); });
  }
  _root() { if (!this.shadowRoot) this.attachShadow({ mode: "open" }); return this.shadowRoot; }
}

/** Tile feature: pause (non-critical, everyone) for 30 min / 1 h / 2 h, Resume while paused. */
class SupernotifyPauseFeature extends SnFeature {
  static get featureType() { return "custom:supernotify-pause"; }
  _draw() {
    const hass = this._hass;
    if (!hass) return;
    const now = Date.now();
    if (!this._at || now - this._at > 60000) {
      this._at = now;
      snEnquire(hass, "enquire_snoozes").then((r) => { this._snz = ((r && r.response) || {}).snoozes || []; this._paint(); }).catch(() => {});
    }
    this._paint();
  }
  _paint() {
    const hass = this._hass;
    if (!hass) return;
    const T = snNativeT(hass);
    const mins = (this._config && this._config.minutes) || [30, 60, 120];
    const live = snLiveSnoozes(this._snz || []);
    const lbl = (m) => (m % 60 === 0 ? `${m / 60} ${T.h}` : `${m} ${T.min}`);
    const html = live.length
      ? `<button class="on" data-m="0">${snEsc(T.resume)} · ${snEsc(snPauseText(hass, live, T))}</button>`
      : mins.map((m) => `<button data-m="${+m}" aria-label="${snEsc(T.paused + " " + lbl(+m))}">${snEsc(lbl(+m))}</button>`).join("");
    if (html === this._html) return;
    this._html = html;
    const root = this._root();
    root.innerHTML = `<style>${SN_NATIVE_CSS}</style><div class="row">${html}</div>`;
    root.querySelectorAll("button").forEach((b) => {
      b.onclick = async (e) => {
        e.stopPropagation();
        b.disabled = true;
        try { await snNativePause(hass, +b.dataset.m); } catch (err) { b.textContent = "✖"; }
        this._at = 0;
        setTimeout(() => this._draw(), 900);
      };
    });
  }
}

/** Tile feature on notify.recipient_<name>: a test through the whole pipeline, two taps. */
class SupernotifyTestFeature extends SnFeature {
  static get featureType() { return "custom:supernotify-test"; }
  _draw() {
    const hass = this._hass;
    const id = snFeatureEntity(this);
    if (!hass || !id) return;
    const T = snNativeT(hass);
    const txt = this._state === "sent" ? `✔ ${T.sent}` : this._state === "arm" ? T.sure : T.test;
    const html = `<button class="${this._state === "arm" ? "arm" : ""}">${snEsc(txt)}</button>`;
    if (html === this._html) return;
    this._html = html;
    const root = this._root();
    root.innerHTML = `<style>${SN_NATIVE_CSS}</style><div class="row">${html}</div>`;
    root.querySelector("button").onclick = (e) => {
      e.stopPropagation();
      clearTimeout(this._t);
      if (this._state !== "arm") {
        this._state = "arm";
        this._t = setTimeout(() => { this._state = null; this._draw(); }, 4000);
        this._draw();
        return;
      }
      const T2 = snT({}, hass);
      const d = new Date();
      hass.callService("notify", "send_message", { entity_id: id, title: T2.rc_test_title,
        message: `${T2.rc_test_msg} ${snHm(d)}` })
        .then(() => { this._state = "sent"; this._draw(); this._t = setTimeout(() => { this._state = null; this._draw(); }, 4000); })
        .catch(() => { this._state = null; this._draw(); });
      snEnquireBust(1500);
    };
  }
}

/** Tile feature on the counter: title and age of the last notification. */
class SupernotifyLastFeature extends SnFeature {
  static get featureType() { return "custom:supernotify-last"; }
  _draw() {
    const hass = this._hass;
    if (!hass) return;
    const cnt = hass.states["sensor.supernotify_notifications"];
    const mark = cnt ? cnt.last_changed : "";
    if (!snAccess(hass).last) { this._last = null; this._paint(); return; } // 1.4.0
    if (mark !== this._mark || !this._at || Date.now() - this._at > 60000) {
      this._mark = mark;
      this._at = Date.now();
      snEnquire(hass, "enquire_last_notification").then((r) => { this._last = (r && r.response) || null; this._paint(); }).catch(() => {});
    }
    this._paint();
  }
  _paint() {
    const hass = this._hass;
    if (!hass) return;
    const T = snNativeT(hass);
    const n = this._last && Object.keys(this._last).length ? this._last : null;
    let html;
    if (!snAccess(hass).last) html = `<span>${snEsc(T.last)}: 🔒 ${snEsc(snT({}, hass).adm_only)}</span>`;
    else if (!n) html = `<span>${snEsc(T.none)}</span>`;
    else {
      const title = snNotifTitle(n) || String(n.message || "").slice(0, 80);
      const t = n.created ? new Date(n.created) : null;
      const m = t && !isNaN(t) ? Math.max(0, Math.round((Date.now() - t) / 60000)) : null;
      const age = m == null ? "" : m < 60 ? `${m} ${T.min} ${T.ago}` : `${Math.round(m / 60)} ${T.h} ${T.ago}`;
      html = `<span>${snEsc(T.last)}:</span> <b>${snEsc(snTitleShow(title))}</b>${age ? ` <span>· ${snEsc(age)}</span>` : ""}`;
    }
    if (html === this._html) return;
    this._html = html;
    const root = this._root();
    root.innerHTML = `<style>${SN_NATIVE_CSS}</style><div class="txt">${html}</div>`;
  }
}

for (const [tag, cls] of [["supernotify-pause", SupernotifyPauseFeature], ["supernotify-test", SupernotifyTestFeature],
  ["supernotify-last", SupernotifyLastFeature]]) {
  if (!customElements.get(tag)) customElements.define(tag, cls);
}
window.customCardFeatures = window.customCardFeatures || [];
for (const x of [
  { type: "supernotify-pause", name: "SuperNotify pause", supported: snFeatureSupports((id) => id === "sensor.supernotify_notifications"), configurable: false },
  { type: "supernotify-last", name: "SuperNotify last notification", supported: snFeatureSupports((id) => id === "sensor.supernotify_notifications"), configurable: false },
  { type: "supernotify-test", name: "SuperNotify test", supported: snFeatureSupports((id) => /^notify\.recipient_/.test(id)), configurable: false },
]) {
  if (!window.customCardFeatures.some((y) => y && y.type === x.type)) window.customCardFeatures.push(x);
}

function snDryCss(p) {
  return `.dryBox { margin-top: 14px; border: 1.5px solid ${p.line}; border-radius: 12px;
          padding: 10px 12px; background: ${p.soft}; font-size: 12.5px; }
        .dryBox h4 { margin: 0 0 8px; font-size: 12px; letter-spacing: .05em;
             text-transform: uppercase; color: ${p.muted}; }
        .dRow { display: flex; flex-wrap: wrap; column-gap: 8px; align-items: baseline; padding: 5px 0;
          border-top: 1px solid ${p.line}; }
        .dHead { font-weight: 650; margin-bottom: 6px; }
        .dErr { color: ${p.crit || "#e23c3c"}; } .dWarnI { color: ${p.warn}; }
        .dRow:first-of-type { border-top: 0; }
        .dName { font-weight: 750; min-width: 130px; }
        .dOk { color: ${p.ok}; } .dNo { color: ${p.muted}; }
        .dMeta { margin-top: 8px; color: ${p.muted}; font-size: 11.5px; }
        .dWarn { color: ${p.warn}; font-weight: 700; margin-bottom: 6px; }
        .dryBox pre { white-space: pre-wrap; font-size: 11px; max-height: 240px; overflow: auto; }`;
}

// The notification as SuperNotify would send it (dry run response, archive format) - composer, simulator.
function snDryHtml(hass, T, doc, noDupeCheck) {
  const esc = snEsc;
  const n = snIsObj(doc) && (doc.deliveries || doc.outcome || doc.id) ? snArchiveDetail(doc) : null;
  if (!n) return `<h4>🔍 ${T.dry_title}</h4><div class="dNo">${T.dry_empty}</div>`;
  const chan = (name) => {
    const alias = snDeliveryAlias(hass, name);
    return alias && !snSame(alias, name) ? `${esc(alias)} <span class="dNo">${snTech(name, alias)}</span>` : esc(alias || name);
  };
  const reason = (code) => {
    const k = String(code || "").toUpperCase();
    return esc((T.dry_reasons && T.dry_reasons[k]) || code || "?");
  };
  const short = (v) => String(v).replace(/^(mobile_app_|person\.|media_player\.|notify\.)/, "");
  const tgText = (tg) => {
    const vals = Object.values(tg || {}).flat();
    if (!vals.length) return "";
    return snJoinMax(vals.map((v) => esc(snFname(hass, v, short(v)))), 3);
  };
  const order = { ok: 0, err: 1, supp: 2, skip: 3 };
  const dl = [...(n.dl || [])].sort((a, b) => (order[a.r] ?? 4) - (order[b.r] ?? 4) || a.n.localeCompare(b.n));
  const going = dl.filter((d) => d.r === "ok").length;
  let h = `<h4>🔍 ${T.dry_title}</h4>`;
  h += `<div class="dHead">${going ? `✔ <b>${going}</b> ${T.dry_would_n}` : `⛔ ${T.dry_nothing}`}` +
    `${n.mi ? ` · <span class="dWarnI">⚠ <b>${esc(n.mi)}</b> ${T.missed_n}</span>` : ""}</div>`;
  if (n.o === "dupe" || dl.some((d) => d.why === "DUPE")) h += `<div class="dWarn">♻ ${T.dry_dupe}</div>`;
  if (!dl.length) h += `<div class="dNo">${T.dry_none}</div>`;
  for (const d of dl) {
    if (d.r === "ok") {
      const tg = tgText(d.tg);
      h += `<div class="dRow"><span class="dName dOk">✔ ${chan(d.n)}</span><span>${tg || T.dry_nobody}</span></div>`;
    } else if (d.r === "err") {
      h += `<div class="dRow"><span class="dName dErr">✖ ${chan(d.n)}</span><span class="dErr">${esc((d.err || [])[0] || T.dry_err)}</span></div>`;
    } else {
      h += `<div class="dRow"><span class="dName dNo">⊘ ${chan(d.n)}</span><span class="dNo">${reason(d.why)}</span></div>`;
    }
  }
  const meta = [];
  meta.push(`${T.dry_prio}: ${esc(T["prio_" + n.p] || n.p || "medium")}`);
  const scen = (n.sc && (n.sc.sel || n.sc.on)) || [];
  if (scen.length) meta.push(`${T.dry_scen}: ${esc(scen.map((x) => snScenarioName(hass, x)).join(", "))}`);
  if (n.occ && n.occ.home && n.occ.home.length)
    meta.push(`${T.dry_home}: ${esc(n.occ.home.map((p) => snFname(hass, p, short(p))).join(", "))}`);
  h += `<div class="dMeta">${meta.join(" · ")}</div>`;
  if (noDupeCheck) h += `<div class="dMeta">ℹ️ ${T.dry_no_dupe}</div>`;
  h += `<details class="dMeta"><summary>${T.dry_raw}</summary><pre>${esc(JSON.stringify(doc, null, 2))}</pre></details>`;
  return h;
}

/* ── 0.66.0: dry runs from any card (`dry_run: false` in a card's config turns them off) ── */
function snDryAvailable(hass, config) {
  if (config && config.dry_run === false) return false;
  const svc = hass && hass.services && hass.services.supernotify;
  return !!(svc && svc.notify);
}

/**
 * supernotify.notify with dry_run: simulate (nothing is sent) -> the notification. 1.0.0: the one copy for every
 * card, with a 30 s limit (snWS). No duplicate check (force_resend) unless `opts.dupeCheck`; priority medium
 * unless the data says otherwise or `opts.prio === null` (the composer sends its own payload as it is).
 */
async function snDryRun(hass, data, opts = {}) {
  const sd = { ...(opts.prio === null ? {} : { priority: "medium" }), ...data, dry_run: "simulate" };
  if (!opts.dupeCheck) sd.force_resend = true;
  const r = await snWS(hass, { type: "call_service", domain: "supernotify", service: "notify", service_data: sd, return_response: true }, 30000);
  return (r && r.response) || {};
}

/** Channels a dry run would send through. */
function snDrySending(doc) {
  const out = new Set();
  for (const [name, res] of Object.entries((doc && doc.deliveries) || {})) {
    if (res && Array.isArray(res.success) && res.success.length) out.add(name);
  }
  return out;
}

/** One condition of a scenario, in words. */
function snCondText(hass, c, T) {
  if (!c || typeof c !== "object") return String(c);
  const name = (id) => snFname(hass, id, String(id));
  const ents = [].concat(c.entity_id || []).map(name).join(", ");
  const t = c.condition;
  if (t === "state") return T.c_state.replace("{e}", ents).replace("{s}", [].concat(c.state).join(T.c_or_join));
  if (t === "numeric_state") return [T.c_numeric.replace("{e}", ents), c.above != null ? `${T.c_above} ${c.above}` : "", c.below != null ? `${T.c_below} ${c.below}` : ""].filter(Boolean).join(" ");
  // 0.78.0: after/before can be an input_datetime or a time sensor - its name, not the entity id
  const hm = (v) => (/^(input_datetime|sensor)\./.test(String(v)) ? name(v) : String(v).replace(/^(\d{1,2}:\d{2}):00$/, "$1"));
  if (t === "time") return [T.c_time, c.after ? `${T.c_after} ${hm(c.after)}` : "", c.before ? `${T.c_before} ${hm(c.before)}` : "", c.weekday ? [].concat(c.weekday).join(", ") : ""].filter(Boolean).join(" ");
  if (t === "template") return T.c_template;
  if (t === "and" || t === "or" || t === "not") return T["c_" + t];
  return String(t || "?");
}

/* ── 0.78.0: what a scenario does and why, without a tap ── */

/**
 * A template rendered by Home Assistant (WS render_template, first result, then unsubscribed).
 * Returns the last value (undefined until the first answer) and asks again at most once a minute;
 * onDone runs when a new value arrives so the card can redraw.
 */
const snTplCache = new Map();
function snTpl(hass, tpl, onDone) {
  const k = String(tpl);
  let e = snTplCache.get(k);
  if (!e) { e = { v: undefined, t: 0, busy: false }; snTplCache.set(k, e); }
  const conn = hass && hass.connection;
  if (!e.busy && Date.now() - e.t > 60000 && conn && conn.subscribeMessage) {
    e.busy = true; e.t = Date.now();
    let unsub = null, done = false;
    const finish = (v) => {
      if (done) return;
      done = true; e.busy = false;
      if (unsub) { try { unsub(); } catch (x) { /* already gone */ } }
      if (v !== undefined && v !== e.v) { e.v = v; if (onDone) onDone(); }
    };
    try {
      conn.subscribeMessage((m) => finish(m ? m.result : undefined), { type: "render_template", template: k, strict: false })
        .then((u) => { if (done) { try { u(); } catch (x) { /* gone */ } } else unsub = u; })
        .catch(() => finish(undefined));
    } catch (x) { finish(undefined); }
    setTimeout(() => finish(undefined), 10000);
  }
  return e.v;
}

/** enquire_active_scenarios with trace: true, shared by the cards: one read every 30 s. */
const snTrace = { map: null, t: 0, busy: false };
function snTraceEnsure(hass, onDone) {
  if (!hass || !hass.callWS || snTrace.busy || Date.now() - snTrace.t < 30000) return snTrace.map;
  const svc = hass.services && hass.services.supernotify;
  if (svc && !svc.enquire_active_scenarios) return snTrace.map;
  snTrace.busy = true; snTrace.t = Date.now();
  snEnquire(hass, "enquire_active_scenarios", { trace: true }).then((r) => {
    const t = (r && r.response && r.response.trace) || [];
    const map = {};
    for (const list of [t[0] || [], t[1] || []]) for (const sc of list) if (sc && sc.name) map[sc.name] = sc;
    snTrace.map = map;
    if (onDone) onDone();
  }).catch(() => { snTrace.map = snTrace.map || {}; }).finally(() => { snTrace.busy = false; });
  return snTrace.map;
}

/**
 * What a scenario does to each channel it names: off, the volume it sets (templates rendered now),
 * other options, other targets. For an active scenario also who undoes it: another active scenario
 * turning the same channel off (in SuperNotify the "off" wins) or the channel's own switch off.
 */
function snScenarioEffects(hass, a, name, activeNames, onDone) {
  const out = [];
  const dels = a && a.delivery && typeof a.delivery === "object" ? Object.entries(a.delivery) : [];
  for (const [d, dc0] of dels) {
    const c = dc0 || {};
    const e = { d, alias: snDeliveryAlias(hass, d) || d, off: c.enabled === false, vol: null, volTpl: false,
      extra: [], target: !!(c.target && [].concat(c.target).length), by: [], chanOff: false };
    const data = c.data && typeof c.data === "object" ? c.data : {};
    for (const [k, v] of Object.entries(data)) {
      if (/^volume(_level)?$/.test(k)) {
        let x = v;
        if (typeof v === "string" && v.includes("{")) { e.volTpl = true; x = snTpl(hass, v, onDone); }
        const n = typeof x === "number" ? x : parseFloat(x);
        if (Number.isFinite(n)) e.vol = Math.round(n <= 1 ? n * 100 : n);
      } else e.extra.push(k);
    }
    if (!e.off && activeNames && activeNames.includes(name)) {
      const sw = hass.states[`switch.supernotify_delivery_${d}`];
      if (sw && sw.state === "off") e.chanOff = true;
      for (const o of activeNames) {
        if (o === name) continue;
        const st = hass.states[`switch.supernotify_scenario_${o}`] || hass.states[`binary_sensor.supernotify_scenario_${o}`];
        const od = st && st.attributes && st.attributes.delivery && st.attributes.delivery[d];
        if (od && od.enabled === false) e.by.push(o);
      }
    }
    out.push(e);
  }
  return out;
}

/** One channel chip of a scenario (scenarios card). */
function snEffectChip(hass, e, T) {
  const esc = snEsc;
  const warn = e.by.length || e.chanOff;
  const why = [];
  let cls = "on", txt;
  if (e.off) { cls = "off"; txt = `✕ ${esc(e.alias)}`; why.push(T.sc_eff_off.replace("{d}", e.alias)); }
  else {
    if (e.vol === 0) { cls = "mod"; txt = `🔇 ${esc(e.alias)} · ${esc(T.sc_muted)}`; }
    else if (e.vol !== null) { cls = "mod"; txt = `🔉 ${esc(e.alias)} · ${esc(T.sc_vol)} ${e.vol}%`; }
    else if (e.volTpl) { cls = "mod"; txt = `🔉 ${esc(e.alias)} · ${esc(T.sc_vol)} …`; }
    else txt = `✓ ${esc(e.alias)}`;
    why.push(T.sc_eff_on.replace("{d}", e.alias));
    if (e.extra.length) { txt += " · ⚙"; why.push(T.sc_opts.replace("{k}", e.extra.join(", "))); }
    if (e.target) { txt += " · 🎯"; why.push(T.sc_tgt); }
  }
  if (e.by.length) why.push(T.sc_by.replace("{d}", e.alias).replace("{s}", e.by.map((x) => snScenarioName(hass, x)).join(", ")));
  if (e.chanOff) why.push(T.sc_chan_off.replace("{d}", e.alias));
  return `<span class="tag ${warn ? "warn" : cls}" title="${esc(e.d + " — " + why.join("; "))}">${warn ? "⚠ " : ""}${txt}</span>`;
}

/** Short summary of what an active scenario silences or turns down, for a chip. */
function snEffectShort(effects) {
  const bits = [];
  for (const e of effects) {
    if (e.off) bits.push(`✕ ${e.alias}`);
    else if (e.vol === 0) bits.push(`🔇 ${e.alias}`);
    else if (e.vol !== null) bits.push(`🔉 ${e.alias} ${e.vol}%`);
  }
  return snJoinMax(bits, 3);
}

/** 1.0.0: the last result at a trace path ({result, state...}) of a scenario's trace, or null. */
function snTraceResult(sc, path) {
  const v = ((sc.trace && sc.trace.trace) || {})[path];
  const last = Array.isArray(v) && v.length ? v[v.length - 1] : null;
  return last && last.result ? last.result : null;
}
/** 1.0.0: a scenario's conditions as a list. */
function snConds(sc) {
  return Array.isArray(sc.conditions) ? sc.conditions : sc.conditions ? [sc.conditions] : [];
}

/** The conditions of a scenario with their result now, on one line (null until the trace is read). */
function snScenarioCondLine(hass, T, sc) {
  if (!sc) return null;
  const res = (p) => { const r = snTraceResult(sc, p); return r ? r.result : undefined; };
  const conds = snConds(sc);
  if (!conds.length) return { text: T.sc_no_cond, parts: [] };
  // and/or/not spelled out, nested ones in brackets ("at least one of these: A or (all of these: B, C)")
  const full = (c, depth) => {
    const t = snCondText(hass, c, T);
    if (!(c && Array.isArray(c.conditions) && ["and", "or", "not"].includes(c.condition))) return t;
    const sub = c.conditions.map((cc) => full(cc, depth + 1)).join(c.condition === "or" ? T.c_or_join : ", ");
    return depth ? `(${t}: ${sub})` : `${t}: ${sub}`;
  };
  const parts = conds.map((c, i) => {
    const r = res(`condition/conditions/condition/${i}`);
    const t = full(c, 0);
    return { ok: r === true ? true : r === false ? false : null, t };
  });
  // 0.83.0: no mark for an unknown result - "·" was also the separator ("· · condition")
  return { parts, text: parts.map((p) => `${p.ok === true ? "✓ " : p.ok === false ? "✕ " : ""}${p.t}`).join(" · ") };
}

/**
 * Why a scenario applies or not (0.66.0), from enquire_active_scenarios trace: true - each condition
 * with its result; for a state condition also the state it has now. Paths as HA traces write them:
 * condition/conditions/condition/<i>[/conditions/<j>][/entity_id/0].
 */
function snScenarioWhyHtml(hass, T, sc, active) {
  const esc = snEsc;
  if (!sc) return "";
  const res = (p) => snTraceResult(sc, p);
  const line = (c, path, depth) => {
    const r = res(path);
    const ok = r ? r.result === true : null;
    const now = c && c.condition === "state" ? res(path + "/entity_id/0") : null;
    const icon = ok === true ? "✔" : ok === false ? "✖" : "–";
    const extra = ok === null ? ` <span class="wq">(${esc(T.sc_not_eval)})</span>`
      : (ok === false && now && now.state != null ? ` <span class="wq">(${esc(T.sc_now)}: ${esc(now.state)})</span>` : "");
    return `<div class="wl ${ok === true ? "y" : ok === false ? "n" : "q"}" style="padding-left:${depth * 16}px">${icon} ${esc(snCondText(hass, c, T))}${extra}</div>`;
  };
  const conds = snConds(sc);
  let h = `<div class="wh">${esc(active ? T.sc_yes : T.sc_no)}</div>`;
  if (sc.enabled === false) h += `<div class="wl n">✖ ${esc(T.sc_off_sw)}</div>`;
  if (!conds.length) h += `<div class="wl q">${esc(T.sc_no_cond)}</div>`;
  conds.forEach((c, i) => {
    const base = `condition/conditions/condition/${i}`;
    h += line(c, base, 0);
    if (c && Array.isArray(c.conditions) && ["and", "or", "not"].includes(c.condition)) {
      c.conditions.forEach((cc, j) => { h += line(cc, `${base}/conditions/${j}`, 1); });
    }
  });
  return h;
}

/* ── 0.63.0 shared helpers ── */
/** Who paused it, readable: SuperNotify writes "User command", "Voice command" or "Assistant". */
function snSnoozeReason(s, T) {
  const r = String((s && s.reason) || "").trim();
  if (!r) return "";
  const k = r.toLowerCase();
  // 0.83.0: the cards' own pauses ("Dashboard", "Dashboard: archive")
  if (k === "dashboard: archive") return T.rs_arch || SN_STRINGS.en.rs_arch;
  if (/^dashboard\b/.test(k)) return T.rs_dash || SN_STRINGS.en.rs_dash;
  return { "user command": T.rs_hand, "voice command": T.rs_voice, "assistant": T.rs_assist }[k] || r;
}

/** enquire_occupancy -> names at home / away and the occupancy SuperNotify's conditions see. */
function snOccupancy(hass, resp) {
  const sc = (resp && (resp.scenarios || resp)) || {};
  if (!Array.isArray(sc.home) && !Array.isArray(sc.not_home)) return null;
  const nm = (r) => {
    const id = r && (r.person || r.entity_id);
    const st = id && hass && hass.states[id];
    return (r && r.alias) || (st && st.attributes && st.attributes.friendly_name) || String(id || "?").replace(/^person\./, "");
  };
  const on = (r) => r && r.enabled !== false;
  const home = (sc.home || []).filter(on).map(nm), away = (sc.not_home || []).filter(on).map(nm);
  const ids = [...(sc.home || []), ...(sc.not_home || [])].filter(on).map((r) => r.person || r.entity_id).filter(Boolean);
  const state = !home.length && !away.length ? "UNDEFINED_OCCUPANTS" : !away.length ? "ALL_HOME"
    : !home.length ? "ALL_AWAY" : home.length === 1 ? "LONE_HOME" : "MULTI_HOME";
  return { home, away, state, ids };
}

/**
 * SuperNotify's own repairs (WS repairs/list_issues, admin only), with their translated title.
 * One read a minute for the whole page.
 */
const snRepairs = { t: 0, p: null };
function snRepairsFetch(hass) {
  if (!hass || !snAccess(hass).repairs || !hass.callWS) return Promise.resolve([]);
  const now = Date.now();
  if (snRepairs.p && now - snRepairs.t < 60000) return snRepairs.p;
  snRepairs.t = now;
  snRepairs.p = (async () => {
    const r = await snWS(hass, { type: "repairs/list_issues" });
    const mine = ((r && r.issues) || []).filter((i) => i && i.domain === "supernotify" && !i.ignored && !i.dismissed_version);
    if (mine.length && hass.loadBackendTranslation) { try { await hass.loadBackendTranslation("issues", "supernotify"); } catch (e) { /* titles stay technical */ } }
    return mine.map((i) => {
      let title = "";
      try {
        if (hass.localize && i.translation_key) title = hass.localize(`component.supernotify.issues.${i.translation_key}.title`, i.translation_placeholders || {});
      } catch (e) { title = ""; }
      return { id: i.issue_id, title: title || String(i.translation_key || i.issue_id || "?").replace(/_/g, " "), sev: i.severity };
    });
  })().catch(() => []);
  return snRepairs.p;
}

/** Go to a Home Assistant page without reloading it. */
function snNavigate(path) {
  window.history.pushState(null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
}

/** binary_sensor.supernotify_scenario_x (or x) -> x */
function snScenarioKey(s) {
  const m = String(s).match(/^(?:binary_sensor|switch)\.supernotify_scenario_(.+)$/);
  return m ? m[1] : String(s);
}

/** "14:05" today, "03/10 14:05" otherwise. */
function snWhen(v) {
  const d = v ? new Date(v) : null;
  if (!d || isNaN(d)) return "";
  const hm = snHm(d);
  return d.toDateString() === new Date().toDateString() ? hm : `${snPad2(d.getDate())}/${snPad2(d.getMonth() + 1)} ${hm}`;
}

const SN_OPT_LABELS = {
  en: { message_usage: "Message used", simplify_text: "Simplify the text", strip_urls: "Remove links",
    target_select: "Targets accepted", target_categories: "Kinds of target", media_auto_pause: "Pause the music",
    language: "Language", tts_entity_id: "Voice", device_discovery: "Find devices by itself", device_domain: "Devices from",
    device_manufacturer_select: "Makers", device_model_select: "Models", title_only: "Title only", timestamp: "Time stamp",
    chime_aliases: "Sounds", data_keys_select: "Data passed on", unique_targets: "Each target once" },
  it: { message_usage: "Messaggio usato", simplify_text: "Semplifica il testo", strip_urls: "Togli i link",
    target_select: "Destinatari accettati", target_categories: "Tipi di destinatario", media_auto_pause: "Mette in pausa la musica",
    language: "Lingua", tts_entity_id: "Voce", device_discovery: "Trova i dispositivi da solo", device_domain: "Dispositivi da",
    device_manufacturer_select: "Marche", device_model_select: "Modelli", title_only: "Solo titolo", timestamp: "Ora nel testo",
    chime_aliases: "Suoni", data_keys_select: "Dati passati", unique_targets: "Ogni destinatario una volta" },
};

/** A value of an entity attribute, readable (no JSON braces). */
function snValText(v, T) {
  if (v === true) return T.det_yes;
  if (v === false) return T.det_no;
  if (v == null || v === "") return "—";
  if (Array.isArray(v)) return v.length ? v.map((x) => snValText(x, T)).join(", ") : "—";
  if (typeof v === "object") {
    const e = Object.entries(v).filter(([, x]) => x != null && !(Array.isArray(x) && !x.length));
    return e.length ? e.map(([k, x]) => `${k}: ${snValText(x, T)}`).join("; ") : "—";
  }
  return String(v);
}

/** The expanded detail of a channel or transport row: label / value lines, then the attributes link. */
function snDetailHtml(rows, T, config, hass) {
  const esc = snEsc;
  const L = SN_OPT_LABELS[snLang(config, hass)] || SN_OPT_LABELS.en;
  const lines = rows.filter((r) => r && r[1] !== undefined && r[1] !== null && r[1] !== "").map(([k, v, opt, cls]) =>
    `<div class="dr${cls ? " " + cls : ""}"><span class="dk">${esc(opt ? (L[k] || k.replace(/_/g, " ")) : k)}</span><span class="dv">${esc(snValText(v, T))}</span></div>`);
  return `<div class="det">${lines.join("")}<button class="dmore">${esc(T.det_more)} ›</button></div>`;
}

/** Targets as one list: {entity_id: [...], email: [...]} -> [...] */
function snTargetList(t) {
  if (!t) return undefined;
  const out = Array.isArray(t) ? t : typeof t === "object" ? Object.values(t).flat() : [t];
  return out.length ? out : undefined;
}

function snDetailCss(p) {
  return `.det { margin: 8px 0 2px; padding: 8px 10px; border-radius: 9px; background: ${p.soft}; font-size: 12.5px; cursor: default; }
    .dr { display: flex; gap: 10px; padding: 3px 0; }
    .dk { flex: 0 0 38%; color: ${p.muted}; }
    .dv { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .dr.err .dv { color: ${p.crit}; }
    .dmore { margin-top: 6px; border: 0; background: none; color: ${p.brandD}; font: inherit; font-weight: 650; cursor: pointer; padding: 4px 0; }
    .row[aria-expanded="true"] { align-items: flex-start; }
    .chev { color: ${p.muted}; font-size: 16px; line-height: 1; width: 16px; text-align: center; flex: none; align-self: center; }
    .row[aria-expanded="true"] .chev { align-self: flex-start; padding-top: 2px; }`;
}

/**
 * 1.0.0: the language of the texts - the card's `language:`, else Home Assistant's, without the region
 * (zh-Hans -> zh). Numbers and dates keep following hass.locale where a card formats them (_loc).
 */
function snLang(config, hass) {
  return String((config && config.language) || (hass && hass.language) || "en").split("-")[0];
}

function snT(config, hass) {
  return SN_STRINGS[snLang(config, hass)] || SN_STRINGS.en;
}

/**
 * Prototype-style intro banner, shared by every card.
 * Set `intro: <text>` (HTML allowed) in the card config to render it.
 */
function snIntro(config, dark) {
  if (!config || !config.intro) return "";
  const bg = dark ? "#14212e" : "#eef6fd";
  const bd = dark ? "#26384a" : "#cfe4f7";
  const fg = dark ? "#8fd0ff" : "#23577e";
  return `<div style="background:${bg};border:1px solid ${bd};color:${fg};
    border-radius:12px;padding:10px 14px;font-size:12.5px;line-height:1.55;
    margin-bottom:12px">${config.intro}</div>`;
}

/**
 * Turn an entity on/off. Scenarios, recipients, deliveries and transports are `switch` entities
 * (the switch service enables/disables them). The one state write left is a manual scenario's
 * binary_sensor (SupernotifyScenarioManualBinarySensor): SuperNotify applies a state written to it
 * back to the scenario, and HA has no service for that, so it goes through POST /api/states.
 */
function snToggle(hass, entityId, on) {
  if (/\.supernotify_scenario_/.test(entityId)) setTimeout(() => snEnquireBust(), 800);
  if (entityId && entityId.startsWith("switch.")) {
    return hass.callService("switch", on ? "turn_on" : "turn_off", { entity_id: entityId });
  }
  const cur = hass.states[entityId];
  return hass.callApi("POST", `states/${entityId}`, { state: on ? "on" : "off", attributes: (cur && cur.attributes) || {} });
}

/**
 * 1.0.0: snToggle for a switch <input>: when the call fails (a non-admin gets 401
 * on POST /api/states) the switch goes back where it was and says why in its
 * tooltip, instead of staying moved with an unhandled rejection.
 */
/**
 * 1.0.0 (perf): one click and one change listener on a list of rows (#rows), set once, instead of an
 * onclick on every row and a listener on every switch after every redraw. `onRow(row, e)` for a tap on a
 * row (not on its switch), `onSwitch(label, input)` when a switch is moved, `onOther(e)` first, true = handled.
 */
function snRowsDelegate(rows, onRow, onSwitch, onOther) {
  rows._snRow = onRow; rows._snSw = onSwitch; rows._snOther = onOther;
  if (rows._snDeleg) return;
  rows._snDeleg = true;
  rows.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest(".sw")) return;
    if (rows._snOther && rows._snOther(e)) return;
    const row = t.closest(".row");
    if (row && rows.contains(row) && rows._snRow) rows._snRow(row, e);
  });
  rows.addEventListener("change", (e) => {
    const input = e.target;
    const label = input && input.closest && input.closest(".sw");
    if (label && rows.contains(label) && rows._snSw) rows._snSw(label, input);
  }, true); // capture: a change event that does not bubble still gets here
}

function snToggleSafe(hass, entityId, input) {
  const was = !input.checked;
  const box = input.closest(".sw") || input;
  let p;
  try { p = snToggle(hass, entityId, input.checked); } catch (e) { p = Promise.reject(e); }
  return Promise.resolve(p).then(() => {
    if (box.dataset.snErr) { box.removeAttribute("title"); delete box.dataset.snErr; }
  }, (e) => {
    input.checked = was;
    const msg = `✖ ${(e && (e.message || e.body && e.body.message || e.code)) || e}`;
    box.title = msg; box.dataset.snErr = "1";
    console.warn("supernotify: toggle failed", entityId, e);
  });
}

/* ════════════════════════════════════════════════════════════════════════
 * Home Assistant icons instead of emoji (0.50.0)
 *
 * Emoji look different on iOS, Android and Windows and ignore the theme
 * colour. Every card's HTML goes through snIconify(), which swaps the emoji
 * the cards use for <ha-icon> (Material Design Icons, as in the rest of Home
 * Assistant): same drawing everywhere, current text colour, 1.15em high so it
 * keeps the size the emoji had. Text inside tags, <style>, <svg>, <select>,
 * <option>, <textarea> and <title> is left alone. Emoji a user wrote in the
 * card config that are not in the table stay emoji; "mdi:..." icons in the
 * config already render as ha-icon. \`icons: emoji\` on a card keeps the old look.
 * ════════════════════════════════════════════════════════════════════════ */
const SN_EMOJI_MDI = [
  ["👨‍👩‍👧", "account-group"],
  ["✔", "check-circle"], ["✓", "check"], ["✖", "close-circle"], ["✕", "close"], ["✗", "close"],
  ["⚠", "alert"], ["⊘", "minus-circle-outline"], ["♻", "content-duplicate"], ["⛔", "cancel"], ["🚫", "cancel"],
  ["🎬", "movie-open-outline"], ["🔔", "bell-outline"], ["🔕", "bell-off-outline"], ["📤", "send-outline"],
  ["📨", "email-fast-outline"], ["📷", "camera-outline"], ["🖼", "image-outline"], ["⚙", "cog-outline"],
  ["😴", "sleep"], ["⏳", "timer-sand"], ["🎯", "target"], ["🌙", "weather-night"], ["🚀", "send"],
  ["🕐", "clock-outline"], ["⏰", "clock-time-four-outline"], ["🏠", "home-outline"], ["🚗", "car"],
  ["🗣", "account-voice"], ["🔍", "magnify"], ["🔎", "magnify"], ["🔁", "repeat"], ["🔄", "restart"],
  ["📢", "bullhorn-outline"], ["⬆", "arrow-up-circle-outline"], ["🌅", "weather-sunset-up"],
  ["🌤", "weather-partly-cloudy"], ["☀", "weather-sunny"], ["🌇", "weather-sunset-down"],
  ["🌃", "weather-night-partly-cloudy"], ["🔇", "volume-off"], ["🔉", "volume-low"], ["🔊", "volume-high"],
  ["🤫", "volume-low"], ["📱", "cellphone"], ["📵", "cellphone-off"], ["📺", "television"],
  ["🖥", "monitor"], ["✉", "email-outline"], ["💬", "message-text-outline"], ["✈", "send"],
  ["🕹", "dots-grid"], ["🎵", "music-note"], ["📌", "pin-outline"], ["📡", "access-point"],
  ["🔀", "call-split"], ["↔", "swap-horizontal"], ["🔌", "power-plug-outline"], ["🔗", "link-variant"],
  ["👤", "account"], ["🚨", "alarm-light-outline"], ["💼", "briefcase-outline"], ["🏖", "beach"],
  ["🎄", "pine-tree"], ["👻", "ghost-outline"], ["🚪", "door"], ["🛡", "shield-check-outline"],
  ["🔒", "lock-outline"], ["🔘", "gesture-tap-button"], ["✋", "hand-back-right-outline"],
  ["🏷", "tag-outline"], ["📊", "chart-bar"], ["📅", "calendar-today"], ["🏆", "trophy-outline"],
  ["💡", "lightbulb-on-outline"], ["📝", "pencil-outline"], ["🧭", "compass-outline"], ["🧪", "flask-outline"],
  ["ℹ", "information-outline"], ["↺", "restore"], ["🃏", "cards-outline"], ["🗂", "archive-outline"], ["↩", "undo-variant"],
  ["🧺", "washing-machine"],
];
const SN_EMOJI_MAP = new Map(SN_EMOJI_MDI);
const SN_EMOJI_RE = new RegExp(
  SN_EMOJI_MDI.map(([e]) => e).sort((a, b) => b.length - a.length)
    .map((e) => e.replace(/[.*+?^$\{\}()|[\]\\]/g, "\\$&") + "\\uFE0F?").join("|"), "gu");
const SN_ICON_SKIP = /^<(style|svg|select|option|textarea|title)\b/i;

function snIconify(html, cfg) {
  if (typeof html !== "string" || (cfg && cfg.icons === "emoji")) return html;
  SN_EMOJI_RE.lastIndex = 0;
  if (!SN_EMOJI_RE.test(html)) return html;
  const swap = (text) => text.replace(SN_EMOJI_RE, (e) =>
    '<ha-icon class="sn-i" aria-hidden="true" icon="mdi:' + SN_EMOJI_MAP.get(e.replace(/️$/, "")) +
    '" style="--mdc-icon-size:1.15em;vertical-align:-.2em"></ha-icon>');
  const tagRe = /<[^>]*>/g;
  let out = "", last = 0, skip = null, m;
  while ((m = tagRe.exec(html))) {
    const text = html.slice(last, m.index);
    out += skip ? text : swap(text);
    const tag = m[0];
    if (!skip) {
      const k = SN_ICON_SKIP.exec(tag);
      if (k && !/\/>$/.test(tag)) skip = k[1].toLowerCase();
    } else if (tag.toLowerCase().startsWith("</" + skip)) skip = null;
    out += tag;
    last = tagRe.lastIndex;
  }
  const rest = html.slice(last);
  return out + (skip ? rest : swap(rest));
}

/**
 * Message text for a card (0.56.1): markdown links become their text, **bold**, `code` and
 * heading marks go, so "[Clock Weather Card Update](https://github.com/...)" reads as
 * "Clock Weather Card Update" instead of the raw link.
 */
function snPlainMsg(s) {
  return String(s == null ? "" : s)
    .replace(/!?\[([^\]]*)\]\((?:[^()]|\([^)]*\))*\)/g, "$1")
    .replace(/!?\[([^\]]*)\]\([^)]*$/, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[ \t]+\n/g, "\n").trim();
}

/**
 * Technical name next to a readable one (0.58.0), the same everywhere: small monospace, and
 * nothing when it says the same thing ("Email" / "email", "Morning" / "morning").
 */
function snSame(a, b) {
  const k = (x) => String(x || "").toLowerCase().replace(/[_\-\s]+/g, " ").trim();
  return k(a) === k(b);
}
function snTech(name, shown) {
  if (!name || snSame(name, shown)) return "";
  return `<span class="tech sn-tech" style="font-family:ui-monospace,'Roboto Mono',monospace;font-size:11px;font-weight:400">${snEsc(name)}</span>`;
}

/**
 * 12 or 24 hours (0.59.0): the user's own choice in the HA profile (time_format "12" / "24"),
 * else the language's default (undefined lets toLocale* decide).
 */
function snH12(hass) {
  const f = hass && hass.locale && hass.locale.time_format;
  return f === "12" ? true : f === "24" ? false : undefined;
}

/**
 * Title of a notification document (0.60.0): SuperNotify keeps it in condition_variables and in
 * each delivery envelope, not at the top level, so `n.title` alone is empty.
 */
function snNotifTitle(n) {
  if (!n || typeof n !== "object") return "";
  if (n.title) return n.title;
  const cv = n.condition_variables;
  if (cv && cv.notification_title) return cv.notification_title;
  for (const d of Object.values(n.deliveries || {})) {
    for (const k of ["success", "error", "suppressed"]) {
      const env = d && Array.isArray(d[k]) && d[k].find((e) => e && e.title);
      if (env) return env.title;
    }
  }
  return "";
}

/**
 * Singular or plural (0.54.0): T[key + "_1"] when n is 1 and the language has a singular,
 * else T[key]. snPl() gives "1 channel off" / "3 channels off".
 */
function snW(T, key, n) {
  return (+n === 1 && T[key + "_1"]) || T[key] || key;
}
function snPl(T, key, n) {
  return `${n} ${snW(T, key, n)}`;
}

/** Readable name of a time band: config name, else the translated standard one, else the key. */
/**
 * 1.0.0: the time bands of a card's `bands:` (control and bands card): key, start / volume entities, name,
 * icon, start as "HH:MM" and in minutes (null when its input_datetime has no readable time), sorted by start
 * from 04:00 (a band starting after midnight comes last; no start: at the end).
 */
const SN_BAND_ICONS = { early_morning: "🌅", morning: "🌤️", afternoon: "☀️", evening: "🌇", night: "🌙", late_night: "🌃" };
function snBands(hass, cfgBands, T) {
  const st = (id) => { const s = hass && hass.states[id]; return s ? s.state : undefined; };
  return Object.entries(cfgBands || {}).map(([key, b]) => {
    // an input_datetime with date and time reads "YYYY-MM-DD HH:MM:SS": only the time counts
    const [h, m] = String(st(b.start) || "").trim().split(/[ T]/).pop().split(":");
    const ok = /^\d{1,2}$/.test(h) && /^\d+$/.test(m || "");
    return { key, start: b.start, volume: b.volume, name: snBandName(T, key, b.name), icon: b.icon || SN_BAND_ICONS[key] || "🕐",
      hhmm: ok ? `${h.padStart(2, "0")}:${m}` : "", min: ok ? +h * 60 + +m : null };
  }).sort((x, y) => {
    // Sort by start time, never by config order: Home Assistant
    // reserialises the card config with its keys sorted alphabetically,
    // so the order written in YAML does not survive a save. Bands with
    // no readable start time go last.
    // the day starts at 04:00, so a band starting after midnight (late night) comes last
    if (x.min === null) return y.min === null ? 0 : 1;
    if (y.min === null) return -1;
    const d = (m) => (m - 240 + 1440) % 1440;
    return d(x.min) - d(y.min);
  });
}

/** 1.0.0: the band in force now (from its start to the next band's start, across midnight), or null. */
function snActiveBand(list) {
  const now = new Date();
  const t = now.getHours() * 60 + now.getMinutes();
  const valid = list.filter((b) => b.min !== null).sort((a, b) => a.min - b.min);
  for (let i = 0; i < valid.length; i++) {
    const s = valid[i].min, e = valid[(i + 1) % valid.length].min;
    const hit = s < e ? t >= s && t < e : t >= s || t < e;
    if (hit) return valid[i];
  }
  return null;
}

function snBandName(T, key, custom) {
  return custom || (T && T["band_" + key]) || String(key).replace(/_/g, " ");
}

/* ════════════════════════════════════════════════════════════════════════
 * Visual editor (0.55.0)
 *
 * Every card answers getConfigForm(): Home Assistant draws the form with its own
 * selectors (entity pickers, switches, numbers) in "Add card" / "Edit card", so the
 * common options need no YAML. Options a form cannot express (control tiles and
 * groups, time bands, scenario groups) stay in the code editor: the form keeps the
 * keys it does not show. Labels follow the UI language (document lang).
 * ════════════════════════════════════════════════════════════════════════ */
const SN_FORM_LABELS = {
  en: {
    price_per_kwh: "Price per kWh (for the cost)", price_entity: "Price entity (instead of a fixed price)",
    device: "One device only (its name): its overview and history in the card", illustrations: "Appliance drawings", animations: "Movements of the drawings", robot_dock: "Robot vacuum with its charging dock", show_new: "Badge for new appliances found",
    _common: "Look and text", style: "Colours", icons: "Icons", show_version: "Show the card version",
    intro: "Intro text on top", title: "Title", dnd_entity: "Do-not-disturb switch",
    quiet_entity: "Computed quiet state (optional)", presence_entity: "Person for the status bar",
    archive_days: "Archive cleanup: older than (days)", media_days: "Picture cleanup: older than (days)",
    occupancy: "Who is home (from SuperNotify)", repairs: "SuperNotify repairs in the health list",
    snooze_announce: "Say pauses out loud (announce channel)", snooze_via: "Pauses go through", o_event: "the push buttons event (admin)", o_voice: "the voice commands", o_action: "SuperNotify's snooze action",
    status: "Status row (who is home, time band, quiet)", catch_up: "After a pause: what it held back", show_off: "Also offer channels that are off",
    snooze_minutes: "Snooze length (minutes)", snooze_panel: "Snooze tile opens the pause panel", announce_delivery: "Channel for announcements",
    last_notification: "Show the last notification", last_channels: "One chip per channel in the last notification",
    repeat_entity: "Repeat-last button (optional)", tile_layout: "Tiles", tile_columns: "Tile columns (empty = automatic)",
    update_entity: "SuperNotify update entity", cards_update_entity: "Cards update entity",
    health: "Health on top",
    poll_seconds: "Refresh every (seconds)", group: "Group by how a channel starts",
    hide_defaults: "Hide automatic DEFAULT_ channels", limit: "Notifications in the list",
    expand: "Open the folded parts", max_height: "Maximum height (CSS, e.g. 70vh)",
    group_repeats: "Group repeats of the same notification", auto_select: "Open the latest notification",
    priority_filters: "Critical and High filters (whole archive)",
    help: "\"?\" button with the legend", kpis: "Number boxes on top", versions: "Version boxes at the bottom",
    trigger_entity: "Refresh when this changes",
    dry_run: "Show \"Try without sending\"", dry_run_dupe_check: "Simulate the duplicate check too",
    days: "Days shown by default", manifest_entity: "Automations list sensor",
    o_supernotify: "SuperNotify", o_theme: "Home Assistant theme", o_mdi: "Home Assistant icons", o_emoji: "Emoji",
    o_row: "Icon on the left", o_stacked: "Tall, icon on top",
    o_auto: "Automatic",
  },
  it: {
    price_per_kwh: "Prezzo al kWh (per il costo)", price_entity: "Entità del prezzo (al posto del prezzo fisso)",
    device: "Un solo dispositivo (il suo nome): panoramica e storico nella card", illustrations: "Disegni degli elettrodomestici", animations: "Movimenti dei disegni", robot_dock: "Robot aspirapolvere con la base di ricarica", show_new: "Badge dei nuovi elettrodomestici trovati",
    _common: "Aspetto e testi", style: "Colori", icons: "Icone", show_version: "Mostra la versione della card",
    intro: "Testo introduttivo in alto", title: "Titolo", dnd_entity: "Interruttore non disturbare",
    quiet_entity: "Stato silenzioso calcolato (facoltativo)", presence_entity: "Persona nella barra di stato",
    archive_days: "Pulizia archivio: piu' vecchie di (giorni)", media_days: "Pulizia foto: piu' vecchie di (giorni)",
    occupancy: "Chi è in casa (da SuperNotify)", repairs: "Riparazioni di SuperNotify nella salute",
    snooze_announce: "Annuncia le pause a voce (canale annunci)", snooze_via: "Le pause passano da", o_event: "l'evento dei pulsanti push (admin)", o_voice: "i comandi vocali", o_action: "l'azione snooze di SuperNotify",
    status: "Riga di stato (chi è in casa, fascia, silenzio)", catch_up: "Dopo una pausa: cosa ha trattenuto", show_off: "Mostra anche i canali spenti",
    snooze_minutes: "Durata dello snooze (minuti)", snooze_panel: "Il riquadro pausa apre il pannello delle pause", announce_delivery: "Canale per gli annunci",
    last_notification: "Mostra l'ultima notifica", last_channels: "Un chip per canale nell'ultima notifica",
    repeat_entity: "Pulsante ripeti ultima (facoltativo)", tile_layout: "Tile", tile_columns: "Colonne delle tile (vuoto = automatico)",
    update_entity: "Entità di aggiornamento di SuperNotify", cards_update_entity: "Entità di aggiornamento delle card",
    health: "Stato in alto",
    poll_seconds: "Aggiorna ogni (secondi)", group: "Raggruppa per come parte il canale",
    hide_defaults: "Nascondi i canali automatici DEFAULT_", limit: "Notifiche nell'elenco",
    expand: "Apri le parti chiuse", max_height: "Altezza massima (CSS, es. 70vh)",
    group_repeats: "Raggruppa le notifiche ripetute", auto_select: "Apri l'ultima notifica",
    priority_filters: "Filtri Critiche e Alte (tutto l'archivio)",
    help: "Pulsante «?» con la legenda", kpis: "Riquadri dei numeri in alto", versions: "Riquadri delle versioni in fondo",
    trigger_entity: "Aggiorna quando cambia",
    dry_run: "Mostra \"Prova senza inviare\"", dry_run_dupe_check: "Simula anche il controllo doppioni",
    days: "Giorni mostrati di default", manifest_entity: "Sensore con l'elenco delle automazioni",
    o_supernotify: "SuperNotify", o_theme: "Tema di Home Assistant", o_mdi: "Icone di Home Assistant", o_emoji: "Emoji",
    o_row: "Icona a sinistra", o_stacked: "Alte, icona sopra",
    o_auto: "Automatica",
  },
};

function snForm(kind) {
  const lang = String((document.documentElement && document.documentElement.lang) || navigator.language || "en").slice(0, 2);
  const L = SN_FORM_LABELS[lang] || SN_FORM_LABELS.en;
  const sel = (name, opts, extra = {}) => ({ name, ...extra, selector: { select: { mode: "dropdown",
    options: opts.map(([value, key]) => ({ value, label: L[key] || key })) } } });
  const ent = (name, domain) => ({ name, selector: { entity: { domain } } });
  const bool = (name, def) => ({ name, ...(def !== undefined ? { default: def } : {}), selector: { boolean: {} } });
  const num = (name, min, max, step = 1) => ({ name, selector: { number: { min, max, step, mode: "box" } } });
  const txt = (name, multiline) => ({ name, selector: { text: multiline ? { multiline: true } : {} } });
  const common = { type: "expandable", name: "", flatten: true, title: L._common, schema: [
    sel("style", [["supernotify", "o_supernotify"], ["theme", "o_theme"], ["auto", "o_auto"]]),
    sel("icons", [["", "o_mdi"], ["emoji", "o_emoji"]]),
    bool("show_version"), txt("intro", true)] };
  const archive = [num("limit", 5, 500), ent("trigger_entity", "sensor")];
  const S = {
    control: [ent("dnd_entity", ["input_boolean", "switch"]), ent("quiet_entity", ["binary_sensor", "input_boolean"]),
      ent("presence_entity", "person"), bool("occupancy", true), num("snooze_minutes", 5, 240, 5), bool("snooze_panel", true),
      sel("snooze_via", [["", "o_auto"], ["action", "o_action"], ["event", "o_event"], ["voice", "o_voice"]]), bool("snooze_announce", false), txt("announce_delivery"),
      bool("last_notification"), bool("last_channels"), ent("repeat_entity", ["input_button", "button", "script"]),
      sel("tile_layout", [["", "o_row"], ["stacked", "o_stacked"]]), num("tile_columns", 1, 6), bool("status", true), bool("catch_up", true)],
    overview: [ent("update_entity", "update"), ent("cards_update_entity", "update"),
      ent("quiet_entity", ["binary_sensor", "input_boolean"]), ent("repeat_entity", ["input_button", "button", "script"]),
      bool("health", true), bool("help", true),
      bool("last_notification"), bool("occupancy", true),
      bool("repairs", true), num("poll_seconds", 10, 600, 10)],
    deliveries: [txt("title"), bool("group", true), bool("hide_defaults", true)],
    transports: [], recipients: [], simulator: [bool("dry_run")], bands: [],
    scenarios: [], // 1.0.0: poll_seconds is ignored (snActive keeps the active scenarios current)
    composer: [bool("dry_run"), bool("dry_run_dupe_check"), bool("show_off")],
    automations: [ent("manifest_entity", "sensor")],
    stats: [num("days", 2, 90), ent("update_entity", "update"), ent("cards_update_entity", "update"), bool("kpis", true), bool("versions", true)],
    archive: [...archive, bool("group_repeats", true), bool("priority_filters", true), bool("auto_select", true), bool("expand"), txt("max_height")],
    tools: [num("archive_days", 1, 365), num("media_days", 1, 365)],
    appliances: [num("price_per_kwh", 0, 5, 0.001), ent("price_entity", ["sensor", "input_number"]), txt("device"), bool("illustrations", true), bool("animations", true), bool("robot_dock", true), bool("show_new", true)],
  };
  return {
    schema: [...(S[kind] || []), common],
    computeLabel: (item) => L[item.name] || item.name,
  };
}

/* ════════════════════════════════════════════════════════════════════════
 * One palette for every card (0.49.0)
 *
 * The 13 cards each carried their own copy, with diverging values. Light
 * values pass WCAG AA (4.5:1) as text on the card background: the HA blue
 * #03a9f4 is only 2.6:1, so text, chips and filled buttons use #0277bd
 * (4.8:1, white text on it too). Warning text is #a04f00 (5.8:1), success
 * #17733d (5.9:1, 0.59.1: also >= 4.9:1 on the green tints), error #c62828 (5.6:1), secondary text #5b6b7c (5.5:1).
 * Dark theme: text on a blue fill is dark (white on #03a9f4 is 2.6:1).
 * `style: theme` takes everything from the Home Assistant theme.
 * warnSoft / warnLine / warnInk: a tinted surface for "on but limited"
 * states (an active snooze), instead of white text on orange.
 * card: the background of ha-card. With `style: theme` it is the theme's
 * --ha-card-background (semi-transparent in glass themes), like the other
 * cards of the dashboard; panel stays the solid colour of buttons and fields.
 * ════════════════════════════════════════════════════════════════════════ */
function snPalette(dark, style) {
  if (style === "theme") {
    return {
      brand: "var(--primary-color)", brandD: "var(--primary-color)",
      onBrand: "var(--text-primary-color, #fff)",
      ok: "var(--success-color, #17733d)", warn: "var(--warning-color, #a04f00)",
      okSoft: "rgba(var(--rgb-success-color, 23,115,61), .10)",
      crit: "var(--error-color, #c62828)", critSoft: "rgba(var(--rgb-error-color, 198,40,40), .10)",
      warnSoft: "rgba(var(--rgb-warning-color, 255,166,0), .16)",
      warnLine: "var(--warning-color, #f0c48a)", warnInk: "var(--primary-text-color)",
      line: "var(--divider-color)", panel: "var(--card-background-color)",
      card: "var(--ha-card-background, var(--card-background-color))",
      soft: "rgba(var(--rgb-primary-color, 3,169,244), .08)",
      ink: "var(--primary-text-color)", muted: "var(--secondary-text-color)",
      dot: "var(--disabled-text-color)",
    };
  }
  const p = dark
    ? { brand: "#03a9f4", brandD: "#8fd0ff", onBrand: "#06131d", ok: "#7fe0a5", okSoft: "rgba(127,224,165,.10)", warn: "#f0b050",
        crit: "#ff9a9a", critSoft: "rgba(255,154,154,.12)", warnSoft: "rgba(240,160,32,.18)", warnLine: "#8a5a10", warnInk: "#ffd8a3",
        line: "#2b3441", panel: "#1a222c", soft: "#16212c", ink: "#e6ecf3", muted: "#9aa8b6",
        dot: "#3a4653" }
    : { brand: "#0277bd", brandD: "#01579b", onBrand: "#fff", ok: "#17733d", okSoft: "#e8f5ed", warn: "#a04f00",
        crit: "#c62828", critSoft: "#fdecec", warnSoft: "#fdf1e3", warnLine: "#f0c48a", warnInk: "#5c3200",
        line: "#e3e9f0", panel: "#fff", soft: "#eef4fb", ink: "#1f3b57", muted: "#5b6b7c",
        dot: "#c3cdd8" };
  p.card = p.panel;
  return p;
}

/**
 * The style a card draws with. `style: auto` follows the Home Assistant theme when one other
 * than the default is in use (picked in the profile, else the backend's), and keeps the
 * SuperNotify colours on the default theme. Any other value is returned as it is.
 */
function snStyle(hass, style) {
  if (style !== "auto") return style;
  const sel = hass && hass.selectedTheme && hass.selectedTheme.theme;
  const name = sel || (hass && hass.themes && hass.themes.theme);
  return name && name !== "default" ? "theme" : "supernotify";
}

/**
 * Human name from a SuperNotify friendly_name. Since 2.7.0 entity names are
 * translated and type-first ("SuperNotify Recipient Lorenzo abilitato",
 * "SuperNotify Condizione scenario Morning"): strip the integration name,
 * the type prefix and the "enabled" suffix. Returns "" when nothing is left
 * or the name is just the technical one.
 * SuperNotify 2.18 lists each delivery switch under its transport's own device,
 * so the name starts with that device ("Mobile Push Delivery Notifica sul
 * telefono abilitata"): the device part before "Delivery" is dropped too.
 */
const SN_NAME_TYPE_RE = /^(Condizione scenario|Scenario Condition|Scenario manuale|Scenario Manual|Scenario|Recipient|Destinatario|Delivery|Transport)\s+/i;
function snCleanName(fn, techName) {
  if (!fn) return "";
  let n = String(fn).replace(/^SuperNotify\s+/i, "");
  if (!SN_NAME_TYPE_RE.test(n)) n = n.replace(/^.+?\s(?=Delivery\s)/i, "");
  n = n
    .replace(SN_NAME_TYPE_RE, "")
    .replace(/\s+(abilitato|abilitata|attivo|enabled)$/i, "")
    .trim();
  return n && n !== techName ? n : "";
}

/**
 * Is a scenario active right now? binary_sensor.supernotify_scenario_<name>
 * says whether its conditions hold (or, for a scenario without conditions,
 * whether its manual state is on - SuperNotify >= 2.7.0), but not whether
 * it is enabled - that is switch.supernotify_scenario_<name>
 * (SuperNotify >= 2.7.0). Active = conditions hold AND not switched off.
 */
function snScenarioActive(hass, bsId) {
  if (!hass) return false;
  const sw = hass.states[bsId.replace(/^binary_sensor\./, "switch.")];
  // 0.60.0: without `scenario_control: {refresh: true}` the scenario binary_sensors are "unknown",
  // so the answer of enquire_active_scenarios, refreshed every 30 s, wins when it is known (with
  // refresh on, snActive holds the live sensors' answer instead, see snLiveScenarioNames)
  snActiveEnsure(hass);
  if (snActive.names) {
    const name = snScenarioKey(bsId);
    return snActive.names.has(name) && (!sw || sw.state !== "off");
  }
  if (!hass.states[bsId] || hass.states[bsId].state !== "on") return false;
  return !sw || sw.state !== "off";
}

/**
 * Active scenarios as SuperNotify computes them (0.60.0): enquire_active_scenarios, at most
 * every 30 s (sooner after a change made from a card, see snEnquireBust). `v` grows when the
 * list changes, so the cards' change tracker (snChanged) redraws them.
 */
const snActive = { names: null, t: 0, busy: false, v: 0, live: false, states: null };
function snActiveSet(next) {
  const prev = snActive.names;
  if (!prev || prev.size !== next.size || [...next].some((x) => !prev.has(x))) { snActive.names = next; snActive.v++; }
}

/**
 * 0.89.0: with `scenario_control: {refresh: true}` SuperNotify keeps the scenario binary_sensors
 * live ("unknown" when it is off). Live = at least one scenario with conditions reads on/off
 * - a manual scenario is on/off anyway, so it does not count. The set of "on" names, or null.
 * Worked out once per hass.states object.
 */
function snLiveScenarioNames(hass) {
  if (!hass || !hass.states) return null;
  // 0.92.0 (perf): keyed on the raw states object (each card reads through its own proxy, so the
  // cache never hit across cards); a tracked card still notes the scenario sensors it depends on
  const raw = snRawStates(hass.states);
  if (snActive.states === raw) {
    if (raw !== hass.states) {
      void hass.states[SN_SCAN];
      void hass.states["update.supernotify_update"];
      if (snActive.ids) for (const e of snActive.ids) void hass.states[e];
    }
    return snActive.live ? snActive.names : null;
  }
  snActive.states = raw;
  snActive.ids = null;
  const ids = snScenarioSensorIds(hass);
  snActive.ids = ids;
  const isLive = ids.some((e) => ["on", "off"].includes(hass.states[e].state) && !snIsManualScenario(hass, e));
  snActive.live = isLive;
  if (!isLive) return null;
  snActiveSet(new Set(ids.filter((e) => hass.states[e].state === "on").map((e) => e.replace(/^binary_sensor\.supernotify_scenario_/, ""))));
  return snActive.names;
}

function snActiveEnsure(hass) {
  if (snLiveScenarioNames(hass)) return; // 0.89.0: live binary_sensors, nothing to ask
  if (!hass || !hass.callWS || snActive.busy || Date.now() - snActive.t < 30000) return;
  const svc = hass.services && hass.services.supernotify;
  if (svc && !svc.enquire_active_scenarios) return;
  snActive.busy = true;
  snActive.t = Date.now();
  snEnquire(hass, "enquire_active_scenarios").then((r) => {
    const list = (r && r.response && r.response.scenarios) || [];
    if (snActive.live) return; // the sensors came alive meanwhile
    snActiveSet(new Set(list.map(snScenarioKey)));
  }).catch(() => {}).finally(() => { snActive.busy = false; });
}

/**
 * A scenario without conditions has a *manual* binary_sensor (translation_key "scenario_manual")
 * whose state is the control - writing it on/off makes the scenario apply or not. The entity
 * registry entry (hass.entities) says so.
 */
function snIsManualScenario(hass, bsId) {
  const reg = hass && hass.entities && hass.entities[bsId];
  return !!reg && reg.translation_key === "scenario_manual";
}

/** The switch of a delivery; null when there is none. */
function snDeliveryEntity(hass, deliveryName) {
  return (hass && hass.states[`switch.supernotify_delivery_${deliveryName}`]) || null;
}

/**
 * Delivery `alias:` (surfaced as friendly_name on the delivery entity).
 * The engine's auto-generated "<name> Delivery Configuration" is not an alias.
 * Returns null when no alias is configured.
 */
function snDeliveryAlias(hass, deliveryName) {
  // the switch carries the translated, alias-based name ("SuperNotify Delivery Notifica sul telefono abilitata")
  const st = hass && hass.states[`switch.supernotify_delivery_${deliveryName}`];
  const fn = st && st.attributes && st.attributes.friendly_name;
  if (!fn || fn === st.entity_id || /Delivery Configuration$/i.test(fn)) return null;
  return snCleanName(fn, deliveryName) || null;
}

// 0.92.0 (perf): the binary_sensor.supernotify_scenario_* ids, once per states object for the page.
const snScenIdsW = new WeakMap();
function snScenarioSensorIds(hass) {
  if (!hass || !hass.states) return [];
  const st = hass.states;
  const raw = snRawStates(st);
  let ids = snScenIdsW.get(raw);
  if (!ids) {
    ids = Object.keys(raw).filter((e) => e.startsWith("binary_sensor.supernotify_scenario_"));
    snScenIdsW.set(raw, ids);
  }
  if (st !== raw) void st[SN_SCAN];
  return ids;
}

/**
 * One row per SuperNotify delivery / transport / recipient / scenario: its switch.* (the deprecated
 * binary_sensor.* mirror some installs still have is left out). `name` is the model name (the
 * `name` attribute when there is one: switch entity_ids are slugified).
 */
// 0.92.0 (perf): rows worked out once per states object for the whole page (cards, badge, health
// checks used to rescan all entities several times per update each).
const snRowsW = new WeakMap();
function snEntityRows(hass, kind) {
  if (!hass || !hass.states) return [];
  const st = hass.states;
  const raw = snRawStates(st);
  let per = snRowsW.get(raw);
  if (!per) { per = new Map(); snRowsW.set(raw, per); }
  let rows = per.get(kind);
  if (!rows) {
    rows = [];
    const re = new RegExp(`^switch\\.supernotify_${kind}_(.+)$`);
    for (const id of Object.keys(raw)) {
      const m = id.match(re);
      if (!m) continue;
      const s = raw[id];
      const a = s.attributes || {};
      rows.push({ id, name: kind === "recipient" ? m[1] : String(a.name || m[1]), on: s.state === "on", a });
    }
    per.set(kind, rows);
  }
  if (st !== raw) {
    // a tracked card: it depends on the entity list and on these rows, as when it scanned them itself
    void st[SN_SCAN];
    for (const r of rows) void st[r.id];
  }
  // 1.0.0 (perf): a new array (callers sort it), the same row objects - no caller writes to a row
  return rows.slice();
}

/**
 * 0.89.0: how the last send of a delivery went (SuperNotify >= 2.14: last_outcome, last_sent_at and
 * last_skip_reason on the delivery switch; empty again after a restart). Null when not known.
 * {k: "ok" | "err" | "skip", at: Date | null, why: skip reason code}
 */
function snLastSend(a) {
  const o = String((a && a.last_outcome) || "").toLowerCase();
  if (!o) return null;
  const t = a.last_sent_at ? new Date(a.last_sent_at) : null;
  const at = t && !isNaN(t.getTime()) ? t : null;
  const k = o === "success" ? "ok" : o === "error" || o === "failed" ? "err" : o === "skipped" ? "skip" : "";
  return k ? { k, at, why: a.last_skip_reason || "" } : null;
}

/** 0.89.0: "✔ sent 5 min ago" / "✖ failed 21:07" / "⏭ skipped: snoozed" for one delivery, "" when unknown. */
function snLastSendText(a, T) {
  const ls = snLastSend(a);
  if (!ls) return "";
  const when = ls.at ? ` ${snAgo(ls.at, T)}` : "";
  if (ls.k === "ok") return `✔ ${T.ls_ok}${when}`;
  if (ls.k === "err") return `✖ ${T.ls_err}${when}`;
  const code = String(ls.why || "").toUpperCase();
  const why = code ? ((T.dry_reasons && T.dry_reasons[code]) || String(ls.why).toLowerCase().replace(/_/g, " ")) : "";
  return `⏭ ${T.ls_skip}${why ? `: ${why}` : ""}`;
}

/** 0.89.0: switched-on channels whose last send failed, minus the ignored ones (lower-case names). */
function snChannelsFailed(hass, ignore) {
  return snEntityRows(hass, "delivery").filter((d) => d.on && (snLastSend(d.a) || {}).k === "err"
    && !(ignore && ignore.has(String(d.name).toLowerCase())));
}

/**
 * Who switched each channel on or off, for one archived notification. SuperNotify 2.8
 * (PR #210) archives it for every notification, and the index script returns it as `prov`;
 * before that it was inside the debug trace, and only with `debug: true`.
 */
function snProvOf(n) {
  const prov = (n && n.prov) || (n && n.trace && n.trace.prov);
  return prov && Object.keys(prov).length ? prov : null;
}

/* ════════════════════════════════════════════════════════════════════════
 * Archive through SuperNotify's own action (supernotify.enquire_archive)
 *
 * The archive and why cards read the archive from it and build compact rows and the
 * detail of one notification (snArchiveItem / snArchiveDetail below). 1.0.0: the
 * command_line sensor + shell_command bridge of before SuperNotify 2.10 is gone.
 *
 * One store is shared by every card on the page:
 *   - the first card asks for the latest `limit` notifications (whole files, about
 *     10 KB each, so the default stays at 40);
 *   - after that, each time sensor.supernotify_notifications changes (SuperNotify
 *     updates it after every notification) only the newest few are asked for and
 *     merged in. `after` is not used for this on purpose: the action then reads
 *     every file in the archive to find the few newer ones.
 * Cards listen for the "supernotify-archive" window event to redraw, and also compare
 * snArchiveStore.version on every hass update: Home Assistant sets `hass` before the card
 * is in the page, so the first answer often arrives before the card can hear the event.
 * ════════════════════════════════════════════════════════════════════════ */

const SN_ARCHIVE_REASONS = {
  DUPE: "doppione", NO_TARGET: "nessun target", ERROR: "errore", DELIVERY_CONDITION: "condizione",
  SCENARIO: "scenario", OCCUPANCY: "presenza", PRIORITY: "priorita", DELIVERY_DISABLED: "spento",
  SNOOZE: "pausa", SNOOZED: "pausa", TRANSPORT_DISABLED: "transport spento", NO_SCENARIO: "scenario",
  NO_ACTION: "nessuna azione", INVALID_ACTION_DATA: "dati non validi", UNKNOWN: "sconosciuto",
};
/**
 * Short skip reasons that are just the configuration doing its job (SuperNotify 2.11
 * SuppressionReason.is_rule, plus a channel switched off, plus no target, which on 2.11
 * only stays quiet for an implicit channel: a requested one is counted in `missed`).
 */
// 1.0.0: ONE set of SuperNotify codes for the list and the detail (the detail had its own,
// with DUPE: a channel skipped as a duplicate was routine there and a problem in the list).
// NO_TARGET: the detail still counts it as a problem when the channel was asked for by name.
const SN_ARCHIVE_ROUTINE_CODES = new Set(["SNOOZE", "SNOOZED", "PRIORITY", "DELIVERY_CONDITION", "OCCUPANCY",
  "DELIVERY_DISABLED", "SCENARIO", "TRANSPORT_DISABLED", "NO_SCENARIO", "DUPE", "NO_TARGET"]);
const SN_ARCHIVE_ROUTINE = new Set([...SN_ARCHIVE_ROUTINE_CODES].map((k) => SN_ARCHIVE_REASONS[k]));

/** True when an archive row deserves a look: failures, missed channels, odd skips, odd outcomes. */
function snArchiveProblem(r) {
  if (!r) return false;
  if (r.f || r.mi) return true;
  if ((r.c || []).some((x) => Array.isArray(x) && (x[1] === "e" || (x[1] === "s" && !SN_ARCHIVE_ROUTINE.has(x[2] || ""))))) return true;
  // before 2.11 partial_delivery also covered routine skips: the channels above decide
  return !!r.o && r.o !== "success" && r.o !== "partial_delivery";
}
const SN_ARCHIVE_MESSAGE_CHARS = 130;
const SN_ARCHIVE_SPOKEN_CHARS = 110;
const SN_ARCHIVE_DETAIL_TEXT = 400;
const SN_ARCHIVE_DETAIL_VALUE = 160;
const SN_ARCHIVE_REFRESH = 5;
const SN_ARCHIVE_LIGHT = 150;      // 0.86.0: notifications in the light list (summaries)
const SN_ARCHIVE_LIGHT_MAX = 500;
const SN_ARCHIVE_FULL_RECENT = 20; // 0.86.0: the newest read in full (missed count, spoken text, whisper)
const SN_PRIO_DAYS = 31;           // 0.86.0: critical / high searched over this many days

/** Length and slice by code point, like Python str: an emoji is one character, not two. */
function snLen(s) { return Array.from(String(s)).length; }
function snCut(s, n) { return Array.from(String(s)).slice(0, n).join(""); }

/** JSON the way Python's json.dumps writes it (", " and ": "), for text shown as-is. */
function snPyJson(v) {
  if (Array.isArray(v)) return "[" + v.map(snPyJson).join(", ") + "]";
  if (v !== null && typeof v === "object") {
    return "{" + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ": " + snPyJson(x)).join(", ") + "}";
  }
  return v === undefined ? "null" : JSON.stringify(v);
}

function snIsObj(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }

/** Python truthiness, since the archive JSON is written by Python: empty list, dict and string are false. */
function snTruthy(v) {
  if (Array.isArray(v) || typeof v === "string") return v.length > 0;
  if (snIsObj(v)) return Object.keys(v).length > 0;
  return !!v;
}

function snArchiveStamp(doc) {
  const t = doc && doc.created ? Date.parse(doc.created) : NaN;
  return isNaN(t) ? Math.floor(Date.now() / 1000) : Math.floor(t / 1000);
}

function snArchiveTitle(doc, message) {
  const cv = (doc && doc.condition_variables) || {};
  if (cv.notification_title) return snCut(cv.notification_title, 120);
  return snCut(String(message || "").split("\n")[0], 120);
}

/** 1.0.0: runs of white space as one space, none at the ends. */
function snSquash(s) {
  return String(s).split(/\s+/).filter(Boolean).join(" ");
}

function snArchiveShort(value, limit = SN_ARCHIVE_DETAIL_VALUE) {
  const text = snSquash(value);
  return snLen(text) <= limit ? text : snCut(text, limit - 1) + "…";
}

/** A skip reason as the list shows it: the short word of SN_ARCHIVE_REASONS, or the code cut short ("" for none). */
function snArchiveReason(raw) {
  return raw ? SN_ARCHIVE_REASONS[String(raw).toUpperCase()] || snCut(raw, 18).toLowerCase() : "";
}

/** A channel that delivered is just its pool index; skipped or failed is [index, "s"|"e", reason?]. */
function snArchiveChannels(doc, chan) {
  const out = [];
  for (const [name, res] of Object.entries((doc && doc.deliveries) || {})) {
    if (!snIsObj(res)) continue;
    const idx = chan.id(name);
    if (snTruthy(res.error)) { out.push([idx, "e"]); continue; }
    if (snTruthy(res.success)) { out.push(idx); continue; }
    const skipped = snIsObj(res.skipped) ? res.skipped : {};
    let raw = skipped.suppression_reason || skipped.skip_reason;
    if (!raw) {
      for (const env of res.suppressed || []) {
        if (snIsObj(env) && env.skip_reason) { raw = env.skip_reason; break; }
      }
    }
    out.push(raw ? [idx, "s", snArchiveReason(raw)] : [idx, "s"]);
  }
  return out;
}

/**
 * What a voice channel actually said, and which channel. 0.63.0: SuperNotify keeps
 * `spoken_message` only in the envelopes of the voice transports (envelope.contents, minimal),
 * so that key - not the channel's name - says which channel spoke; the name is the fallback for
 * older archives.
 */
function snArchiveSpokenBy(doc) {
  for (const [name, res] of Object.entries((doc && doc.deliveries) || {})) {
    if (!snIsObj(res)) continue;
    for (const call of res.success || []) {
      if (!snIsObj(call)) continue;
      const voice = Object.prototype.hasOwnProperty.call(call, "spoken_message") || name.includes("alexa") || name.includes("tts");
      if (!voice) continue;
      let said = call.spoken_message || null;
      if (!said) {
        for (const c of call.calls || []) {
          if (snIsObj(c) && (c.action_data || {}).message) { said = c.action_data.message; break; }
        }
      }
      said = said || call.message;
      if (said) return { text: snCut(snSquash(said), SN_ARCHIVE_SPOKEN_CHARS), name };
    }
  }
  return null;
}

function snArchiveWhispered(doc) {
  for (const res of Object.values((doc && doc.deliveries) || {})) {
    if (!snIsObj(res)) continue;
    for (const call of res.success || []) {
      if (snIsObj(call) && String(((call.data || {}).message_template) || "").includes("whispered")) return true;
    }
  }
  return false;
}

/**
 * 0.90.0: the config entry of the Appliance Autonotify appliance that sent this notification, or
 * null. Autonotify tags its pushes `appliance_<entry_id>` (`_end` for the end of the cycle); only
 * the full document has it (extra_data), the enquire_archive summary does not.
 */
function snArchiveAppliance(doc) {
  const tag = String((((doc && doc.extra_data) || {}).mobile_push_notification_tag) || "");
  const m = /^appliance_([0-9a-z]+?)(?:_end)?$/i.exec(tag);
  return m ? m[1] : null;
}

/** 0.90.0: the names of the Autonotify appliances - their config entry titles, read once. */
const snAppliances = {
  names: null,  // entry_id -> title
  loading: null,
  /**
   * 1.0.0: the Autonotify config entries, read now ([] when they cannot be read) - the one read for the
   * dashboard strategy, the appliances card (snAppl.ensure) and the names here, which it keeps current.
   */
  read(hass) {
    return Promise.resolve()
      .then(() => snWS(hass, { type: "config_entries/get", domain: "appliance_autonotify" }))
      .then((list) => (Array.isArray(list) ? list : []), () => [])
      .then((list) => {
        this.names = Object.fromEntries(list.filter((e) => e && e.entry_id).map((e) => [e.entry_id, e.title || ""]));
        return list;
      });
  },
  load(hass) {
    if (this.names) return Promise.resolve(this.names);
    if (!this.loading) this.loading = this.read(hass).then(() => this.names);
    return this.loading;
  },
  label(entry) {
    const n = this.names && this.names[entry];
    return `🧺 Autonotify${n ? ` · ${n}` : ""}`;
  },
};

/**
 * 1.0.0: what an index row of a full document and of a summary have in common - id, time, title, the
 * message without the title, priority and outcome. Returns the row and the flattened body.
 */
function snArchiveItemHead(src, title, message, light) {
  let body = message;
  if (title && body.startsWith(title)) body = body.slice(title.length);
  body = snSquash(body);
  // the full id travels in `fid`, for the detail; `id` stays the 8 characters shown
  const item = { id: String(src.id || "").slice(0, 8), fid: String(src.id || ""), t: snArchiveStamp(src), ti: title };
  if (light) item.light = true;
  if (body) {
    item.m = snCut(body, SN_ARCHIVE_MESSAGE_CHARS);
    if (snLen(body) > SN_ARCHIVE_MESSAGE_CHARS) item.mt = true;
  }
  if (src.priority && src.priority !== "medium") item.p = src.priority;
  if (src.outcome && src.outcome !== "success") item.o = src.outcome;
  return { item, body };
}

/** One row of the archive index (the compact format the archive card lists). */
function snArchiveItem(doc, chan, scen) {
  const message = String(doc.message || "").trim();
  const title = snArchiveTitle(doc, message);
  const { item, body } = snArchiveItemHead(doc, title, message);
  for (const [key, field] of [["d", "delivered"], ["f", "failed"], ["s", "skipped"], ["mi", "missed"]]) {
    const val = parseInt(doc[field] || 0, 10);
    if (val) item[key] = val;
  }
  const chans = snArchiveChannels(doc, chan);
  if (chans.length) item.c = chans;
  const sc = doc.selected_scenario_names || [];
  if (sc.length) item.sc = sc.slice(0, 6).map((s) => scen.id(s));
  const ms = (doc.stats || {}).total_duration_ms;
  if (typeof ms === "number" && ms) item.ms = Math.round(ms * 10) / 10;
  if (snArchiveWhispered(doc)) item.w = true;
  const apl = snArchiveAppliance(doc);
  if (apl) item.apl = apl;
  const spk = snArchiveSpokenBy(doc);
  const said = spk && spk.text;
  if (said) {
    const flat = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    const fs = flat(said);
    const same = [flat(message), flat(body), flat(title)].filter(Boolean)
      .some((f) => fs.startsWith(snCut(f, snLen(fs))) || f.startsWith(fs));
    if (fs && !same) { item.sp = said; item.spn = spk.name; }
  }
  return item;
}

/** 0.86.0: what the light list keeps of a summary (provenance and presence only serve the detail). */
function snArchiveLightRow(sum) {
  const deliveries = {};
  for (const [name, res] of Object.entries(sum.deliveries || {})) {
    if (!snIsObj(res)) continue;
    const o = {};
    if ("skipped" in res) o.skipped = snIsObj(res.skipped) ? (res.skipped.suppression_reason || res.skipped.skip_reason || "") : (res.skipped || "");
    for (const k of ["success", "error", "suppressed"]) if (res[k]) o[k] = Array.isArray(res[k]) ? res[k].length : res[k];
    if (Array.isArray(res.reasons) && res.reasons.length) o.reasons = res.reasons.slice(0, 1);
    deliveries[name] = o;
  }
  const row = { id: String(sum.id || ""), created: sum.created, message: sum.message, priority: sum.priority,
    outcome: sum.outcome, deliveries };
  // the summary has the title alone; a full document has it in condition_variables
  const title = sum.title || ((sum.condition_variables || {}).notification_title);
  if (title) row.title = title;
  const sc = sum.scenarios || sum.selected_scenario_names;
  if (Array.isArray(sc) && sc.length) row.scenarios = sc.slice(0, 6);
  return row;
}

/** 0.86.0: the compact index row of a light (summary) notification - as snArchiveItem, without
 * what the summary does not have (missed count, spoken text, whisper, duration). */
function snArchiveItemSummary(row, chan, scen) {
  const message = String(row.message || "").trim();
  const title = row.title ? snCut(row.title, 120) : snCut(message.split("\n")[0], 120);
  const { item } = snArchiveItemHead(row, title, message, true);
  const reason = snArchiveReason;
  const c = [];
  let d = 0, f = 0, sk = 0;
  for (const [name, res] of Object.entries(row.deliveries || {})) {
    if (!snIsObj(res)) continue;
    const i = chan.id(name);
    if ("skipped" in res) { sk++; const r = reason(res.skipped); c.push(r ? [i, "s", r] : [i, "s"]); continue; }
    if (res.error) { f++; c.push([i, "e"]); continue; }
    if (res.success) { d++; c.push(i); continue; }
    sk++;
    const r = reason((res.reasons || [])[0]);
    c.push(r ? [i, "s", r] : [i, "s"]);
  }
  if (c.length) item.c = c;
  if (d) item.d = d;
  if (f) item.f = f;
  if (sk) item.s = sk;
  if (Array.isArray(row.scenarios) && row.scenarios.length) item.sc = row.scenarios.map((x) => scen.id(x));
  return item;
}

/**
 * 0.86.0: critical and high notifications over the whole archive. How many per day comes from
 * enquire_archive verbosity daily (shared with the stats card, kept in this browser); then only
 * the days that have some are read, as summaries, and their rows kept here - a finished day is
 * never read again. `counts` is null until known, or when this SuperNotify has no daily.
 */
/**
 * 1.0.0: a JSON value kept in this browser (localStorage). load() gives `def()` when nothing is kept, the
 * storage is not available (private mode) or the value is broken / fails `ok`; save() ignores a full storage.
 */
function snStore(key, def, ok = (c) => c != null) {
  return {
    load() {
      try {
        const c = JSON.parse(window.localStorage.getItem(key) || "null");
        if (ok(c)) return c;
      } catch (e) { /* private mode or a broken cache */ }
      return def();
    },
    save(c) {
      try { window.localStorage.setItem(key, JSON.stringify(c)); } catch (e) { /* full or private */ }
    },
  };
}
const snDaysOk = (c) => !!(c && c.v === 1 && c.days && typeof c.days === "object");

const SN_PRIO_KEY = "supernotify-archive-prio";
const snArchivePrio = {
  counts: null, days: 0, ver: 0, busy: null, at: 0,

  _store: snStore(SN_PRIO_KEY, () => ({ v: 1, days: {} }), snDaysOk),
  _load() { return this._store.load(); },
  _save(c) { this._store.save(c); },

  /** Read again at most every `minMs` (default 5 min), or now with force. */
  refresh(hass, force, minMs = 300000) {
    if (this.busy) return this.busy;
    if (!force && this.at && Date.now() - this.at < minMs) return Promise.resolve();
    this.at = Date.now();
    this.busy = (async () => {
      if (snStatsDaily.busy) await snStatsDaily.busy.catch(() => {});
      const from = new Date(Date.now() - SN_PRIO_DAYS * 86400000);
      const fromKey = snDayKey(from);
      const all = await snStatsDaily.get(hass, from.getTime());
      if (!all) { this.counts = null; return; }
      const days = all.filter((d) => d && d.date >= fromKey); // the stats card may have read a longer window
      const c = this._load();
      const keep = {};
      const counts = { critical: 0, high: 0 };
      for (const d of days) {
        const pr = (d && d.priority) || {};
        counts.critical += +pr.critical || 0;
        counts.high += +pr.high || 0;
      }
      // 0.89.0: SuperNotify >= 2.14 filters by priority itself - one call for the whole window,
      // read again only when the daily totals change
      const svc = hass.services && hass.services.supernotify && hass.services.supernotify.enquire_archive;
      if (svc && svc.fields && svc.fields.priority) {
        const sig = `${fromKey}|${counts.critical}|${counts.high}`;
        if (!(c.one && c.sig === sig)) {
          let rows = [];
          if (counts.critical || counts.high) {
            const r = await snWS(hass, { type: "call_service", domain: "supernotify", service: "enquire_archive",
              service_data: { verbosity: "summary", after: from.toISOString(), priority: ["critical", "high"], limit: 5000 },
              return_response: true }, 60000);
            rows = ((r && r.response && r.response.notifications) || []).filter(snIsObj)
              .filter((x) => x.priority === "critical" || x.priority === "high").map(snArchiveLightRow);
          }
          c.days = { all: { n: counts, rows } };
          c.one = true;
          c.sig = sig;
          this._save(c); // 1.0.0 (perf): written only when the rows were read again
        }
        this.counts = counts;
        this.days = days.length;
        this.ver += 1;
        window.dispatchEvent(new CustomEvent("supernotify-archive"));
        return;
      }
      if (c.one) { c.days = {}; c.one = false; } // back on an older SuperNotify
      for (const d of days) {
        const pr = (d && d.priority) || {};
        const n = { critical: +pr.critical || 0, high: +pr.high || 0 };
        if (!d.date || (!n.critical && !n.high)) continue;
        const old = c.days[d.date];
        if (old && old.n && old.n.critical === n.critical && old.n.high === n.high) { keep[d.date] = old; continue; }
        const start = new Date(`${d.date}T00:00:00`);
        const end = new Date(start); end.setDate(end.getDate() + 1);
        const r = await snWS(hass, { type: "call_service", domain: "supernotify", service: "enquire_archive",
          service_data: { verbosity: "summary", after: start.toISOString(), before: end.toISOString(), limit: 5000 },
          return_response: true }, 60000);
        const rows = ((r && r.response && r.response.notifications) || []).filter(snIsObj)
          .filter((x) => x.priority === "critical" || x.priority === "high").map(snArchiveLightRow);
        keep[d.date] = { n, rows };
      }
      c.days = keep;
      this._save(c);
      this.counts = counts;
      this.days = days.length;
      this.ver += 1;
      window.dispatchEvent(new CustomEvent("supernotify-archive"));
    })().catch(() => { /* counts stay as they were */ }).finally(() => { this.busy = null; });
    return this.busy;
  },

  /** The kept rows of one priority, newest first. */
  rows(p) {
    const c = this._load();
    return Object.values(c.days).flatMap((d) => d.rows || []).filter((x) => x.priority === p).sort(snByCreatedDesc);
  },
};

function snArchivePool() {
  const names = [];
  const index = new Map();
  return {
    names,
    id(name) {
      name = String(name);
      if (!index.has(name)) { index.set(name, names.length); names.push(name); }
      return index.get(name);
    },
  };
}

/** {category: [values]} without empty categories; takes an object or a list of objects. */
function snArchiveTargets(target) {
  const out = {};
  for (const t of Array.isArray(target) ? target : [target]) {
    if (!snIsObj(t)) continue;
    for (const [cat, vals] of Object.entries(t)) {
      for (let v of Array.isArray(vals) ? vals : [vals]) {
        if (v === null || v === undefined) continue;
        const bucket = out[cat] || (out[cat] = []);
        v = snArchiveShort(v, 80);
        if (!bucket.includes(v)) bucket.push(v);
      }
    }
  }
  return out;
}

function snArchiveDelivery(name, res) {
  const d = { n: name };
  if (!snIsObj(res)) { d.r = "?"; return d; }
  let envelopes = [];
  if (snTruthy(res.error)) { d.r = "err"; envelopes = res.error || []; }
  else if (snTruthy(res.success)) { d.r = "ok"; envelopes = res.success || []; }
  else if (snTruthy(res.suppressed)) { d.r = "supp"; envelopes = res.suppressed || []; }
  else {
    const skipped = snIsObj(res.skipped) ? res.skipped : {};
    d.r = "skip";
    if (skipped.suppression_reason) d.why = String(skipped.suppression_reason);
    if (skipped.target_required) d.tr = String(skipped.target_required);
    const tg = snArchiveTargets(skipped.targets || []);
    if (Object.keys(tg).length) d.tg = tg;
    return d;
  }
  const targets = [];
  const errors = [];
  let calls = 0;
  for (const env of envelopes) {
    if (!snIsObj(env)) continue;
    if (env.target) targets.push(env.target);
    if (env.skip_reason && !("why" in d)) d.why = String(env.skip_reason);
    calls += (env.calls || []).length;
    for (const call of env.failedcalls || []) {
      if (snIsObj(call) && call.exception) errors.push(snArchiveShort(call.exception));
    }
  }
  const tg = snArchiveTargets(targets);
  if (Object.keys(tg).length) d.tg = tg;
  if (calls) d.calls = calls;
  if (errors.length) d.err = errors.slice(0, 3);
  return d;
}

function snArchiveProvenance(doc) {
  for (const prov of [doc.delivery_provenance, (doc.debug_trace || {}).delivery_provenance]) {
    if (snIsObj(prov) && Object.keys(prov).length) {
      const out = {};
      for (const [k, v] of Object.entries(prov)) if (snIsObj(v)) out[k] = v;
      return out;
    }
  }
  return null;
}

function snArchiveTrace(doc) {
  const trace = doc.debug_trace;
  if (!snIsObj(trace)) return null;
  const out = {};
  const sel = trace.delivery_selection;
  if (snIsObj(sel) && Object.keys(sel).length) {
    out.sel = {};
    for (const [k, v] of Object.entries(sel)) out.sel[k] = Array.isArray(v) ? [...v] : v;
  }
  const res = trace.resolved;
  if (snIsObj(res) && Object.keys(res).length) {
    const chains = {};
    for (const [name, stages] of Object.entries(res)) {
      if (!snIsObj(stages)) continue;
      const chain = [];
      for (const [stage, value] of Object.entries(stages)) {
        if (value === "NO_CHANGE") continue;
        chain.push([stage, (snIsObj(value) || Array.isArray(value)) ? snArchiveTargets(value) : snArchiveShort(value)]);
      }
      if (chain.length) chains[name] = chain;
    }
    if (Object.keys(chains).length) out.res = chains;
  }
  const exc = trace.delivery_exceptions;
  if (snIsObj(exc) && Object.keys(exc).length) {
    out.exc = {};
    for (const [k, v] of Object.entries(exc)) out.exc[k] = snArchiveShort(snPyJson(v), 300);
  }
  return Object.keys(out).length ? out : null;
}

/** The detail of one notification, in the format the why engine reads. */
function snArchiveDetail(doc) {
  const message = String(doc.message || "").trim();
  const out = {
    id: doc.id, t: snArchiveStamp(doc), ti: snArchiveTitle(doc, message),
    m: snArchiveShort(message, SN_ARCHIVE_DETAIL_TEXT), p: doc.priority || "medium",
    o: doc.outcome || "", sel: doc.delivery_selection || "", v: doc.version || "",
  };
  if (doc.spoken_message) out.sp = snArchiveShort(doc.spoken_message, SN_ARCHIVE_DETAIL_TEXT);
  if (doc.dupe) out.dupe = true;
  const apl = snArchiveAppliance(doc);
  if (apl) out.apl = apl;
  const missed = parseInt(doc.missed || 0, 10);
  if (missed) out.mi = missed;
  const scen = {};
  for (const [key, field] of [["on", "enabled_scenarios"], ["sel", "selected_scenario_names"],
    ["ap", "applied_scenario_names"], ["rq", "required_scenario_names"], ["cs", "constrain_scenario_names"]]) {
    let val = doc[field];
    if (snIsObj(val)) val = Object.keys(val);
    if (snTruthy(val)) scen[key] = [...val];
  }
  if (Object.keys(scen).length) out.sc = scen;
  const occ = doc.occupancy || {};
  const flags = ((doc.condition_variables || {}).occupancy) || [];
  const home = (occ.home || []).filter(snIsObj).map((p) => p.person);
  const away = (occ.not_home || []).filter(snIsObj).map((p) => p.person);
  if (home.length || away.length || flags.length) out.occ = { home, away, flags: [...flags] };
  const overrides = {};
  for (const [name, ov] of Object.entries(doc.delivery_overrides || {})) {
    if (!snIsObj(ov)) continue;
    const entry = { en: ov.enabled !== false };
    const tg = snArchiveTargets(ov.target || {});
    if (Object.keys(tg).length) entry.tg = tg;
    if (snTruthy(ov.data)) entry.data = Object.keys(ov.data).map(String).sort().slice(0, 8);
    overrides[name] = entry;
  }
  if (Object.keys(overrides).length) out.ov = overrides;
  out.dl = Object.entries(doc.deliveries || {}).map(([n, r]) => snArchiveDelivery(n, r));
  if (snTruthy(doc.delivery_exceptions)) {
    out.dx = snArchiveShort(snPyJson(doc.delivery_exceptions), 400);
  }
  const ctx = doc.original_context || {};
  if (snIsObj(ctx) && ctx.id) {
    out.ctx = {};
    for (const k of ["id", "parent_id", "user_id", "user"]) if (ctx[k]) out.ctx[k] = ctx[k];
  }
  // 0.61.0: targets no channel took, names that do not exist, timings
  const flat = (v) => (snIsObj(v) ? Object.values(v).flat() : Array.isArray(v) ? v : []).map(String).filter(Boolean);
  const ua = flat(doc.unassigned_targets).concat(flat(doc.uncategorized_targets));
  if (ua.length) out.ua = [...new Set(ua)].slice(0, 12);
  if (snIsObj(doc.unknown_names)) {
    const un = Object.entries(doc.unknown_names).filter(([, v]) => Array.isArray(v) && v.length).map(([k, v]) => `${k}: ${v.join(", ")}`);
    if (un.length) out.un = un;
  }
  if (snIsObj(doc.stats) && doc.stats.total_duration_ms != null) {
    out.stt = { ms: doc.stats.total_duration_ms, slow: doc.stats.slowest_delivery || "", rate: doc.stats.delivery_success_rate };
  }
  const trace = snArchiveTrace(doc);
  if (trace) out.trace = trace;
  const prov = snArchiveProvenance(doc);
  if (prov) out.prov = prov;
  return out;
}

/**
 * 0.76.1: hass.callWS with a time limit. A read sent while the page was still connecting could stay
 * unanswered, and a card waiting on it never asked again; now it fails after `ms` and the next
 * update retries.
 */
function snWS(hass, msg, ms) {
  // 1.4.0: an action for administrators, asked by anyone else, is refused here - Home Assistant would refuse
  // it anyway, after a round trip and an error in its log
  if (msg && msg.type === "call_service" && msg.domain === "supernotify" && SN_ADMIN_ACTIONS.has(msg.service) && !snIsAdmin(hass)) {
    return Promise.reject({ code: "unauthorized", message: "admin only" });
  }
  // SuperNotify's own websocket commands (the delivery editor) are for administrators too
  if (msg && typeof msg.type === "string" && msg.type.startsWith("supernotify/") && !snIsAdmin(hass)) {
    return Promise.reject({ code: "unauthorized", message: "admin only" });
  }
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), ms || 20000);
    Promise.resolve(hass.callWS(msg)).then((v) => { clearTimeout(timer); resolve(v); }, (e) => { clearTimeout(timer); reject(e); });
  });
}
/**
 * Shared read of the supernotify enquire_* services (0.57.0). Cards on the same dashboard ask
 * for the same data (last notification, active scenarios, snoozes) and their timers start
 * together, so one call is shared: a request in flight, or answered less than SN_ENQ_TTL ms
 * ago, is reused. Every caller gets its own copy of the answer. snEnquireBust() forgets
 * everything after an action that changes the data (snooze, clear, send) and tells the other
 * cards to read again ("supernotify-refresh" on window).
 */
const SN_ENQ = new Map();
const SN_ENQ_TTL = 2500;
function snEnquire(hass, service, data) {
  snLiveEnsure(hass);
  const key = service + "|" + JSON.stringify(data || {});
  const now = Date.now();
  let hit = SN_ENQ.get(key);
  if (!(hit && now - hit.t < SN_ENQ_TTL)) {
    const p = snWS(hass, {
      type: "call_service", domain: "supernotify", service,
      service_data: data || {}, return_response: true,
    }, 10000);
    hit = { t: now, p };
    SN_ENQ.set(key, hit);
    p.catch(() => { if (SN_ENQ.get(key) === hit) SN_ENQ.delete(key); });
  }
  // every caller its own copy (some add to what they get); 1.0.0 (perf): structuredClone
  return hit.p.then((r) => (r == null ? r : typeof structuredClone === "function" ? structuredClone(r) : JSON.parse(JSON.stringify(r))));
}
/**
 * Live updates (0.61.0): SuperNotify (>= 2.10.3) fires `supernotify_notification` once a
 * notification is done and archived - also when nothing was delivered, which the
 * notifications counter does not count. One subscription per page: the archive store reads
 * the newest entries and every card reads its enquire_* data again straight away, instead of
 * waiting for its poll. Subscribing to a custom event needs an admin user; for anyone else
 * the cards keep polling as before.
 */
const snLive = { state: "", hass: null };
function snLiveEnsure(hass) {
  if (!hass) return;
  snLive.hass = hass;
  if (snLive.state || !hass.connection || !hass.connection.subscribeEvents) return;
  if (!snAccess(hass).live) { snLive.state = "no-admin"; return; }
  snLive.state = "pending";
  Promise.resolve(hass.connection.subscribeEvents(() => {
    snArchiveStore.poke(snLive.hass);
    snEnquireBust(300);
  }, "supernotify_notification")).then(() => { snLive.state = "on"; }).catch(() => { snLive.state = "denied"; });
}

function snEnquireBust(delay) {
  SN_ENQ.clear();
  snActive.t = 0; // a change made from a card: read the active scenarios again too
  const fire = () => { SN_ENQ.clear(); window.dispatchEvent(new CustomEvent("supernotify-refresh")); };
  if (delay) setTimeout(fire, delay); else fire();
}

/** 1.0.0 (perf): what identifies a list of archived notifications - ids and creation times. */
function snArchiveSig(list) {
  let s = "";
  for (const d of list) s += `${d.id}|${d.created}\n`;
  return s;
}

/**
 * Newest first, by the ISO creation time: by the moment, not the text - the offset changes at the
 * end of summer time and localeCompare puts "." (microseconds) before "+"; an unreadable time goes last.
 */
function snByCreatedDesc(a, b) {
  const t = (d) => { const v = Date.parse(d.created || ""); return Number.isFinite(v) ? v : -Infinity; };
  return (t(b) - t(a)) || String(b.created || "").localeCompare(String(a.created || ""));
}

// 1.0.0: the two lists of snArchiveStore (full documents / light summaries) - their fields and what they ask
const SN_ARCHIVE_SLOTS = {
  full: { list: "docs", limit: "limit", stamp: "stamp", fetched: "fetched", loading: "loading", at: "loadingAt", run: "run",
    max: 100, def: 40, data: {}, err: true },
  light: { list: "light", limit: "lightLimit", stamp: "lightStamp", fetched: "lightFetched", loading: "lightLoading", at: "lightAt",
    run: "lightRun", max: SN_ARCHIVE_LIGHT_MAX, def: SN_ARCHIVE_LIGHT, data: { verbosity: "summary" }, row: snArchiveLightRow },
};

const snArchiveStore = {
  docs: [],            // archived notifications, newest first
  limit: 0,
  stamp: undefined,    // last_updated of the trigger entity at the last fetch
  loading: null,
  error: null,
  fetched: null,       // Date of the last successful fetch
  index: null,         // cached compact index, rebuilt when docs change
  version: 0,          // bumped on every fetch, so a card that missed the event still redraws
  pokes: 0,            // 0.61.0: bumped by the supernotify_notification event (snLive)
  trigger: null,
  // 0.86.0: the light list - enquire_archive verbosity summary, ~1 KB a notification
  light: [],           // summary rows, newest first, trimmed to what the list shows
  lightLimit: 0,
  lightStamp: undefined,
  lightFetched: null,
  lightLoading: null,
  extra: new Map(),    // full documents read one by one (a notification opened from the light list)

  /** A notification just finished (live event): read the newest entries now. */
  poke(hass) {
    this.pokes += 1;
    if (hass && this.fetched) this.ensure(hass, this.limit, this.trigger);
    if (hass && this.lightFetched) this.ensureLight(hass, this.lightLimit, this.trigger);
  },

  /** The full document of a notification, if this browser has it (list or opened). */
  findDoc(id) {
    const want = String(id || "");
    if (!want) return null;
    return this.docs.find((d) => d.id === want) || this.extra.get(want)
      || this.docs.find((d) => String(d.id || "").startsWith(want))
      || [...this.extra.values()].find((d) => String(d.id || "").startsWith(want)) || null;
  },

  /**
   * 0.86.0: keep the light list current - first `limit` notifications as summaries, then only
   * the newest few. Only what the list draws is kept (no provenance, no presence).
   */
  ensureLight(hass, limit, trigger) {
    this._sync(hass, "light", limit, trigger);
  },

  /**
   * 1.0.0 (perf): the store changed - one "supernotify-archive" for the readings that end together
   * (the full and the light list answer in the same tick), not one each.
   */
  _changed() {
    this.version += 1;
    if (this._fireQ) return;
    this._fireQ = true;
    queueMicrotask(() => { this._fireQ = false; window.dispatchEvent(new CustomEvent("supernotify-archive")); });
  },

  async _call(hass, data) {
    const r = await snWS(hass, {
      type: "call_service", domain: "supernotify", service: "enquire_archive",
      service_data: data, return_response: true,
    });
    return (r && r.response) || {};
  },

  /** Keep the store current for this card: first load, then only the newest few. */
  ensure(hass, limit, trigger) {
    snLiveEnsure(hass);
    this._sync(hass, "full", limit, trigger);
  },

  /**
   * 1.0.0: one reading for both lists (SN_ARCHIVE_SLOTS says which fields): first `limit`, then only the newest
   * few when the trigger entity or a live event says something changed.
   */
  _sync(hass, slot, limit, trigger) {
    if (!snAccess(hass).archive) return; // 1.4.0: the archive is for administrators
    const k = SN_ARCHIVE_SLOTS[slot];
    if (trigger) this.trigger = trigger;
    const st = hass.states[trigger || this.trigger || "sensor.supernotify_notifications"];
    const stamp = (st ? st.last_updated : "none") + "|" + this.pokes;
    const want = Math.max(1, Math.min(k.max, limit || k.def));
    // 0.74.1: a reading that never answered (e.g. made while the page was still connecting)
    // is given up after 20 s, so the next update tries again
    if (this[k.loading] && Date.now() - (this[k.at] || 0) < 20000) return;
    let data = null;
    if (!this[k.fetched] || want > this[k.limit]) data = { ...k.data, limit: want };
    else if (stamp !== this[k.stamp]) data = { ...k.data, limit: SN_ARCHIVE_REFRESH };
    if (!data) return;
    this[k.limit] = Math.max(this[k.limit], want);
    this[k.stamp] = stamp;
    const run = (this[k.run] || 0) + 1;
    this[k.run] = run;
    this[k.at] = Date.now();
    let changed = !this[k.fetched];
    const err0 = this.error;
    this[k.loading] = this._call(hass, data).then((resp) => {
      if (run !== this[k.run]) return; // a newer reading replaced this one
      let got = (resp.notifications || []).filter(snIsObj);
      if (k.row) got = got.map(k.row);
      const seen = new Set(got.map((d) => d.id));
      const merged = got.concat(this[k.list].filter((d) => !seen.has(d.id)));
      merged.sort(snByCreatedDesc);
      const next = merged.slice(0, this[k.limit]);
      // 1.0.0 (perf): index and event only when the set of notifications changed (not after another card's read)
      if (changed || snArchiveSig(next) !== snArchiveSig(this[k.list])) { this[k.list] = next; changed = true; }
      if (k.err) this.error = null;
      this[k.fetched] = new Date();
    }).catch((e) => {
      // the light list: the next update asks again
      if (k.err && run === this[k.run]) this.error = (e && e.message) || String(e);
    }).finally(() => {
      if (run !== this[k.run]) return;
      this[k.loading] = null;
      if (changed || (k.err && this.error !== err0)) { this.index = null; this._changed(); }
    });
  },

  /** The compact index the cards already know, built from the store. */
  getIndex() {
    if (!this.fetched && !this.error) return { items: [], chan: [], scen: [], loading: true };
    if (!this.index) {
      const chan = snArchivePool();
      const scen = snArchivePool();
      const items = [];
      for (const doc of this.docs) {
        try { items.push(snArchiveItem(doc, chan, scen)); } catch (e) { /* one bad file never empties the list */ }
      }
      // 0.86.0: then the light list, for what the full documents do not cover; a notification
      // already opened is drawn from its full document
      const have = new Set(this.docs.map((d) => String(d.id || "")));
      for (const row of this.light) {
        if (have.has(row.id)) continue;
        const full = this.extra.get(row.id);
        try { items.push(full ? snArchiveItem(full, chan, scen) : snArchiveItemSummary(row, chan, scen)); } catch (e) { /* skip */ }
      }
      items.sort((a, b) => (b.t || 0) - (a.t || 0));
      this.index = { items, chan: chan.names, scen: scen.names,
        generated: this.fetched ? this.fetched.toISOString() : null };
    }
    return { ...this.index, error: this.error && !this.docs.length ? this.error : null };
  },

  /**
   * The archived notification whose id starts with this, from the store or from the action.
   * 1.0.0 (perf): `quiet` (the appliances card) - a document read from the action is not kept
   * here, so the archive card's list is not rebuilt for reads it does not show.
   */
  async doc(hass, id, quiet) {
    const wanted = String(id || "").toLowerCase();
    const found = this.docs.find((d) => String(d.id || "").toLowerCase().startsWith(wanted))
      || [...this.extra.values()].find((d) => String(d.id || "").toLowerCase().startsWith(wanted));
    if (found) return found;
    // 0.86.0: a notification of the light list - the action wants the whole id
    const row = this.light.find((d) => String(d.id || "").toLowerCase().startsWith(wanted));
    try {
      const resp = await this._call(hass, { id: row ? row.id : wanted, verbosity: "standard" });
      if (!(snIsObj(resp) && resp.id)) return null;
      if (quiet) return resp;
      this.extra.set(String(resp.id), resp);
      if (this.extra.size > 60) this.extra.delete(this.extra.keys().next().value);
      this.index = null;
      return resp;
    } catch (e) {
      // archive_entry_not_found comes back as a service_validation_error: the file was
      // purged since the list was read, or the id never existed
      if (e && (e.code === "service_validation_error" || String(e.code || e.message || "").includes("not_found"))) return null;
      throw e;
    }
  },
};

/* ════════════════════════════════════════════════════════════════════════
 * Redraw only when something the card looked at changed (0.47.0)
 *
 * Home Assistant hands every card a new `hass` on every state change in the
 * house, a temperature sensor included: the cards used to rescan all states and
 * rebuild their lists each time. Now each card reads hass through a proxy that
 * notes which entities it looked at; on the next update the card redraws only
 * when one of those state objects was replaced (HA replaces them on change), the
 * entity list grew or shrank (a card that scans it), language, theme, entity
 * registry or services changed, or a minute went by (relative times, current band).
 * ════════════════════════════════════════════════════════════════════════ */
function snTracker() {
  return { keys: new Set(), scanned: false, snap: null };
}

// 0.92.0 (perf): HA hands every card the same (immutable) states object for one update: count its
// entities once for the whole page instead of twice per card per update (3000+ keys each time).
const snCountW = new WeakMap();
function snCount(states) {
  let n = snCountW.get(states);
  if (n === undefined) { n = Object.keys(states).length; snCountW.set(states, n); }
  return n;
}
// 0.92.0 (perf): the tracked states proxy answers these two symbols - the raw states object (to key
// page-wide caches on it) and "this card scans the entity list" without listing it again.
const SN_RAW = Symbol("snRaw");
const SN_SCAN = Symbol("snScan");
function snRawStates(states) {
  return (states && states[SN_RAW]) || states;
}

function snTrackedHass(hass, tr) {
  if (!hass || !hass.states) return hass;
  const states = new Proxy(hass.states, {
    get(t, k) {
      if (typeof k === "string") { tr.keys.add(k); return t[k]; }
      if (k === SN_RAW) return t;
      if (k === SN_SCAN) { tr.scanned = true; return true; }
      return t[k];
    },
    has(t, k) { if (typeof k === "string") tr.keys.add(k); return k in t; },
    ownKeys(t) { tr.scanned = true; return Reflect.ownKeys(t); },
  });
  // 1.0.0 (perf): one bound copy of each function per hass object, shared by every card
  let bound = snBoundW.get(hass);
  if (!bound) { bound = new Map(); snBoundW.set(hass, bound); }
  return new Proxy(hass, {
    get(t, k) {
      if (k === "states") return states;
      const v = t[k];
      if (typeof v !== "function") return v;
      let b = bound.get(k);
      if (!b || b.f !== v) { b = { f: v, b: v.bind(t) }; bound.set(k, b); }
      return b.b;
    },
  });
}
const snBoundW = new WeakMap();

function snChanged(tr, hass) {
  const p = tr.snap;
  if (!p || !hass || !hass.states) return true;
  if (p.lang !== hass.language || p.themes !== hass.themes || p.entities !== hass.entities ||
      p.services !== hass.services || p.minute !== Math.floor(Date.now() / 60000) || p.act !== snActive.v) return true;
  if (tr.scanned && p.count !== snCount(hass.states)) return true;
  if (tr.keys.size !== p.objs.size) return true; // the card looked at something new
  for (const [k, obj] of p.objs) if (hass.states[k] !== obj) return true;
  return false;
}

function snSnap(tr, hass) {
  if (!hass || !hass.states) return;
  const objs = new Map();
  for (const k of tr.keys) objs.set(k, hass.states[k]);
  tr.snap = {
    objs, lang: hass.language, themes: hass.themes, entities: hass.entities, services: hass.services,
    minute: Math.floor(Date.now() / 60000), count: tr.scanned ? snCount(hass.states) : 0,
    act: snActive.v,
  };
}

/** A camera's friendly name, or its entity_id without "camera.". */
function snCameraName(hass, id) {
  return snFname(hass, id, String(id || "").replace(/^camera\./, ""));
}

/** A scenario's readable name from its switch, as the why-card shows it. */
function snScenarioName(hass, name) {
  const st = hass && hass.states && hass.states[`switch.supernotify_scenario_${name}`];
  return (st && snCleanName(st.attributes.friendly_name, name)) || name;
}

/**
 * Ask a supernotify-archive-card (or its alias supernotify-why-card) on the page to show one
 * notification (archive id or its 8-char prefix). Returns false when there is no such card to answer.
 */
function snWhyOpen(id) {
  if (!id || !window.__snWhyCards) return false;
  window.dispatchEvent(new CustomEvent("supernotify-why", { detail: { id } }));
  return true;
}

/** "3 min ago" style relative label from a Date (i18n via T). */
function snAgo(date, T) {
  const m = Math.floor((Date.now() - date.getTime()) / 60000);
  if (m < 1) return T.ago_now;
  if (m < 60) return `${m} ${T.ago_min}`;
  const hh = snHm(date);
  if (m < 1440) return `${Math.floor(m / 60)} ${T.ago_h} · ${hh}`;
  return `${snPad2(date.getDate())}/${snPad2(date.getMonth() + 1)} ${hh}`;
}

/**
 * Lists that flow into as many columns as fit the card's own width: one on a
 * phone or in a narrow dashboard section, two or three in a wide one. Headings,
 * summaries and empty states (the direct children listed below) span the row.
 */
const SN_FLOW_CSS = `
  :host { display: block; container-type: inline-size; }
  .flow { display: grid; column-gap: 18px; align-items: start;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); }
  .flow > .sec, .flow > .grp, .flow > .day, .flow > .incsum, .flow > .rst, .flow > .empty,
  .flow > .badge, .flow > .tag, .flow > .err { grid-column: 1 / -1; }
`;

/**
 * Shared CSS for the small pill on/off switch used by the toggle-able
 * delivery/transport/recipient rows (same look as automations-card's
 * enable/disable switch).
 */
const SN_SWITCH_CSS = `
  .sw { position: relative; width: 40px; height: 22px; flex: none; }
  .sw input { opacity: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
  .sw .sl { position: absolute; inset: 0; border-radius: 999px; background: var(--sn-sw-line, #ccc);
    pointer-events: none; transition: background .15s; }
  .sw .sl::after { content: ""; position: absolute; top: 3px; left: 3px; width: 16px;
    height: 16px; border-radius: 50%; background: #fff; transition: left .15s; }
  .sw input:checked + .sl { background: var(--sn-sw-on, #03a9f4); }
  .sw input:checked + .sl::after { left: 21px; }
`;

/** The on/off pill of a list row (delivery, transport, recipient, scenario): SN_SWITCH_CSS draws it. */
function snSwitchHtml(p, id, on, label, title) {
  return `<label class="sw" data-id="${snEsc(id)}" style="--sn-sw-line:${p.line};--sn-sw-on:${p.brand}">
          <input type="checkbox" ${on ? "checked" : ""} aria-label="${snEsc(label)}"${title ? ` title="${title}"` : ""}>
          <span class="sl"></span>
        </label>`;
}

/** 1.0.0: the CSS the deliveries, transports and recipients lists share (each card adds its own after it). */
function snListCss(p) {
  return `:host { display: block; }
        ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
        .row { display: flex; align-items: center; gap: 12px; padding: 10px 8px; position: relative;
               cursor: pointer; border-radius: 8px; }
        .row + .row::before { content: ""; position: absolute; left: 8px; right: 8px; top: 0;
               border-top: 1px solid ${p.line}; pointer-events: none; }
        .row:hover { background: ${p.soft}; }
        .em { font-size: 22px; flex-shrink: 0; }
        .mid { flex: 1; min-width: 0; }
        .mid b { font-size: 14px; }
        .mid .sub { font-size: 11.5px; color: ${p.muted}; }
        .tags { margin-top: 4px; display: flex; flex-wrap: wrap; gap: 4px; }
        .tag { border: 1px solid ${p.line}; background: ${p.soft}; color: ${p.brandD};
               border-radius: 7px; padding: 2px 8px; font-size: 11px; font-weight: 650;
               white-space: nowrap; }
        .badge { border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: 750;
                 flex-shrink: 0; }
        .b-off { background: ${p.soft}; color: ${p.muted}; }
        ${SN_SWITCH_CSS}
        ${SN_FLOW_CSS}
        .ver { text-align: right; font-size: 10px; color: ${p.muted}; margin-top: 8px; }`;
}

/**
 * 1.0.0: base of the deliveries, transports and recipients cards - one row per `switch.supernotify_<kind>_*`
 * (on first, then by name), an on/off switch on each, one listener on #rows, the list rebuilt only when its
 * HTML changed, a tap that opens the row's detail. A card says what differs: static snKind / snEntity /
 * snEmpty / snSize, _css(p), _body(list, T, p) (rows with data-i), _onRow(item, node, e), _onOther(e), _after(rows, T).
 */
class SnListCard extends SnCard {
  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    this._config = { style: "supernotify", ...(config || {}) };
    this._rendered = false;
  }

  getCardSize() {
    return this.constructor.snSize;
  }

  _list() {
    const out = snEntityRows(this._hass, this.constructor.snEntity);
    // enabled first, then alphabetical — like the prototype list
    out.sort((x, y) => (x.on === y.on ? x.name.localeCompare(y.name) : x.on ? -1 : 1));
    return out;
  }

  /** A link from another card (0.65.0): open these rows. */
  _focus(d) {
    if (!d || !d.ids) return;
    this._open = new Set(d.ids);
    this._update();
    snFlash(this, '.row[aria-expanded="true"]');
  }

  _css() {
    return "";
  }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        ${snListCss(p)}
        ${this._css(p)}
      </style>
      <ha-card>
        ${snIntro(this._config, this._dark)}<div id="rows" class="flow"></div>
        ${snVer(this._config, this.constructor.snKind, p)}
      </ha-card>`, this._config);
    this._update();
  }

  _update() {
    if (!this.shadowRoot) return;
    const T = snT(this._config, this._hass);
    const p = this._palette();
    const list = this._list();
    const rows = this.shadowRoot.getElementById("rows");
    if (!list.length) {
      rows.innerHTML = snIconify(`<span class="badge b-off">${T[this.constructor.snEmpty]}</span>`, this._config);
      this._rowsHtml = null;
      return;
    }
    const html = snIconify(this._body(list, T, p), this._config);
    // 1.0.0 (perf): rebuilt only when it changed; one listener on #rows for every row and switch
    this._items = list;
    const key = this._key(html);
    if (key != null && key === this._rowsHtml && rows.firstChild) return;
    this._rowsHtml = key;
    rows.innerHTML = html;
    snRowsDelegate(rows, (node, e) => {
      const it = this._items[+node.dataset.i];
      if (it) this._onRow(it, node, e);
    }, (label, input) => { this._rowsHtml = null; snToggleSafe(this._hass, label.dataset.id, input); }, (e) => this._onOther(e));
    this._after(rows, T);
  }

  _key(html) {
    return html;
  }

  _onOther() {
    return false;
  }

  _after() {}

  // 0.63.0: a tap opens the detail; "All attributes" opens HA's dialog
  _onRow(it, node, e) {
    if (e.target.closest(".dmore")) { this._moreInfo(it.id); return; }
    if (e.target.closest(".det") || e.target.closest(".dres")) return;
    this._open = this._open || new Set();
    if (this._open.has(it.id)) this._open.delete(it.id); else this._open.add(it.id);
    this._update();
  }
}

/**
 * 0.39.0 (bundle 0.88.0): strings of the new overview - status band, numbers from the archive,
 * scenarios as rows. Other languages get the English text until translated (SN_I18N_EXTRA).
 */
const SN_OV_STRINGS = {
  en: {
    ov_help: [
      "<b>On top, the state.</b> Green: all fine. Orange: something to look at. Red: an error. Each row has its button (Resume a pause, Open the repairs); on the right the installed versions.",
      "<b>The numbers</b> come from SuperNotify's archive: Today (with yesterday and the 30-day average), Delivered (duplicates dropped are left out, failed channels below), Channels on, Silence (pauses and do-not-disturb).",
      "<b>Now.</b> The last notification: <b>Repeat</b> sends it again, <b>Why?</b> opens its detail in the archive. Then who is home and the scenarios in force, each with what it changes (🔇 no voice, ✕ channel off), and one line with the effect right now.",
    ],
    ov_help_btn: "How to read this", ov_cards: "Cards", ov_up_to_date: "up to date", ov_upd_avail: "update available",
    ov_k_today: "Today", ov_notif: "notifications", ov_avg30: "30-day average",
    ov_k_delivered: "Delivered today", ov_dupes: "duplicates dropped", ov_dupes_1: "duplicate dropped",
    ov_no_fail: "no channel failed", ov_ch_failed: "channels failed", ov_ch_failed_1: "channel failed", ov_in_30: "{n} in 30 days",
    ov_nodel: "with no channel", ov_nodel_1: "with no channel",
    ov_k_channels: "Channels", ov_on: "on", ov_off: "off", ov_off_1: "off", ov_see_which: "see which", ov_all_on: "all on",
    ov_k_silence: "Silence", ov_pauses: "active pauses", ov_pauses_1: "active pause", ov_no_pause: "no pause",
    ov_all_scen: "All scenarios", ov_eff_now: "Effect now", ov_eff_mute: "no voice on {x}", ov_eff_off: "off: {x}",
    ov_eff_none: "no channel changed",
    st_last_n: "Last {n} days", st_n_notif: "{n} notifications", st_per_day: "≈ {n} a day",
    st_peak_day: "peak {d}: {n}", st_dupes_n: "{n} duplicates", st_today_n: "today {n}",
    st_peak_at: "peak at {h}", st_weekend_d: "weekend {p}%",
  },
  it: {
    ov_help: [
      "<b>In alto, lo stato.</b> Verde: tutto a posto. Arancio: qualcosa da guardare. Rosso: un errore. Ogni riga ha il suo pulsante (Riprendi una pausa, Apri le riparazioni); a destra le versioni installate.",
      "<b>I numeri</b> vengono dall'archivio di SuperNotify: Oggi (con ieri e la media di 30 giorni), Arrivate (senza i doppioni scartati, con sotto i canali falliti), Canali accesi, Silenzio (pause e Non disturbare).",
      "<b>Adesso.</b> L'ultima notifica: <b>Ripeti</b> la fa ripartire, <b>Perché?</b> apre il dettaglio nell'archivio. Poi chi è in casa e gli scenari in vigore, ognuno con quello che cambia (🔇 voce spenta, ✕ canale spento), e una frase con l'effetto in questo momento.",
    ],
    ov_help_btn: "Come si legge", ov_cards: "Card", ov_up_to_date: "aggiornati all'ultima versione", ov_upd_avail: "aggiornamento disponibile",
    ov_k_today: "Oggi", ov_notif: "notifiche", ov_avg30: "media 30 gg",
    ov_k_delivered: "Arrivate oggi", ov_dupes: "doppioni scartati", ov_dupes_1: "doppione scartato",
    ov_no_fail: "nessun canale fallito", ov_ch_failed: "canali falliti", ov_ch_failed_1: "canale fallito", ov_in_30: "{n} in 30 gg",
    ov_nodel: "senza canale", ov_nodel_1: "senza canale",
    ov_k_channels: "Canali", ov_on: "accesi", ov_off: "spenti", ov_off_1: "spento", ov_see_which: "vedi quali", ov_all_on: "tutti accesi",
    ov_k_silence: "Silenzio", ov_pauses: "pause attive", ov_pauses_1: "pausa attiva", ov_no_pause: "nessuna pausa",
    ov_all_scen: "Tutti gli scenari", ov_eff_now: "Effetto adesso", ov_eff_mute: "voce spenta su {x}", ov_eff_off: "spenti: {x}",
    ov_eff_none: "nessun canale cambiato",
    st_last_n: "Ultimi {n} giorni", st_n_notif: "{n} notifiche", st_per_day: "≈ {n} al giorno",
    st_peak_day: "picco {d}: {n}", st_dupes_n: "{n} doppioni", st_today_n: "oggi {n}",
    st_peak_at: "picco alle {h}", st_weekend_d: "weekend {p}%",
  },
};
Object.assign(SN_STRINGS.en, SN_OV_STRINGS.en);
Object.assign(SN_STRINGS.it, SN_OV_STRINGS.it);

/**
 * 1.0.0: what an update entity says (overview health and versions, stats card): installed and latest version,
 * an update waiting, a restart asked for, the release notes. Null without the entity.
 */
function snVersionInfo(hass, id) {
  const st = id && hass && hass.states[id];
  if (!st) return null;
  const a = st.attributes || {};
  return { a, upd: st.state === "on", inst: a.installed_version || "", latest: a.latest_version || "", url: snSafeUrl(a.release_url),
    restart: /restart/i.test(a.release_summary || "") };
}

/**
 * 0.39.0: compare two dotted versions ("0.88.0" < "0.88.1"): -1, 0 or 1.
 * A pre-release comes before its release (1.1.0a1 < 1.1.0b1 < 1.1.0rc1 < 1.1.0; also "-beta.1").
 */
function snVerCmp(a, b) {
  const parse = (v) => {
    const m = String(v).match(/^(\d+(?:\.\d+)*)[.-]?([a-z]+)\.?(\d*)/i);
    const nums = (m ? m[1] : String(v)).split(/[.-]/).map((n) => parseInt(n, 10) || 0);
    const tag = m ? m[2].toLowerCase() : "";
    const rank = /^(a|alpha)$/.test(tag) ? 1 : /^(b|beta)$/.test(tag) ? 2 : /^(c|rc|pre)$/.test(tag) ? 3 : 4;
    return { nums, pre: [rank, rank < 4 ? parseInt(m[3], 10) || 0 : 0] };
  };
  const x = parse(a), y = parse(b);
  const cmp = (p, q) => {
    for (let i = 0; i < Math.max(p.length, q.length); i++) if ((p[i] || 0) !== (q[i] || 0)) return (p[i] || 0) > (q[i] || 0) ? 1 : -1;
    return 0;
  };
  return cmp(x.nums, y.nums) || cmp(x.pre, y.pre);
}

/**
 * 0.39.0: the overview's numbers from enquire_archive `verbosity: daily` (last 30 days + today).
 * "Sent" leaves the dropped duplicates out, as the stats card does; the average is over the
 * complete days the archive has, at most 30.
 */
function snOvDays(days, now) {
  const key = snDayKey;
  const t0 = new Date(now); t0.setHours(0, 0, 0, 0);
  const y0 = new Date(t0); y0.setDate(y0.getDate() - 1);
  const kToday = key(t0), kY = key(y0);
  const by = {};
  for (const d of days) if (d && d.date) by[d.date] = d;
  const out = (d, k) => +(((d && d.outcome) || {})[k]) || 0;
  const sent = (d) => (d ? Math.max(0, (+d.count || 0) - out(d, "dupe")) : 0);
  const failed = (d) => (d ? Object.values(d.deliveries || {}).reduce((a, x) => a + (+(x && x.failed) || 0), 0) : 0);
  const td = by[kToday];
  const past = Object.keys(by).filter((k) => k < kToday).sort();
  let avg = null;
  if (past.length) {
    const first = new Date(`${past[0]}T00:00:00`);
    const n = Math.min(30, Math.max(1, Math.round((t0 - first) / 86400000)));
    avg = past.reduce((a, k) => a + sent(by[k]), 0) / n;
  }
  return {
    today: sent(td), yesterday: by[kY] ? sent(by[kY]) : past.length ? 0 : null, avg,
    success: out(td, "success"), dupes: out(td, "dupe"), noDel: out(td, "no_delivery"),
    failToday: failed(td), fail30: Object.values(by).reduce((a, d) => a + failed(d), 0),
    counters: days.some((d) => d && d.src === "counters"), // 1.4.0: no failures, duplicates or "nothing sent"
  };
}

class SupernotifyControlCard extends SnCard {
  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("control");
  }

  // card picker (0.57.0): a do-not-disturb switch only if this installation has one
  static getStubConfig(hass) {
    const ids = Object.keys((hass && hass.states) || {});
    const dnd = ids.find((e) => /^(input_boolean|switch)\..*(dnd|do_not_disturb|non_disturbare)/.test(e));
    return dnd
      ? { dnd_entity: dnd, tiles: ["dnd", "snooze"], last_notification: true }
      : { tiles: ["snooze"], last_notification: true };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = {
      snooze_minutes: 30,
      announce_delivery: "alexa_announce",
      tiles: ["dnd", "snooze", "announce"],
      groups: [],
      style: "supernotify", // "supernotify" = prototype look; "theme" = follow HA theme; "auto" = theme unless it is the default one
      collapsible: true,     // groups fold on header tap (active/total counter)
      last_notification: false, // native "last notification" block (replaces a markdown card)
      ...config,
    };
    this._rendered = false;
    this._collapsed = null; // lazily loaded from localStorage
  }

  _onHass(hass, fresh, changed) {
    super._onHass(hass, fresh, changed);
    const boot = !this._booted;
    if (this._config.last_notification) {
      const cnt = this._st("sensor.supernotify_notifications");
      if (cnt !== this._lastCount) { this._lastCount = cnt; if (!boot) this._refreshLast(); }
    }
    // first hass after connect: connectedCallback may have run without hass.
    // 1.0.0: each read once (the last notification was read twice) and who is home too
    if (boot) { this._booted = true; this._refreshSnoozes(); this._refreshLast(); this._refreshOcc(); }
  }

  getCardSize() {
    return 4 + (this._config.groups || []).length + (this._config.last_notification ? 2 : 0);
  }

  connectedCallback() {
    this._pollTimer = setInterval(() => { this._refreshSnoozes(); this._refreshLast(); this._refreshOcc(); }, 60000);
    // 30 s tick: snooze countdown + relative time of the last notification
    this._tickTimer = setInterval(() => {
      if (!this._rendered) return;
      if ((this._snoozes || []).length) { this._renderTiles(); this._renderStatus(); } // also hides a snooze that just ended
      if (this._config.last_notification) this._renderLast();
    }, 30000);
    this._refreshSnoozes();
    this._refreshLast();
    this._refreshOcc();
    this._onRefresh = this._onRefresh || (() => { this._refreshSnoozes(); this._refreshLast(); this._refreshOcc(); });
    this._onCards = this._onCards || (() => { if (this._rendered) this._renderStatus(); });
    window.addEventListener("supernotify-cards", this._onCards);
    window.addEventListener("supernotify-refresh", this._onRefresh);
  }

  disconnectedCallback() {
    clearInterval(this._pollTimer);
    clearInterval(this._tickTimer);
    if (this._onRefresh) window.removeEventListener("supernotify-refresh", this._onRefresh);
    if (this._onCards) window.removeEventListener("supernotify-cards", this._onCards);
  }

  async _refreshLast() {
    if (!this._hass || !this._config.last_notification || !snAccess(this._hass).last) return;
    try {
      const r = await snEnquire(this._hass, "enquire_last_notification");
      const n = r && r.response && Object.keys(r.response).length ? r.response : null;
      const raw = n ? (n.id || "") + "|" + (n.delivered || 0) + "|" + (n.failed || 0) : "";
      if (raw !== this._lastRaw) {
        this._lastRaw = raw;
        this._last = n;
        if (this._rendered) this._renderLast();
      }
    } catch (e) {
      // supernotify may still be loading; retry on next poll
    }
  }

  async _refreshOcc() {
    if (!this._hass || this._config.presence_entity || this._config.occupancy === false || this._config.status === false) return;
    try {
      const r = await snEnquire(this._hass, "enquire_occupancy");
      const o = snOccupancy(this._hass, r && r.response);
      const raw = JSON.stringify(o);
      if (raw !== this._occRaw) {
        this._occRaw = raw;
        this._occ = o;
        if (this._rendered) this._renderStatus();
      }
    } catch (e) {
      // supernotify may still be loading; retry on next poll
    }
  }

  async _refreshSnoozes() {
    if (!this._hass) return;
    try {
      const r = await snEnquire(this._hass, "enquire_snoozes");
      const list = (r && r.response && r.response.snoozes) || [];
      const raw = JSON.stringify(list);
      this._failSince = 0;
      if (this._snDown) { this._snDown = false; if (this._rendered) this._renderHead(); }
      if (raw !== this._snoozesRaw) {
        this._snoozesRaw = raw;
        this._snoozes = list;
        if (this._rendered) { this._renderTiles(); this._renderStatus(); }
      }
      this._catchUp(list);
    } catch (e) {
      // 0.41.0: supernotify may still be loading - retry on the next poll, but say so once it has
      // failed for longer than a poll: the pauses and the last notification on the card are stale
      this._failSince = this._failSince || Date.now();
      if (!this._snDown && Date.now() - this._failSince > 50000) {
        this._snDown = true;
        if (this._rendered) this._renderHead();
      }
    }
  }

  /**
   * 0.76.0: what a pause held back. Read once when the card starts without a pause in force, and
   * again each time a pause ends: the archive's notifications suppressed as SNOOZED (all channels,
   * or some) since the last OK in this browser, at most the last 24 h.
   */
  async _catchUp(list) {
    const c = this._config;
    if (c.catch_up === false || !(c.tiles || []).includes("snooze") || !this._hass) return;
    const svc = this._hass.services && this._hass.services.supernotify;
    if (!svc || !svc.enquire_archive || !snAccess(this._hass).archive) return;
    const live = snLiveSnoozes(list).length > 0;
    if (live) { this._cuLive = true; return; }
    if (this._cuChecked && !this._cuLive) return;
    this._cuChecked = true;
    this._cuLive = false;
    let ack = 0;
    try { ack = +(window.localStorage.getItem(SN_CU_KEY) || 0); } catch (e) { /* private mode */ }
    const since = Math.max(ack, Date.now() - 86400000);
    try {
      const r = await snWS(this._hass, { type: "call_service", domain: "supernotify", service: "enquire_archive",
        service_data: { verbosity: "summary", after: new Date(since).toISOString(), limit: 500 }, return_response: true });
      const ns = ((r && r.response && r.response.notifications) || []).filter(snIsObj);
      const held = [];
      for (const n of ns) {
        const all = String(n.suppressed || "").toUpperCase() === "SNOOZED";
        const some = !all && Object.values(n.deliveries || {}).some((d) => d && String(d.skipped || "").toUpperCase() === "SNOOZED");
        if (all || some) held.push({ t: Date.parse(n.created) || 0, ti: String(n.title || n.message || "").trim(), all });
      }
      held.sort((a, b) => a.t - b.t);
      this._cu = held.length ? held : null;
    } catch (e) {
      this._cu = null;
    }
    this._renderCatchUp();
  }

  _renderCatchUp() {
    const el = this.shadowRoot && this.shadowRoot.getElementById("cu");
    if (!el) return;
    const held = this._cu;
    if (!held || !held.length) { el.hidden = true; el.innerHTML = ""; this._cuHtml = ""; return; }
    const T = snT(this._config, this._hass);
    const esc = snEsc;
    const hm = snHm;
    const nAll = held.filter((h) => h.all).length;
    const nSome = held.length - nAll;
    const groups = {};
    for (const h of held) { const k = snCut(h.ti || "—", 40); groups[k] = (groups[k] || 0) + 1; }
    const top = Object.entries(groups).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => `${n}× ${k}`).join(" · ");
    const span = `${T.cu_from} ${hm(held[0].t)} ${T.cu_to} ${hm(held[held.length - 1].t)}`;
    const rows = held.slice(-30).reverse().map((h) => `<div class="sr"><span class="sl">${esc(snTitleShow(h.ti) || "—")}</span><span class="su">${hm(h.t)}${h.all ? "" : " · " + esc(T.cu_part.replace("{n} ", ""))}</span></div>`).join("");
    el.hidden = false;
    const html = snIconify(`<div class="sh"><b>😴 ${esc(T.cu_title)}</b><button class="sb" id="cuOk">${esc(T.cu_ok)}</button></div>
      <div class="sk">${esc(T.cu_held.replace("{n}", held.length))}${nSome ? ` (${esc(T.cu_part.replace("{n}", nSome))})` : ""} · ${esc(span)}</div>
      <div class="su">${esc(top)}</div>
      <details><summary class="su">${esc(T.cu_list)}</summary><div class="slist">${rows}</div></details>`, this._config);
    // 1.0.0: redrawn on every update before - the open list folded back while being read
    if (html !== this._cuHtml) {
      const det = el.querySelector("details");
      const open = !!(det && det.open);
      el.innerHTML = html;
      this._cuHtml = html;
      const d2 = el.querySelector("details");
      if (open && d2) d2.open = true;
    }
    el.querySelector("#cuOk").onclick = () => {
      try { window.localStorage.setItem(SN_CU_KEY, String(Date.now())); } catch (e) { /* private mode */ }
      this._cu = null;
      this._renderCatchUp();
    };
  }

  // ── helpers (_st: SnCard) ─────────────────────────────────────────────
  _on(entityId) {
    return this._st(entityId) === "on";
  }
  _friendly(entityId, fallback) {
    return snFname(this._hass, entityId, fallback || entityId);
  }
  // 0.60.0: any domain (input_boolean, switch, light, fan...) - the visual editor also offers switch.*
  // 0.41.0: the tapped tile or pill is busy until Home Assistant answers, and a refusal is shown
  async _toggle(entityId, node) {
    const dom = String(entityId).split(".")[0];
    const busy = (on) => { if (node) { node.classList.toggle("busy", on); node.setAttribute("aria-busy", String(on)); } };
    busy(true);
    try {
      if (["input_boolean", "switch", "light", "fan", "automation", "siren", "humidifier"].includes(dom))
        await this._hass.callService(dom, "toggle", { entity_id: entityId });
      else await this._hass.callService("homeassistant", "toggle", { entity_id: entityId });
    } catch (e) {
      const T = snT(this._config, this._hass);
      this._toastErr(e, T.err_toggle.replace("{x}", this._friendly(entityId)));
    } finally {
      busy(false);
    }
  }

  /**
   * 0.41.0: an error in words - what failed, then why when Home Assistant says it in a way
   * we know (not allowed, SuperNotify missing, no answer), else its own message, shortened.
   */
  _errText(e, what) {
    const T = snT(this._config, this._hass);
    const code = String((e && e.code) || "");
    const msg = String((e && e.message) || (typeof e === "string" ? e : "") || "");
    const all = code + " " + msg;
    let why = "";
    if (/unauthori[sz]ed|permission|admin/i.test(all)) why = T.err_perm;
    else if (/service_not_found|not.?found|not loaded|unknown service/i.test(all)) why = T.err_missing;
    else if (/timeout|timed out|connection|disconnected/i.test(all)) why = T.err_timeout;
    else if (msg) why = snCut(msg, 90);
    return [what || T.err_generic, why].filter(Boolean).join(" ");
  }

  _toastErr(e, what) {
    this._toast(this._errText(e, what), true);
  }

  _activeBand() {
    const bands = this._config.bands;
    return bands ? snActiveBand(snBands(this._hass, bands, snT(this._config, this._hass))) : null;
  }

  _activeScenarios() {
    return snActiveScenarioIds(this._hass);
  }

  async _snooze() {
    // 0.61.0: the tile opens the pause panel (what, for whom, how long, and the pauses in
    // force, each one resumable); `snooze_panel: false` keeps the one-tap behaviour below
    if (this._config.snooze_panel !== false) {
      if (this._snzOpen) this._closeSnz(); else this._openSnz();
      return;
    }
    // SuperNotify snoozing is event-driven (same mechanism as the push
    // notification buttons): fire a mobile_app_notification_action event
    // with a SUPERNOTIFY_<CMD>_<RECIPIENT>_<TARGET>_<minutes> action name.
    // NONCRITICAL keeps critical notifications flowing during the snooze.
    // When a snooze is already active, tapping the tile clears it instead.
    const T = snT(this._config, this._hass);
    if (snLiveSnoozes(this._snoozes).length) {
      await this._resumeAll();
      return;
    } else {
      const minutes = this._config.snooze_minutes || 30;
      const action =
        this._config.snooze_action || `SUPERNOTIFY_SNOOZE_EVERYONE_NONCRITICAL_${minutes}`;
      await this._snzSpeak(this._snzText("snooze", { what: /_EVERYTHING_/.test(action) ? "EVERYTHING" : "NONCRITICAL", min: minutes }));
      try {
        // 0.74.0: supernotify.snooze when there is one (any user); snooze_action keeps the event
        if (!this._config.snooze_action && this._snzUseAction()) await snSnoozeCall(this._hass, { command: "snooze", scope: "noncritical", minutes });
        else await this._hass.callApi("POST", "events/mobile_app_notification_action", { action });
        this._toast(`${T.snoozed_for} ${minutes} ${T.min}`);
      } catch (e) {
        this._toastErr(e);
      }
    }
    snEnquireBust(800); // this card and the others read the snoozes again
  }

  // 0.41.0: "Announced" only once SuperNotify took it; on a failure the text stays in the box
  async _announce() {
    const input = this.shadowRoot.getElementById("announceInput");
    const btn = this.shadowRoot.getElementById("announceBtn");
    const message = (input.value || "").trim();
    if (!message) {
      input.focus();
      return;
    }
    if (this._annBusy) return;
    this._annBusy = true;
    if (btn) btn.disabled = true;
    const T = snT(this._config, this._hass);
    const delivery = this._config.announce_delivery || "alexa_announce";
    try {
      await snAnnounce(this._hass, delivery, message);
      if (input.value.trim() === message) input.value = "";
      this._toast(T.announced);
    } catch (e) {
      this._toastErr(e, T.err_announce.replace("{x}", snDeliveryAlias(this._hass, delivery) || delivery));
    } finally {
      this._annBusy = false;
      if (btn) btn.disabled = false;
    }
  }

  // 0.41.0: an error stays longer (6 s) and looks like one
  _toast(msg, err) {
    const t = this.shadowRoot.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.toggle("err", !!err);
    t.classList.add("show");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => t.classList.remove("show"), err ? 6000 : 2400);
  }

  // ── palette ────────────────────────────────────────────────────────────
  // ── render ─────────────────────────────────────────────────────────────
  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    this._snzHtml = this._cuHtml = null; // 1.0.0: fresh elements, draw them again
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; }
        ha-card { padding: 14px; position: relative; background: ${p.card}; color: ${p.ink}; }
        .statusbar { display: flex; flex-wrap: wrap; gap: 4px 18px; padding: 0 4px; margin-bottom: 12px;
                     font-size: 13.5px; }
        .statusbar:empty { display: none; }
        .sseg { display: inline-flex; align-items: baseline; gap: 6px; }
        .sseg.go { cursor: pointer; } .sseg.go .sv { text-decoration: underline dotted; text-underline-offset: 3px; }
        .sl { color: ${p.muted}; white-space: nowrap; }
        .sv { font-weight: 650; white-space: nowrap; }
        .tiles { display: grid; gap: 10px;
                 grid-template-columns: ${this._config.tile_columns
                   ? `repeat(${+this._config.tile_columns}, minmax(0, 1fr))`
                   : this._config.tile_layout === "stacked" ? "repeat(auto-fit, minmax(84px, 1fr))" : "repeat(auto-fill, minmax(150px, 1fr))"}; }
        .ctile { border: 1.5px solid ${p.line}; border-radius: 12px;
                 background: ${p.panel}; padding: 12px 14px;
                 text-align: left; cursor: pointer; user-select: none;
                 min-height: 64px; display: flex; flex-direction: row;
                 align-items: center; justify-content: flex-start; gap: 12px;
                 transition: transform .1s, border-color .15s; }
        .ctile .tx { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
        .ctile .mo { flex: none; font-size: 22px; line-height: 1; color: ${p.muted}; transition: transform .15s; }
        .ctile[aria-expanded="true"] .mo { transform: rotate(90deg); }
        .stacked .ctile .mo { display: none; }
        .stacked .ctile { flex-direction: column; text-align: center; justify-content: center; gap: 5px;
                          min-height: 96px; padding: 14px 8px; }
        .stacked .ctile .tx { align-items: center; }
        .ctile:hover { border-color: ${p.brand}; }
        .ctile:active { transform: scale(.97); }
        .ctile .ti { --mdc-icon-size: 26px; font-size: 24px; line-height: 1.1; flex: none; color: ${p.muted}; }
        .stacked .ctile .ti { --mdc-icon-size: 30px; font-size: 30px; }
        .ctile b { font-size: 14px; line-height: 1.25; overflow-wrap: anywhere; }
        .ctile .ts { font-size: 11px; color: ${p.muted}; line-height: 1.3; overflow-wrap: anywhere;
                     display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
        /* 0.47.0: the time left of a pause stays on one line */
        .ctile .ts .nw { white-space: nowrap; }
        .ctile.on { background: ${p.soft}; border-color: ${p.brand}; color: ${p.ink}; }
        .ctile.on .ti { color: ${p.brand}; }
        .ctile.warn { background: ${p.warnSoft}; border-color: ${p.warnLine}; color: ${p.warnInk}; }
        .ctile.warn .ti, .ctile.warn .ts { color: ${p.warnInk}; }
        /* 0.45.0: the same severity as the head - red when everything (critical too) is silenced */
        .ctile.crit { background: ${p.critSoft}; border-color: ${p.crit}; color: ${p.ink}; }
        .ctile.crit .ti { color: ${p.crit}; }
        .announce { display: flex; gap: 8px; align-items: center; margin-top: 12px; }
        .announce input { flex: 1; border: 1.5px solid ${p.line}; border-radius: 10px;
                          padding: 10px 12px; font-size: 13.5px; background: ${p.panel};
                          color: ${p.ink}; }
        .announce input::placeholder { color: ${p.muted}; opacity: 1; }
        .announce input:focus { outline: none; border-color: ${p.brand};
                                box-shadow: 0 0 0 3px ${p.soft}; }
        .announce button {
          border: 0; border-radius: 10px; background: ${p.brand}; color: ${p.onBrand};
          font-weight: 700; padding: 10px 16px; cursor: pointer; font-size: 13px; }
        .mgroup { font-size: 11px; letter-spacing: .06em; text-transform: uppercase;
                  font-weight: 800; color: ${p.muted}; margin: 14px 0 8px;
                  display: flex; align-items: center; gap: 8px; }
        .mgroup.clk { cursor: pointer; user-select: none; }
        .mgroup .gc { font-size: 11px; font-weight: 700; letter-spacing: 0; text-transform: none;
                      border-radius: 999px; padding: 2px 8px; background: ${p.soft}; color: ${p.brandD}; }
        .mgroup .gc.zero { background: transparent; border: 1px solid ${p.line}; color: ${p.muted}; }
        .mgroup .gv { margin-left: auto; font-size: 15px; line-height: 1; transition: transform .15s; }
        .mgroup.fold .gv { transform: rotate(-90deg); }
        .lastn { border: 1px solid ${p.line}; border-radius: 14px; padding: 12px 14px;
                 margin-top: 14px; background: ${p.panel}; }
        .lastn .lh { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin-bottom: 4px; }
        .lastn .lt { font-size: 14.5px; font-weight: 750; flex: 1 1 180px; min-width: 0; line-height: 1.3;
                     overflow-wrap: anywhere; display: -webkit-box; -webkit-box-orient: vertical;
                     -webkit-line-clamp: 2; overflow: hidden; }
        .lastn .lm { font-size: 13px; line-height: 1.45; white-space: pre-line; color: ${p.ink}; }
        .lastn .lf { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px;
                     font-size: 11.5px; color: ${p.muted}; }
        .lastn .lb { display: inline-flex; align-items: center; gap: 4px; border-radius: 999px;
                     padding: 3px 9px; font-weight: 700; font-size: 11px; background: ${p.soft}; }
        .lastn .lb.ok { color: ${p.ok}; background: ${p.okSoft}; }
        .lastn .lb.err { color: ${p.crit}; background: ${p.critSoft}; }
        .lastn .lb.mis { color: ${p.warn}; background: ${p.warnSoft}; }
        .lastn .lb.mut { color: ${p.muted}; background: transparent; border: 1px solid ${p.line}; }
        .lastn .rep { margin-left: auto; border: 1.5px solid ${p.line}; background: ${p.panel};
                      color: ${p.brandD}; border-radius: 999px; padding: 5px 12px; font-size: 12px;
                      font-weight: 700; cursor: pointer; }
        .lastn .rep:hover { border-color: ${p.brand}; }
        .lastn .why + .rep { margin-left: 0; }
        .lastn .rep:active { transform: scale(.96); }
        .mpill { display: inline-flex; align-items: center; gap: 7px;
                 border: 1.5px solid ${p.line}; background: ${p.panel};
                 border-radius: 999px; padding: 9px 15px; font-size: 13px; font-weight: 650;
                 cursor: pointer; margin: 0 6px 8px 0; user-select: none; transition: .15s; }
        .mpill:hover { border-color: ${p.brand}; }
        .mpill:active { transform: scale(.96); }
        .mpill.on { border-color: ${p.brand}; color: ${p.brandD}; background: ${p.soft}; }
        .mpill .pd { width: 8px; height: 8px; border-radius: 50%; background: ${p.dot}; }
        .mpill.on .pd { background: ${p.ok}; box-shadow: 0 0 0 3px ${p.okSoft}; }
        .ver { text-align: right; font-size: 10px; color: ${p.muted};
               margin-top: 10px; user-select: none; }
        .toast { position: absolute; left: 50%; bottom: 10px; transform: translateX(-50%) translateY(20px);
                 background: ${p.ink}; color: ${p.panel};
                 border-radius: 10px; padding: 8px 16px; font-size: 12.5px; font-weight: 650;
                 opacity: 0; pointer-events: none; transition: .25s; }
        .toast.show { opacity: .95; transform: translateX(-50%) translateY(0); }
        .snzp { border: 1.5px solid ${p.warnLine}; border-radius: 14px; padding: 12px 14px; margin: 4px 0 12px;
                background: ${p.panel}; }
        .snzp .sh { display: flex; align-items: center; justify-content: space-between; }
        .snzp .sh b { font-size: 15px; }
        .snzp .sx { border: 0; background: none; color: ${p.muted}; font-size: 16px; cursor: pointer; min-width: 40px; min-height: 40px; border-radius: 10px; }
        .snzp .sk { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; font-weight: 800;
                    color: ${p.muted}; margin: 10px 0 5px; }
        .snzp .srow { display: flex; flex-wrap: wrap; gap: 6px; }
        .snzp .sc { border: 1.5px solid ${p.line}; background: ${p.soft}; color: ${p.ink}; border-radius: 999px;
                    padding: 6px 12px; font: inherit; font-size: 12.5px; font-weight: 650; cursor: pointer; min-height: 32px; }
        .snzp .sc.on { background: ${p.brand}; border-color: ${p.brand}; color: ${p.onBrand}; }
        .snzp select { font: inherit; font-size: 13px; padding: 6px 8px; border-radius: 8px; border: 1.5px solid ${p.line};
                       background: ${p.panel}; color: ${p.ink}; max-width: 100%; }
        .snzp .sgo { display: flex; justify-content: flex-end; margin-top: 10px; }
        .snzp .sp { border: 0; border-radius: 10px; background: ${p.brand}; color: ${p.onBrand}; padding: 9px 16px;
                    font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; min-height: 38px; }
        .snzp .sb { border: 1.5px solid ${p.line}; background: ${p.panel}; color: ${p.brandD}; border-radius: 999px;
                    padding: 5px 12px; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; min-height: 30px; }
        .snzp .sr { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-top: 1px solid ${p.line}; }
        .snzp .sr:first-child { border-top: 0; }
        .snzp .sm { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
        .snzp .sl { font-size: 13.5px; font-weight: 650; color: ${p.ink}; white-space: normal;
                    overflow-wrap: anywhere; line-height: 1.3; }
        .snzp .su { font-size: 12px; color: ${p.muted}; line-height: 1.3; }
        .snzp .sr .sb { flex: none; }
        .snzp .sp.crit { background: ${p.crit}; color: ${p.onBrand}; }
        .snzp .swarn { display: flex; gap: 8px; align-items: flex-start; margin-top: 10px; padding: 8px 10px;
                       border-radius: 10px; font-size: 12.5px; line-height: 1.4; }
        .snzp .swarn.warn { background: ${p.warnSoft}; color: ${p.warnInk}; }
        .snzp .swarn.crit { background: ${p.critSoft}; color: ${p.ink}; }
        .snzp .swarn ha-icon { --mdc-icon-size: 18px; flex: none; }
        .snzp .swarn.crit ha-icon { color: ${p.crit}; }
        /* 0.46.0: a failed pause is said here, by the button - the toast at the bottom of the card was off screen */
        .snzp .serr { display: flex; gap: 8px; align-items: flex-start; margin-top: 10px; padding: 8px 10px;
                      border-radius: 10px; font-size: 13px; line-height: 1.4; background: ${p.critSoft}; color: ${p.ink}; }
        .snzp .serr ha-icon { --mdc-icon-size: 18px; flex: none; color: ${p.crit}; }
        /* 0.46.0: on a touch screen every control of the panel and the announce box is at least 44 px */
        @media (pointer: coarse) {
          .snzp .sc, .snzp .sb, .snzp .sp { min-height: 44px; }
          .snzp .sx { min-width: 44px; min-height: 44px; }
          .snzp select { min-height: 44px; }
          .announce input, .announce button { min-height: 44px; box-sizing: border-box; }
        }
        /* 0.46.1: hidden wins over a display rule (the hidden head stayed as an empty green bar with status: false) */
        [hidden] { display: none !important; }
        /* 0.44.0: the answer to "are notifications arriving?" leads the card, readable across the room */
        .head { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 10px 14px;
                padding: 14px 16px; margin-bottom: 10px;
                border-radius: 14px; border: 1.5px solid transparent; background: ${p.okSoft}; color: ${p.ink}; }
        .head > ha-icon { --mdc-icon-size: 34px; flex: none; color: ${p.ok}; }
        .head.warn { background: ${p.warnSoft}; border-color: ${p.warnLine}; color: ${p.warnInk}; }
        .head.warn > ha-icon { color: ${p.warn}; }
        .head.crit { background: ${p.critSoft}; border-color: ${p.crit}; }
        .head.crit > ha-icon { color: ${p.crit}; }
        .head .hx { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
        .head .ht { font-size: 22px; font-weight: 700; line-height: 1.2; letter-spacing: -.01em;
                    overflow-wrap: break-word; hyphens: auto; text-wrap: balance; }
        .head .hs { font-size: 14px; font-weight: 500; line-height: 1.35; overflow-wrap: break-word; hyphens: auto; }
        /* the action under the sentence: the sentence keeps the whole width on a phone and in other languages */
        .head button { grid-column: 2; justify-self: start; border: 1.5px solid currentColor; background: transparent; color: inherit;
                       border-radius: 999px; padding: 8px 16px; font: inherit; font-size: 14px; font-weight: 700;
                       cursor: pointer; min-height: 44px; }
        .head button:hover { background: ${p.panel}; }
        .ctile.busy, .mpill.busy { opacity: .55; pointer-events: none; cursor: progress; }
        .announce button:disabled { opacity: .55; cursor: progress; }
        .toast.err { background: ${p.crit}; color: ${p.onBrand}; max-width: calc(100% - 28px); text-align: center; }
      </style>
      <ha-card>
        ${snIntro(this._config, this._dark)}<div class="head" id="head" role="status"${this._config.status === false ? " hidden" : ""}></div><div class="statusbar" id="statusbar"></div>
        <div class="tiles${this._config.tile_layout === "stacked" ? " stacked" : ""}" id="tiles"></div>
        <div class="snzp" id="snzp" hidden></div>
        <div class="snzp" id="cu" hidden></div>
        ${(this._config.tiles || []).includes("announce") ? `<div class="announce" id="announceRow">
          <ha-icon icon="mdi:bullhorn"></ha-icon>
          <input id="announceInput" placeholder="${snT(this._config, this._hass).announce_ph}" aria-label="${snEsc(snT(this._config, this._hass).announce)}">
          <button id="announceBtn">${snT(this._config, this._hass).send}</button>
        </div>` : ""}
        <div id="groups"></div>
        ${this._config.last_notification ? `<div class="lastn" id="lastn"></div>` : ""}
        ${snVer(this._config, "control", p)}
        <div class="toast" id="toast"></div>
      </ha-card>`, this._config);
    const abtn = this.shadowRoot.getElementById("announceBtn");
    if (abtn) {
      abtn.addEventListener("click", () => this._announce());
      this.shadowRoot.getElementById("announceInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") this._announce();
      });
    }
    this._update();
  }

  _update() {
    if (!this.shadowRoot) return;
    this._renderStatus();
    if (this._config.last_notification) this._renderLast();
    this._renderTiles(); // also draws the alert
    this._renderGroups();
    this._renderCatchUp();
  }

  _renderLast() {
    const el = this.shadowRoot.getElementById("lastn");
    if (!el) return;
    const c = this._config;
    const T = snT(c, this._hass);
    const esc = snEsc;
    const n = this._last;
    const titleFromEntity = c.last_notification_entity ? this._st(c.last_notification_entity) : undefined;
    const title = snNotifTitle(n) || (titleFromEntity && !["unknown", "unavailable", ""].includes(titleFromEntity) ? titleFromEntity : "");
    let msg = snPlainMsg(n && n.message);
    if (c.last_notification_strip) {
      try { msg = msg.replace(new RegExp(c.last_notification_strip, "m"), "").trim(); } catch (e) { /* bad regex: ignore */ }
    }
    // 1.4.0: not an administrator - the last notification is not theirs to read (unless an entity says it)
    if (!n && !title && !snAccess(this._hass).last) { el.innerHTML = snIconify(`<div class="lm adm" style="opacity:.7">📨 ${esc(T.last_notif)}: 🔒 ${esc(T.adm_only)}</div>`, this._config); return; }
    if (!n && !title) { el.innerHTML = snIconify(`<div class="lm" style="opacity:.7">${T.no_notif}</div>`, this._config); return; }
    const prio = n && n.priority
      ? `<span class="lb" style="color:${snPrioColor(this._palette(), n.priority) || "inherit"}">● ${esc(T["prio_" + n.priority] || n.priority)}</span>` : "";
    let when = "";
    if (n && n.created) { const d = new Date(n.created); if (!isNaN(d)) when = `<span class="lb mut">🕐 ${esc(snAgo(d, T))}</span>`; }
    // 0.52.0: counts with the channel names in the tooltip (`last_channels: true` = one chip each)
    const chips = snLastChips(this._hass, n, T, { ok: "lb ok", err: "lb err", mis: 'class="lb mis"', skip: "lb mut" }, c.last_channels);
    const rep = c.repeat_entity
      ? `<button class="rep" id="repBtn">🔁 ${T.repeat}</button>` : "";
    const why = n && n.id && window.__snWhyCards
      ? `<button class="rep why" id="whyBtn">${esc(T.ln_why)} ›</button>` : "";
    el.innerHTML = snIconify(`
      <div class="lh"><span class="lt">${esc(snTitleShow(title)) || "📨 " + T.last_notif}</span>${prio}${when}</div>
      ${msg ? `<div class="lm">${esc(msg)}</div>` : ""}
      <div class="lf">${chips.join("")}${why}${rep}</div>`, this._config);
    const wb = el.querySelector("#whyBtn");
    if (wb) wb.onclick = () => snWhyOpen(n.id);
    const btn = el.querySelector("#repBtn");
    if (btn) btn.onclick = () => {
      snRepeat(this._hass, c.repeat_entity);
      this._toast("🔁 " + T.repeat);
    };
  }

  _renderStatus() {
    const c = this._config;
    // 1.0.0: status: false - out before anything below asks SuperNotify for scenarios / occupancy
    if (c.status === false) {
      const bar0 = this.shadowRoot && this.shadowRoot.getElementById("statusbar");
      if (bar0) { bar0.innerHTML = ""; bar0.style.display = "none"; }
      return;
    }
    const p = this._palette();
    const T = snT(c, this._hass);
    const segs = [];
    const seg = (l, v, color) =>
      `<div class="sseg"><span class="sl">${l}</span><span class="sv"${color ? ` style="color:${color}"` : ""}>${v}</span></div>`;
    if (c.presence_entity) {
      const st = this._st(c.presence_entity);
      segs.push(seg("🏠 " + T.presence, snEsc(this._friendly(c.presence_entity, "")) + " · " + (st === "home" ? T.home : snEsc(st || "—")),
        st === "home" ? p.ok : undefined));
    } else if (c.occupancy !== false && this._occ) {
      // 0.63.0: who is home for SuperNotify (enquire_occupancy) - what its conditions see
      const o = this._occ;
      segs.push(seg("🏠 " + T.occ_home_l, o.home.length ? snEsc(o.home.join(", ")) : T["occ_" + o.state],
        o.home.length ? p.ok : undefined).replace('<div class="sseg"', snCardReach("recipients") ? '<div class="sseg go" data-go="recipients"' : '<div class="sseg"'));
    }
    const band = this._activeBand();
    if (band) {
      const vol = band.volume ? Math.round(+this._st(band.volume) || 0) + "%" : "";
      segs.push(seg("🕐 " + T.time_band, snEsc(band.name) + (vol ? " · vol " + vol : ""), p.brandD));
    }
    // 0.44.0: active scenarios are SuperNotify's own words - for whoever set it up, not for the whole house
    const act = snAccess(this._hass).admin ? this._activeScenarios() : null;
    if (act !== null) segs.push(seg("🎬 " + T.act_scen, String(act.length))
      .replace('<div class="sseg"', snCardReach("scenarios") ? '<div class="sseg go" data-go="scenarios"' : '<div class="sseg"'));
    const bar = this.shadowRoot.getElementById("statusbar");
    bar.innerHTML = snIconify(segs.join(""), this._config);
    // 0.65.0: who is home -> recipients card, active scenarios -> scenarios card
    bar.querySelectorAll("[data-go]").forEach((g) => {
      g.onclick = () => g.dataset.go === "recipients"
        ? snGo("recipients", { persons: (this._occ && this._occ.ids) || [] })
        : snGo("scenarios", { names: (act || []).map(snScenarioKey) });
    });
    bar.style.display = segs.length ? "" : "none";
  }

  /**
   * 0.44.0: the head of the card answers "are notifications arriving?" in a sentence (it was one word in the
   * status bar, 0.41.0). In order: SuperNotify cannot be counted on (0.43.0), everything silenced for everyone
   * (critical included), do not disturb, the computed quiet state, non-critical notifications paused for everyone,
   * else they arrive (with the pauses of a part: a channel, a priority, one person, one notification). `sev`:
   * ok / warn / crit; `act`: the one thing to do from here - retry, or resume the pause the head is about.
   */
  _headState() {
    const c = this._config;
    const T = snT(c, this._hass);
    if (this._snUnreachable()) {
      return { sev: "crit", icon: "mdi:bell-alert-outline", title: T.hd_down, sub: T.hd_down_why, act: { kind: "retry" } };
    }
    const live = snLiveSnoozes(this._snoozes);
    const tt = (s) => String(s.target_type || "").toUpperCase();
    const forAll = (s) => String(s.recipient_type || "EVERYONE").toUpperCase() !== "USER";
    const endOf = (list) => {
      const ends = list.map((s) => s._end);
      if (ends.includes(null)) return T.snz_until_resumed;
      return `${T.until} ${snSnzUntil(new Date(Math.max(...ends)), this._hass)}`;
    };
    const resume = (list) => {
      const s0 = list.find((s) => this._canResume(s));
      return s0 && !this._snzVoice() ? { kind: "resume", s: s0 } : null;
    };
    const all = live.filter((s) => forAll(s) && tt(s) === "EVERYTHING");
    if (all.length) return { sev: "crit", icon: "mdi:bell-off", title: T.hd_all, sub: `${T.hd_all_sub} · ${endOf(all)}`, act: resume(all) };
    if (c.dnd_entity && this._on(c.dnd_entity)) return { sev: "warn", icon: "mdi:minus-circle-outline", title: T.hd_dnd, sub: "", act: null };
    if (c.quiet_entity && this._on(c.quiet_entity)) return { sev: "warn", icon: "mdi:bell-off-outline", title: T.hd_quiet, sub: "", act: null };
    const nc = live.filter((s) => forAll(s) && tt(s) === "NONCRITICAL");
    if (nc.length) return { sev: "warn", icon: "mdi:bell-sleep-outline", title: T.hd_paused, sub: `${T.hd_paused_sub} · ${endOf(nc)}`, act: resume(nc) };
    // "normal · 1 pause" -> "1 pause: garden"
    const part = live.length
      ? `${(live.length === 1 ? T.st_part_1 : T.st_part.replace("{n}", live.length)).replace(/^[^·]*·\s*/, "")}: ${snSnoozeLabels(this._hass, live, T)}`
      : "";
    return { sev: "ok", icon: "mdi:bell-check-outline", title: T.hd_ok, sub: part, act: null };
  }

  /** Open the pause panel, bring it into view and put the focus on its first choice. */
  _openSnz() {
    // 0.46.0: every opening starts from the safe choice - "everything / until I resume" stayed selected and the
    // next person found the red button ready
    if (!this._snzOpen) { this._snz = null; this._snzErr = ""; this._snzArm = 0; }
    this._snzOpen = true;
    this._renderSnz(true);
    this._renderTiles();
    const el = this.shadowRoot.getElementById("snzp");
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const first = el && el.querySelector(".sc.on, .sc, #snzGo");
    if (first) first.focus({ preventScroll: true });
  }

  /** Close the pause panel; the focus goes back to the pause tile. */
  _closeSnz() {
    this._snzOpen = false;
    this._snzArm = 0;
    this._snzErr = "";
    this._renderSnz(true);
    this._renderTiles();
    const t = this.shadowRoot.querySelector(".ctile[aria-expanded]");
    if (t) t.focus({ preventScroll: true });
  }

  _icon(ic) {
    // mdi:* renders as ha-icon; anything else (emoji, text) renders as-is,
    // matching the prototype's emoji tiles.
    return ic && ic.startsWith("mdi:")
      ? `<ha-icon class="ti" icon="${ic}"></ha-icon>`
      : `<span class="ti">${ic || "⚙️"}</span>`;
  }

  _tileDef(t) {
    const c = this._config;
    const T = snT(c, this._hass);
    if (t === "dnd" && c.dnd_entity) {
      const on = this._on(c.dnd_entity);
      // 0.45.0: on = notifications held back - orange like the head, not the blue of a switch that lets them through
      return { cls: on ? "warn" : "", icon: on ? "🔕" : "🔔", sw: true, checked: on,
        name: T.dnd, sub: on ? T.on : T.off,
        act: (n) => this._toggle(c.dnd_entity, n) };
    }
    if (t === "snooze") {
      const panel = c.snooze_panel !== false;
      // expired snoozes dropped, end anchored on snoozed_at (see snLiveSnoozes)
      const act = snLiveSnoozes(this._snoozes);
      if (act.length) {
        const ends = act.map((s) => s._end);
        const end = ends.includes(null) ? null : new Date(Math.max(...ends));
        let until = "";
        let left = "";
        if (end) {
          until = snSnzUntil(end, this._hass);
          const mins = Math.max(1, Math.ceil((end - new Date()) / 60000));
          left = snSnzDur(mins, T).replace(/ /g, "\u00a0");
        }
        // 0.47.0: "Paused" / the time left on one line / what - "Paused · 15 min / until 01:15 / non-critical" took four
        // narrow lines; the end time only when the head does not already say it (status: false, a pause of a part)
        const head = c.status !== false ? this._headState() : null;
        const headSaysEnd = !!(until && head && head.sub && head.sub.includes(until));
        const what = snEsc(snSnoozeLabels(this._hass, act, T, 1));
        const lines = [];
        if (left) lines.push(`<span class="nw">${left}</span>`);
        if (until && !headSaysEnd) lines.push(`${T.until} ${until}`);
        lines.push(what || (panel ? T.snz_choose : T.tap_clear));
        return { cls: this._snzSev(act), icon: "😴", name: T.snoozed, panel, sub: lines.join("<br>"),
          act: () => this._snooze() };
      }
      return { cls: "", icon: "😴", name: panel ? `${T.snooze}…` : `${T.snooze} ${c.snooze_minutes || 30}\u00a0${T.min}`, panel,
        sub: panel ? T.snz_choose : T.pause_nc, act: () => this._snooze() };
    }
    // 0.41.0: "announce" shows the announce row only - its tile repeated the row and just focused it
    if (t === "announce") return null;
    if (t && t.toggle) {
      const on = this._on(t.toggle);
      return { cls: on ? "on" : "", icon: t.icon || "⚙️", sw: true, checked: on,
        name: t.name || this._friendly(t.toggle), sub: on ? T.on : T.off,
        act: (n) => this._toggle(t.toggle, n) };
    }
    return null;
  }

  /**
   * 0.45.0: one severity for the head and the pause tile. crit: everything silenced for everyone (critical too);
   * warn: non-critical notifications paused for everyone; "": a pause of a part (a channel, a priority, one person,
   * one notification) - notifications still arrive, so the tile stays neutral and says which pause.
   */
  _snzSev(live) {
    const tt = (s) => String(s.target_type || "").toUpperCase();
    const forAll = (s) => String(s.recipient_type || "EVERYONE").toUpperCase() !== "USER";
    if (live.some((s) => forAll(s) && tt(s) === "EVERYTHING")) return "crit";
    if (live.some((s) => forAll(s) && tt(s) === "NONCRITICAL")) return "warn";
    return "";
  }

  _renderTiles() {
    const defs = (this._config.tiles || []).map((t) => this._tileDef(t)).filter(Boolean);
    const el = this.shadowRoot.getElementById("tiles");
    el.innerHTML = snIconify(defs
      .map((d, i) =>
        `<div class="ctile ${d.cls}" data-i="${i}" ${d.sw ? `role="switch" aria-checked="${!!d.checked}"` : `role="button"`} tabindex="0"${d.panel ? ` aria-expanded="${!!this._snzOpen}"` : ""}>
           ${this._icon(d.icon)}<span class="tx"><b>${snEsc(d.name)}</b><span class="ts">${d.sub}</span></span>${d.panel ? `<span class="mo" aria-hidden="true">›</span>` : ""}
         </div>`)
      .join(""), this._config);
    el.querySelectorAll(".ctile").forEach((node) => {
      const d = defs[+node.dataset.i];
      node.onclick = () => d.act(node);
      // 0.41.0: Space no longer scrolls the page as well
      node.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); d.act(node); } };
    });
    this._renderSnz();
    this._renderHead();
  }

  /**
   * Pause panel (0.61.0). SuperNotify has no snooze action: a pause is the same event the
   * buttons of a push notification fire, mobile_app_notification_action with
   * SUPERNOTIFY_<SNOOZE|SILENCE|NORMAL>_<EVERYONE|USER>_<target>[_<minutes>] (snoozer.py).
   * USER = the person whose user_id is the one logged in. NORMAL resumes one pause.
   */
  _renderSnz(force) {
    const el = this.shadowRoot && this.shadowRoot.getElementById("snzp");
    if (!el) return;
    if (!this._snzOpen) { el.hidden = true; el.innerHTML = ""; this._snzHtml = ""; return; }
    // 1.0.0: an update must not redraw the panel under the user (an open <select> closed).
    // Only a focused <select>: a button keeps the focus after a click and would freeze the list.
    const act = this.shadowRoot.activeElement;
    if (!force && !el.hidden && act && act.tagName === "SELECT" && el.contains(act)) return;
    el.hidden = false;
    const T = snT(this._config, this._hass);
    const esc = snEsc;
    const st = this._snz || (this._snz = { what: "NONCRITICAL", target: "", who: "EVERYONE", min: this._config.snooze_minutes || 30 });
    const me = snMyPerson(this._hass);
    const dels = snEntityRows(this._hass, "delivery").filter((d) => !/^default_/i.test(d.name));
    if (st.what === "DELIVERY" && !st.target && dels.length) st.target = dels[0].name;
    if (st.what === "PRIORITY" && !st.target) st.target = "low";
    const chip = (grp, val, label, on) => `<button class="sc${on ? " on" : ""}" data-g="${grp}" data-v="${esc(val)}" aria-pressed="${on}">${esc(label)}</button>`;
    const whatRow = [["NONCRITICAL", T.snz_nc_l], ["EVERYTHING", T.snz_all_l], ["DELIVERY", T.snz_ch], ["PRIORITY", T.snz_pr]]
      .map(([v, l]) => chip("what", v, l, st.what === v)).join("");
    let sub = "";
    if (st.what === "DELIVERY") {
      sub = `<select id="snzT" aria-label="${esc(T.snz_ch)}">${dels.map((d) =>
        `<option value="${esc(d.name)}"${d.name === st.target ? " selected" : ""}>${esc(snDeliveryAlias(this._hass, d.name) || d.name)}</option>`).join("")}</select>`;
    } else if (st.what === "PRIORITY") {
      sub = `<select id="snzT" aria-label="${esc(T.snz_pr)}">${["minimum", "low", "medium", "high"].map((p) =>
        `<option value="${p}"${p === st.target ? " selected" : ""}>${esc(T["prio_" + p] || p)}</option>`).join("")}</select>`;
    }
    const whoRow = chip("who", "EVERYONE", T.snz_everyone, st.who === "EVERYONE") + (me ? chip("who", "USER", T.snz_me, st.who === "USER") : "");
    const lens = [15, 30, 60, 120, 240];
    const lenRow = lens.map((m) => chip("min", m, m < 60 ? `${m} ${T.min}` : `${m / 60} h`, +st.min === m)).join("")
      + chip("min", 0, T.snz_forever, +st.min === 0);
    const live = snLiveSnoozes(this._snoozes);
    const canResume = (s) => this._canResume(s);
    const voice = this._snzVoice();
    // 0.41.0: a pause of everything (critical included) or one with no end asks twice and says why
    const risky = !voice && st.what === "EVERYTHING";
    const forever = +st.min === 0;
    const armed = !!(this._snzArm && Date.now() - this._snzArm < 5000);
    const goLabel = armed ? T.snz_confirm : risky ? T.snz_go_all : forever ? T.snz_go_forever : T.snz_go;
    const warnTxt = [risky ? (st.who === "USER" ? T.snz_warn_all_me : T.snz_warn_all) : "", forever ? T.snz_warn_forever : ""]
      .filter(Boolean).join(" ");
    const warn = warnTxt ? `<div class="swarn ${risky ? "crit" : "warn"}"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${esc(warnTxt)}</span></div>` : "";
    const rows = live.map((s, i) => `<div class="sr"><div class="sm"><span class="sl">${esc(snSnoozeLabel(this._hass, s, T))}</span>
        <span class="su">${s._end ? `${esc(T.until)} ${esc(snSnzUntil(s._end, this._hass))}` : esc(T.snz_until_resumed)}${snSnoozeReason(s, T) ? ` · ${esc(snSnoozeReason(s, T))}` : ""}</span></div>
        ${canResume(s) && !voice ? `<button class="sb" data-r="${i}">${esc(T.snz_resume)}</button>` : ""}</div>`).join("");
    const html = snIconify(`<div class="sh"><b>${esc(T.snz_title)}</b><button class="sx" id="snzX" aria-label="${esc(T.snz_close)}">✕</button></div>
      ${voice ? `<div class="sk">${esc(T.snz_voice_info)}</div>` : `<div class="sk">${esc(T.snz_what)}</div><div class="srow">${whatRow}</div>${sub ? `<div class="srow">${sub}</div>` : ""}
      <div class="sk">${esc(T.snz_who)}</div><div class="srow">${whoRow}</div>`}
      <div class="sk">${esc(T.snz_len)}</div><div class="srow">${lenRow}</div>
      ${warn}${this._snzErr ? `<div class="serr" role="alert"><ha-icon icon="mdi:alert-circle-outline"></ha-icon><span>${esc(this._snzErr)}</span></div>` : ""}<div class="sgo"><button class="sp${risky ? " crit" : ""}" id="snzGo">${armed ? "" : "😴 "}${esc(goLabel)}</button>${voice ? `<button class="sb" id="snzMine">${esc(T.snz_resume_mine)}</button>` : ""}</div>
      ${live.length ? `<div class="sk">${esc(T.snz_active)}</div><div class="slist">${rows}</div>
        <div class="sgo"><button class="sb" id="snzAll">${esc(T.snz_resume_all)}</button></div>` : ""}`, this._config);
    if (html !== this._snzHtml) { el.innerHTML = html; this._snzHtml = html; } // 1.0.0: only when it changed
    el.querySelectorAll(".sc").forEach((b) => {
      b.onclick = () => {
        const g = b.dataset.g, v = b.dataset.v;
        if (g === "min") st.min = +v;
        else st[g] = v;
        if (g === "what") st.target = "";
        this._snzArm = 0;
        this._snzErr = "";
        this._renderSnz(true);
      };
    });
    const sel = el.querySelector("#snzT");
    if (sel) sel.onchange = () => { st.target = sel.value; };
    el.querySelector("#snzX").onclick = () => this._closeSnz();
    el.onkeydown = (e) => { if (e.key === "Escape") { e.stopPropagation(); this._closeSnz(); } };
    el.querySelector("#snzGo").onclick = async () => {
      if ((risky || forever) && !armed) {
        this._snzArm = Date.now();
        this._renderSnz(true);
        const g = el.querySelector("#snzGo");
        if (g) g.focus();
        clearTimeout(this._snzArmT);
        this._snzArmT = setTimeout(() => { this._snzArm = 0; this._renderSnz(true); }, 5000);
        return;
      }
      this._snzArm = 0;
      clearTimeout(this._snzArmT);
      if (this._snzBusy) return;
      this._snzBusy = true;
      this._snzErr = "";
      let done = false;
      try {
        const kind = +st.min > 0 ? "snooze" : "silence";
        await this._snzSpeak(this._snzText(kind, voice ? { ...st, mine: true } : st));
        done = voice ? await this._snzSay(kind, +st.min, true) : await this._snzGo(st, T.snz_done, true);
      } finally {
        this._snzBusy = false;
      }
      // 0.46.0: done - the panel closes and the head, which says the new state, comes into view
      if (done) { this._closeSnz(); this._showHead(); } else this._renderSnz(true);
    };
    const mine = el.querySelector("#snzMine");
    if (mine) mine.onclick = async () => { await this._snzSay("resume"); this._snzSpeak(this._snzText("resume", { mine: true })); };
    el.querySelectorAll(".sb[data-r]").forEach((b) => {
      b.onclick = () => this._resumeOne(live[+b.dataset.r]);
    });
    const all = el.querySelector("#snzAll");
    if (all) all.onclick = () => this._resumeAll();
  }

  /** A pause this user may resume: one for everyone, or their own person's. */
  _canResume(s) {
    const myUser = this._hass && this._hass.user && this._hass.user.id;
    return String(s.recipient_type || "").toUpperCase() !== "USER" ||
      !!(s.recipient && this._hass.states[s.recipient] && (this._hass.states[s.recipient].attributes || {}).user_id === myUser);
  }

  /** Resume one pause in force (panel row, alert). */
  async _resumeOne(s0) {
    const T = snT(this._config, this._hass);
    await this._snzGo({ resume: true, what: String(s0.target_type || "").toUpperCase(),
      target: Array.isArray(s0.target) ? s0.target.join("_") : (s0.target || ""), who: String(s0.recipient_type || "EVERYONE").toUpperCase(),
      person: s0.recipient || "" }, T.snz_resumed);
    this._snzSpeak(this._snzText("resume_one", { label: snSnoozeLabel(this._hass, s0, T) }));
  }

  /**
   * 0.43.0: SuperNotify cannot be counted on to deliver: it has not answered for longer than a poll, its
   * actions are not in Home Assistant (the integration is not loaded) or its counter is unavailable.
   * The status line then says notifications may not arrive (in red) and the alert at the top says why.
   */
  _snUnreachable() {
    if (this._snDown) return true;
    const h = this._hass;
    if (!h) return false;
    if (h.services && Object.keys(h.services).length && !snHasSnoozeAction(h)) return true;
    return this._st("sensor.supernotify_notifications") === "unavailable";
  }

  /**
   * 0.44.0: the head - what used to be the alert at the top (SuperNotify not answering, everything silenced, a
   * pause with no end) and the Notifications word of the status bar, now one sentence with its one action.
   */
  _renderHead() {
    const el = this.shadowRoot && this.shadowRoot.getElementById("head");
    if (!el) return;
    if (this._config.status === false) { el.hidden = true; return; }
    const T = snT(this._config, this._hass);
    const esc = snEsc;
    const h = this._headState();
    this._headAct = h.act;
    const btn = !h.act ? "" : h.act.kind === "retry" ? esc(T.sn_retry) : esc(T.snz_resume);
    const html = `<ha-icon icon="${h.icon}"></ha-icon>
      <div class="hx"><span class="ht">${esc(h.title)}</span>${h.sub ? `<span class="hs">${esc(h.sub)}</span>` : ""}</div>
      ${btn ? `<button data-a="${h.act.kind}">${btn}</button>` : ""}`;
    el.hidden = false;
    el.lang = snLang(this._config, this._hass); // hyphenation in the card's language
    el.className = "head" + (h.sev === "ok" ? "" : " " + h.sev);
    if (html !== this._headHtml) { el.innerHTML = snIconify(html, this._config); this._headHtml = html; }
    const b = el.querySelector("button[data-a]");
    if (b) {
      b.onclick = () => {
        const a = this._headAct;
        if (!a) return;
        if (a.kind === "retry") { snEnquireBust(); return; } // every card reads again
        this._resumeOne(a.s);
      };
    }
  }

  /**
   * 0.63.0: the mobile_app_notification_action event needs an admin. Anyone else pauses through
   * SuperNotify's own voice commands (conversation/process), which pause the person of the user
   * who asks. `snooze_via: event | voice` forces one way.
   */
  _snzVoice() {
    const v = this._config.snooze_via;
    if (v === "voice") return true;
    if (v === "event") return false;
    if (this._snzUseAction()) return false;
    return !!this._hass && !snAccess(this._hass).admin;
  }

  /**
   * 0.63.1: `snooze_announce: true` says the pause out loud on the announce channel
   * (`announce_delivery`). Before pausing - the pause would stop its own announcement - and
   * after resuming. Off by default.
   */
  async _snzSpeak(text) {
    if (!this._config.snooze_announce || !text || !this._hass) return;
    const name = this._config.announce_delivery || "alexa_announce";
    // 0.63.2: with a pause for everyone already in force (non-critical or everything) SuperNotify
    // would hold this announcement back too (is_global_snooze). Then the card calls the channel's
    // own action, with its targets and data, as SuperNotify would.
    const held = snLiveSnoozes(this._snoozes).some((x) => String(x.recipient_type || "").toUpperCase() === "EVERYONE"
      && ["EVERYTHING", "NONCRITICAL"].includes(String(x.target_type || "").toUpperCase()));
    const row = snEntityRows(this._hass, "delivery").find((d) => d.name === name);
    const a = (row && this._hass.states[row.id] && this._hass.states[row.id].attributes) || {};
    const m = String(a.action || "").match(/^([a-z0-9_]+)\.([a-z0-9_]+)$/);
    try {
      if (held && m) {
        const tl = snTargetList(a.target) || [];
        const payload = { message: text };
        if (m[1] === "notify") {
          if (tl.length) payload.target = tl;
          if (a.data && Object.keys(a.data).length) payload.data = a.data;
        } else if (tl.length) {
          payload.entity_id = tl;
        }
        await this._hass.callService(m[1], m[2], payload);
      } else {
        await snAnnounce(this._hass, name, text);
      }
    } catch (e) { /* the pause goes on anyway */ }
  }

  /** The sentence for a pause: kind snooze | silence | resume | resume_one | resume_all. */
  _snzText(kind, st) {
    const T = snT(this._config, this._hass);
    st = st || {};
    if (kind === "resume_all") return T.sa_resume_all;
    if (kind === "resume_one") return T.sa_resume_one.replace("{x}", st.label || "");
    let what;
    if (st.mine) what = T.sa_w_mine;
    else if (st.what === "EVERYTHING") what = T.sa_w_all;
    else if (st.what === "DELIVERY") what = T.sa_w_ch.replace("{x}", snDeliveryAlias(this._hass, st.target) || st.target || "");
    else if (st.what === "PRIORITY") what = T.sa_w_pr.replace("{x}", String(T["prio_" + st.target] || st.target || "").toLowerCase());
    else what = T.sa_w_nc;
    if (!st.mine && st.who === "USER") {
      const me = snMyPerson(this._hass);
      const nm = me && this._hass.states[me] && this._hass.states[me].attributes.friendly_name;
      if (nm) what += " " + T.sa_for.replace("{x}", nm);
    }
    if (kind === "resume") return T.sa_resume.replace("{what}", what);
    if (kind === "silence") return T.sa_silence.replace("{what}", what);
    const m = +st.min || 0;
    const len = m < 60 ? T.sa_min.replace("{n}", m) : m === 60 ? T.sa_hour : T.sa_hours.replace("{n}", Math.round(m / 6) / 10);
    return T.sa_snooze.replace("{what}", what).replace("{len}", len);
  }

  async _snzSay(cmd, min, panel) {
    const T = snT(this._config, this._hass);
    const it = snLang(this._config, this._hass) === "it";
    const text = cmd === "resume" ? (it ? "riattiva le mie notifiche" : "resume my notifications")
      : cmd === "silence" ? (it ? "silenzia le mie notifiche fino a nuovo ordine" : "silence my notifications until I say")
      : (it ? `metti in pausa le mie notifiche per ${min} minuti` : `pause my notifications for ${min} minutes`);
    try {
      const r = await this._hass.callWS({ type: "conversation/process", text, language: it ? "it" : "en" });
      const res = (r && r.response) || {};
      const said = (((res.speech || {}).plain || {}).speech) || "";
      if (res.response_type === "error") { this._snzFail(null, panel, T.snz_voice_off); snEnquireBust(800); return false; }
      this._toast(said || T.snz_done);
    } catch (e) {
      this._snzFail(e, panel);
      snEnquireBust(800);
      return false;
    }
    snEnquireBust(800);
    return true;
  }

  /** A link from another card (0.65.0): { snz: true } opens the pause panel. */
  _focus(d) {
    if (d && d.snz && this._config.snooze_panel !== false) this._openSnz();
  }

  /** clear_snoozes, said out loud with snooze_announce (0.64.0: one copy for tile and panel). */
  async _resumeAll() {
    const T = snT(this._config, this._hass);
    try {
      await snResumeAll(this._hass);
      this._toast(T.cleared);
      this._snzSpeak(this._snzText("resume_all"));
    } catch (e) {
      this._toastErr(e);
    }
    snEnquireBust(800);
  }

  /** 0.74.0: pauses through supernotify.snooze - when SuperNotify has it, unless snooze_via says otherwise. */
  _snzUseAction() {
    const v = this._config.snooze_via;
    if (v === "event" || v === "voice") return false;
    return snHasSnoozeAction(this._hass);
  }

  /** The panel's choice (or a pause in force, with `resume`) as supernotify.snooze data. */
  _snzData(st) {
    const scope = String(st.what || "NONCRITICAL").toLowerCase();
    const d = { scope };
    if (!["noncritical", "everything"].includes(scope)) d.name = st.target;
    if (st.who === "USER") d.person = st.person || snMyPerson(this._hass);
    if (st.resume) d.command = "resume";
    else if (+st.min > 0) { d.command = "snooze"; d.minutes = +st.min; }
    else d.command = "silence";
    return d;
  }

  /** A pause from the panel: the action, or the event as before. */
  /** 0.46.0: true when SuperNotify took it; `panel`: a failure is said in the pause panel, not in the toast. */
  async _snzGo(st, msg, panel) {
    if (!this._snzUseAction()) return this._snzFire(this._snzAction(st), msg, panel);
    let ok = false;
    try {
      await snSnoozeCall(this._hass, this._snzData(st));
      this._toast(msg);
      ok = true;
    } catch (e) {
      this._snzFail(e, panel);
    }
    snEnquireBust(800);
    return ok;
  }

  /** 0.46.0: a failed pause - in the panel when it came from there, else in the toast. */
  _snzFail(e, panel, text) {
    if (panel) { this._snzErr = text || this._errText(e); return; }
    if (text) this._toast(text, true); else this._toastErr(e);
  }

  /** 0.46.0: the head into view (after a pause from the panel it says the new state). */
  _showHead() {
    const h = this.shadowRoot && this.shadowRoot.getElementById("head");
    if (h && !h.hidden && h.scrollIntoView) h.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  /** The SUPERNOTIFY_... action name for a pause (or, with `resume`, for resuming it). */
  _snzAction(st) {
    const global = st.what === "NONCRITICAL" || st.what === "EVERYTHING";
    const tgt = global ? st.what : `${st.what}_${st.target}`;
    if (st.resume) return `SUPERNOTIFY_NORMAL_${st.who}_${tgt}`;
    return +st.min > 0 ? `SUPERNOTIFY_SNOOZE_${st.who}_${tgt}_${+st.min}` : `SUPERNOTIFY_SILENCE_${st.who}_${tgt}`;
  }

  async _snzFire(action, msg, panel) {
    let ok = false;
    try {
      await this._hass.callApi("POST", "events/mobile_app_notification_action", { action });
      this._toast(msg);
      ok = true;
    } catch (e) {
      this._snzFail(e, panel);
    }
    snEnquireBust(800);
    return ok;
  }

  _collapseKey() {
    // one localStorage slot per card instance (config-derived, stable across reloads)
    return "sn-ctl-fold:" + ((this._config.groups || []).map((g) => g.name || "").join("|") || "default");
  }

  _loadCollapsed() {
    if (this._collapsed) return this._collapsed;
    const set = new Set();
    (this._config.groups || []).forEach((g, i) => { if (g.collapsed) set.add(i); });
    try {
      const saved = JSON.parse(localStorage.getItem(this._collapseKey()) || "null");
      if (Array.isArray(saved)) { set.clear(); saved.forEach((i) => set.add(+i)); }
    } catch (e) { /* storage unavailable */ }
    this._collapsed = set;
    return set;
  }

  _toggleGroup(i) {
    const set = this._loadCollapsed();
    if (set.has(i)) set.delete(i); else set.add(i);
    try { localStorage.setItem(this._collapseKey(), JSON.stringify([...set])); } catch (e) { /* ignore */ }
    this._renderGroups();
  }

  _renderGroups() {
    const el = this.shadowRoot.getElementById("groups");
    const T = snT(this._config, this._hass);
    const foldable = this._config.collapsible !== false;
    const folded = foldable ? this._loadCollapsed() : new Set();
    el.innerHTML = snIconify((this._config.groups || [])
      .map((g, gi) => {
        const ents = (g.entities || []).map((ent) => {
          const id = typeof ent === "string" ? ent : ent.entity;
          const name = typeof ent === "string" ? this._friendly(id) : ent.name || this._friendly(id);
          return { id, name, on: this._on(id) };
        });
        const nOn = ents.filter((e) => e.on).length;
        const isFold = folded.has(gi);
        // a folded group keeps its ON pills visible: you still see what's active
        const shown = isFold ? ents.filter((e) => e.on) : ents;
        const pills = shown
          .map((e) => `<span class="mpill ${e.on ? "on" : ""}" data-e="${snEsc(e.id)}" role="switch" aria-checked="${e.on}">
                      <span class="pd"></span>${snEsc(e.name)}</span>`)
          .join("");
        const counter = `<span class="gc ${nOn ? "" : "zero"}">${nOn}/${ents.length} ${T.grp_active}</span>`;
        const chev = foldable ? `<span class="gv">▾</span>` : "";
        return `<div class="mgroup ${foldable ? "clk" : ""} ${isFold ? "fold" : ""}" data-g="${gi}" role="${foldable ? "button" : ""}"
                     ${foldable ? `aria-expanded="${!isFold}" tabindex="0"` : ""}>${snEsc(g.name)}${counter}${chev}</div><div>${pills}</div>`;
      })
      .join(""), this._config);
    el.querySelectorAll(".mpill").forEach((node) => {
      node.onclick = () => this._toggle(node.dataset.e, node);
    });
    if (foldable) el.querySelectorAll(".mgroup.clk").forEach((node) => {
      node.onclick = () => this._toggleGroup(+node.dataset.g);
      node.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._toggleGroup(+node.dataset.g); } };
    });
  }
}

customElements.define("supernotify-control-card", SupernotifyControlCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "supernotify-control-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/control.md",
  name: "SuperNotify Control Card",
  description: "Touch-first control center for SuperNotify: status, last notification, quick actions (snooze countdown), collapsible mode groups.",
});

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-overview-card — dashboard overview
 * A status band (what to look at, with its button, and the versions), today's
 * numbers (from the archive when SuperNotify has enquire_archive, else from the
 * counters), the channels on, the pauses, the last notification with Repeat and
 * Why, who is home, and the active scenarios with what they change. Data from
 * SuperNotify's entities and its enquire_* actions.
 * ════════════════════════════════════════════════════════════════════════ */

class SupernotifyOverviewCard extends SnCard {
  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("overview");
  }

  static getStubConfig() {
    return { poll_seconds: 60 };
  }

  _onHass(hass, fresh, changed) {
    super._onHass(hass, fresh, changed);
    // connectedCallback may have run before hass: first data now, not at the first poll
    if (!this._booted) { this._booted = true; this._refresh(); }
  }

  getCardSize() {
    return 5;
  }

  // Health strip (0.20.0): one glance = is everything fine? Each light is a
  // chip; when nothing is wrong a single green "all good" chip is shown.
  _health() {
    const T = snT(this._config, this._hass);
    const c = this._config;
    const chips = [];
    const v = snVersionInfo(this._hass, c.update_entity);
    if (v) {
      if (v.upd) chips.push({ k: "warn", t: `⬆ ${T.h_update} ${v.latest}`, href: v.url });
      else if (v.restart) chips.push({ k: "warn", t: `🔄 ${T.h_restart}` });
      else chips.push({ k: "ok", t: `✔ SuperNotify ${v.inst} ${T.h_uptodate}` });
    }
    const failures = this._failures().n || 0;
    if (failures > 0) chips.push({ k: "crit", t: `✖ ${snPl(T, "h_failures", failures)}` });
    // 0.74.0: channels switched off by hand; 0.89.0: a channel whose last send failed, with when and to see it
    const { tr: trErr, chErr, off: delsOff } = snHealthFacts(this._hass, c.ignore, this._scan("delivery"));
    if (trErr.length) chips.push({ k: "crit", go: ["transports", { ids: trErr.map((t) => t.id) }], t: `⚠️ ${snPl(T, "h_transport_err", trErr.length)}`, title: trErr.map((t) => {
      const a = (this._hass.states[t.id] || {}).attributes || {};
      return a.last_error_message ? `${t.name}: ${a.last_error_message}` : t.name;
    }).join(" · ") });
    if (chErr.length) chips.push({ k: "crit", go: ["deliveries", { ids: chErr.map((d) => d.id) }], t: `✖ ${snPl(T, "h_ch_err", chErr.length)}`,
      title: chErr.map((d) => `${snDeliveryAlias(this._hass, d.name) || d.name}: ${snLastSendText(d.a, T)}`).join(" · ") });
    if (delsOff.length) chips.push({ k: "off", go: ["deliveries", { ids: delsOff.map((d) => d.id) }], t: `🔕 ${snPl(T, "h_channels_off", delsOff.length)}`, title: delsOff.map((d) => snDeliveryAlias(this._hass, d.name) || d.name).join(", ") });
    if (c.quiet_entity && this._st(c.quiet_entity) === "on") chips.push({ k: "warn", t: `🌙 ${T.dnd} ${T.active}` });
    const snz = snLiveSnoozes(this._snoozes);
    const snzL = (x) => snSnoozeLabel(this._hass, x, T) + (snSnoozeReason(x, T) ? ` (${snSnoozeReason(x, T)})` : "");
    if (snz.length) chips.push({ k: "warn", go: ["control", { snz: true }], snz: snz.length,
      t: snz.length === 1 ? `😴 ${T.snoozed}: ${snSnoozeLabel(this._hass, snz[0], T)}` : `😴 ${snz.length} ${T.snoozed.toLowerCase()}`,
      title: snz.map(snzL).join(", "),
      // 0.39.0: one pause - until when and why, under its name
      detail: snz.length === 1 ? [snz[0]._end ? `${T.until} ${snSnzUntil(snz[0]._end, this._hass)}` : T.snz_until_resumed,
        snSnoozeReason(snz[0], T)].filter(Boolean).join(" · ") : "" });
    // 0.63.0: SuperNotify's own repairs (admin only), opened in Settings > Repairs
    const reps = this._repairs || [];
    if (reps.length) chips.push({ k: reps.some((r) => r.sev === "error" || r.sev === "critical") ? "crit" : "warn",
      t: `🛠 ${snPl(T, "h_repairs", reps.length)}`, title: reps.map((r) => r.title).join(" · "), href: "/config/repairs", nav: true });
    if (!chips.some((x) => x.k !== "ok" && x.k !== "off")) chips.unshift({ k: "ok", t: `✔ ${T.h_all_good}` });
    return chips;
  }

  connectedCallback() {
    const s = (this._config && this._config.poll_seconds) || 60;
    this._pollTimer = setInterval(() => this._refresh(), s * 1000);
    this._refresh();
    this._onRefresh = this._onRefresh || (() => this._refresh());
    window.addEventListener("supernotify-refresh", this._onRefresh);
    this._onArchive = this._onArchive || (() => { if (this._rendered) this._update(); });
    window.addEventListener("supernotify-archive", this._onArchive);
    // 0.65.0: a card that arrives later may hide the last notification or enable a link
    this._onCards = this._onCards || (() => {
      if (!this._rendered) return;
      const show = this._showLast();
      if (show !== this._lastShown) { this._render(); if (show) this._refresh(); } else this._update();
    });
    window.addEventListener("supernotify-cards", this._onCards);
  }

  disconnectedCallback() {
    clearInterval(this._pollTimer);
    if (this._onRefresh) window.removeEventListener("supernotify-refresh", this._onRefresh);
    if (this._onArchive) window.removeEventListener("supernotify-archive", this._onArchive);
    if (this._onCards) window.removeEventListener("supernotify-cards", this._onCards);
  }

  // binary_sensor.supernotify_scenario_* reports a real, reactive on/off state
  // with `scenario_control: {refresh: true}` — read it directly instead of
  // waiting for the next enquire_active_scenarios poll. Returns null when
  // refresh is off (state "unknown"), so the caller falls back to the polled
  // count from _refresh().
  _activeScenarios() {
    return snActiveScenarioIds(this._hass);
  }

  async _ws(service, data) {
    const r = await snEnquire(this._hass, service, data);
    return (r && r.response) || {};
  }

  // 0.60.0: one row per delivery / transport (switch preferred over the deprecated
  // binary_sensor, so nothing is counted twice), named by its `name` attribute
  _scan(kind) {
    if (!this._hass) return [];
    return snEntityRows(this._hass, kind).map((r) => ({ id: r.id, name: r.name, state: this._hass.states[r.id].state }));
  }

  /**
   * 0.65.0: the last notification is shown here unless a control card on the same page already
   * shows it. `last_notification: true | false` decides instead.
   */
  _showLast() {
    const v = this._config.last_notification;
    if (v === true || v === false) return v;
    return !snCardOn("control", (c) => c._config && c._config.last_notification);
  }

  /** A link from this card: show it in the card of that kind (0.65.0). */
  _focus() { /* nothing to show in the overview */ }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = {
      poll_seconds: 60, style: "supernotify",
      health: true,                                   // traffic-light strip on top (0.20.0)
      update_entity: "update.supernotify_update",     // HACS update entity for the version light
      cards_update_entity: "update.supernotify_cards_update", // 0.39.0: card version in the status band
      quiet_entity: null,                             // e.g. binary_sensor.notifier_dnd
      repeat_entity: null,                            // 0.39.0: "Repeat" on the last notification
      help: true,                                     // 0.39.0: "?" with the legend in the status band
      ...config,
    };
    this._rendered = false;
  }

  /**
   * 0.39.0: which blocks this card draws - status, numbers, last, occupancy, scenarios (all by
   * default). Two overview cards can split them across a dashboard (status and numbers on top at
   * full width, the rest in a narrow column); each one only reads what it shows.
   */
  _parts() {
    const c = this._config;
    const all = ["status", "numbers", "last", "occupancy", "scenarios"];
    const want = Array.isArray(c.parts) && c.parts.length ? c.parts.map(String) : all;
    return new Set(want.filter((x) => all.includes(x)
      && !(x === "status" && !c.health)
      && !(x === "occupancy" && c.occupancy === false)
      && !(x === "last" && !this._showLast())));
  }

  async _refresh() {
    if (!this._hass) return;
    const P = this._parts();
    const top = P.has("status") || P.has("numbers");
    try {
      // 1.0.0 (perf): the active scenarios are snActive's (shared, kept current) - read here only when
      // it has no answer yet, as a fallback for the first drawing
      const [act, last, snz, occ, rep] = await Promise.all([
        P.has("scenarios") && this._activeScenarios() === null ? this._ws("enquire_active_scenarios") : {},
        P.has("last") && snAccess(this._hass).last ? this._ws("enquire_last_notification") : {},
        top ? this._ws("enquire_snoozes") : {},
        P.has("occupancy") ? this._ws("enquire_occupancy").catch(() => ({})) : {},
        P.has("status") && this._config.repairs !== false ? snRepairsFetch(this._hass) : [],
      ]);
      if (act.scenarios) this._active = act.scenarios;
      this._last = last && Object.keys(last).length ? last : null;
      this._snoozes = snz.snoozes || [];
      this._occ = snOccupancy(this._hass, occ);
      this._repairs = rep || [];
    } catch (e) {
      this._active = this._active || null;
      this._last = this._last || null;
      this._snoozes = this._snoozes || [];
    }
    if (this._rendered) this._update();
  }

  // 0.60.0: sensor.supernotify_failures only counts crashes inside SuperNotify, never a channel
  // that failed: the failed channel sends of today, from the archive, instead
  _failures() {
    // 0.86.0: the whole of today from verbosity daily (a few KB). 0.39.0: the last 30 days in the
    // same call - today, yesterday, the average, duplicates and channel failures for the numbers.
    if (this._hass) {
      const trig = this._hass.states[this._config.trigger_entity || "sensor.supernotify_notifications"];
      const stamp = trig ? trig.last_updated : "";
      if (!this._ftBusy && (this._ftStamp !== stamp || Date.now() - (this._ftAt || 0) > 300000)
        && Date.now() - (this._ftAt || 0) > 60000) {
        this._ftBusy = true;
        this._ftStamp = stamp;
        this._ftAt = Date.now();
        const from = new Date(); from.setHours(0, 0, 0, 0); from.setDate(from.getDate() - 30);
        // 0.39.1: the 30 days through the store shared with the stats card, kept in this browser - a
        // finished day is not read again, so after the first time only today is asked for
        snStatsDaily.get(this._hass, from.getTime()).then((days) => {
          if (!Array.isArray(days)) throw new Error("no days");
          const d30 = snOvDays(days.filter(snIsObj), new Date());
          const changed = JSON.stringify(d30) !== JSON.stringify(this._d30);
          this._d30 = d30;
          this._failToday = d30.failToday;
          if (changed && this._rendered) this._update();
        }).catch(() => { /* asked again on the next notification or in 5 minutes */ }).finally(() => { this._ftBusy = false; });
      }
    }
    return { n: this._failToday != null ? this._failToday : null, today: true };
  }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    const T = snT(this._config, this._hass);
    this._lastShown = this._showLast();
    const P = this._parts();
    const band = P.has("status") && this._config.health !== "chips";
    const nowL = P.has("last") || P.has("occupancy");
    const two = nowL && P.has("scenarios");
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; container-type: inline-size; }
        ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
        .part + .part { margin-top: 14px; }
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; }
        /* 0.56.1: no hole in the grid - 4 numbers 2+2 (one row when the card is wide) */
        .stats[data-n="4"] { grid-template-columns: repeat(2, 1fr); }
        @container (min-width: 620px) {
          .stats[data-n="4"] { grid-template-columns: repeat(4, 1fr); }
        }
        .stat { border: 0; border-radius: 10px; padding: 12px 14px; background: ${p.soft}; min-width: 0; }
        .stat .k { font-size: 10px; letter-spacing: .06em; text-transform: uppercase; line-height: 1.35;
                   font-weight: 800; color: ${p.muted}; overflow-wrap: anywhere; }
        .stat .v { font-size: 22px; font-weight: 800; margin-top: 3px; overflow-wrap: anywhere; }
        .stat .v small { font-size: 13px; font-weight: 600; color: ${p.muted}; }
        .stat .s { font-size: 11.5px; color: ${p.muted}; margin-top: 2px; }
        .stat .s a, .stat .s button { color: ${p.brandD}; font-weight: 650; }
        .stat .s .bad { color: ${p.crit}; font-weight: 700; }
        .sec { font-size: 11px; letter-spacing: .06em; text-transform: uppercase;
               font-weight: 800; color: ${p.muted}; margin: 16px 0 8px; display: flex; align-items: center; gap: 8px; }
        .sec .sp { flex: 1; }
        .sec .lnk { text-transform: none; letter-spacing: 0; font-weight: 650; font-size: 12px; color: ${p.brandD};
                    border: 0; background: none; font-family: inherit; cursor: pointer; padding: 4px 0; }
        .badge { border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: 750; }
        .b-ok { background: rgba(46,158,91,.14); color: ${p.ok}; }
        .b-off { background: ${p.soft}; color: ${p.muted}; }
        .b-crit { background: rgba(226,60,60,.12); color: ${p.crit}; }
        .lastmsg { font-size: 13px; }
        .lastmsg .t { color: ${p.muted}; font-size: 12.5px; margin-top: 3px; }
        .lastmsg .lt { font-size: 16px; font-weight: 700; overflow-wrap: anywhere; }
        .lastmsg .lmm { margin-top: 2px; line-height: 1.45; overflow-wrap: anywhere; white-space: pre-line;
                        display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
        .lastmsg .lmm.solo { margin-top: 0; font-size: 14px; }
        .lastmsg .lf { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-top: 10px; }
        .lastmsg .badge { display: inline-flex; align-items: center; gap: 4px; }
        .lastmsg .lb { display: flex; gap: 6px; flex-wrap: wrap; }
        .act, .whyb { border: 1.5px solid ${p.brand}; background: ${p.panel}; color: ${p.brandD};
                border-radius: 999px; padding: 0 14px; min-height: 34px; font: inherit; font-size: 12.5px; font-weight: 700;
                cursor: pointer; display: inline-flex; align-items: center; gap: 6px; text-decoration: none; white-space: nowrap; }
        .act:disabled { opacity: .5; cursor: default; }
        .chip { display: inline-flex; align-items: center; gap: 6px; border: 1.5px solid ${p.line}; border-radius: 999px;
                padding: 5px 12px; font-size: 12px; font-weight: 650; margin: 0 6px 6px 0;
                background: ${p.soft}; color: ${p.brandD}; }
        .ver { text-align: right; font-size: 10px; color: ${p.muted}; margin-top: 10px; }
        .health { display: flex; flex-wrap: wrap; gap: 6px; }
        .health:empty { display: none; }
        .hc { display: inline-flex; align-items: center; gap: 5px; border-radius: 999px; padding: 5px 11px;
              font-size: 11.5px; font-weight: 700; text-decoration: none; }
        .hc.ok { background: rgba(46,158,91,.14); color: ${p.ok}; }
        .hc.warn { background: rgba(240,160,32,.16); color: ${p.warn}; }
        .hc.crit { background: rgba(226,60,60,.12); color: ${p.crit}; }
        .hc.off { background: ${p.soft}; color: ${p.muted}; }
        .health:has(.band) { display: block; }
        /* 0.39.0: the status band - state on the left, what to look at with its button, versions on the right */
        .band { display: flex; flex-direction: column; border: 1.5px solid ${p.line}; border-radius: 12px; overflow: hidden; }
        .bl { display: flex; align-items: center; gap: 12px; padding: 14px 16px; }
        .band.ok .bl { background: rgba(46,158,91,.12); color: ${p.ok}; }
        .band.warn .bl { background: ${p.warnSoft}; color: ${p.warnInk}; }
        .band.crit .bl { background: rgba(226,60,60,.10); color: ${p.crit}; }
        .bi { width: 38px; height: 38px; border-radius: 50%; flex: none; display: inline-flex; align-items: center;
              justify-content: center; color: #fff; }
        .band.ok .bi { background: ${p.ok}; } .band.warn .bi { background: ${p.warn}; } .band.crit .bi { background: ${p.crit}; }
        .hbt { font-size: 17px; font-weight: 700; } .hbs { font-size: 12.5px; margin-top: 2px; }
        .brows { flex: 1; min-width: 0; }
        .hr { display: flex; align-items: center; gap: 12px; padding: 9px 16px; border-top: 1px solid ${p.line};
              font-size: 13.5px; }
        .hr .hi { flex: none; } .hr.crit .hi { color: ${p.crit}; } .hr.warn .hi { color: ${p.warn}; }
        .hr.off .hi { color: ${p.muted}; }
        .hr .ht { flex: 1; min-width: 0; } .hr .ht b { font-weight: 650; }
        .hr .hd { font-size: 12.5px; color: ${p.muted}; overflow-wrap: anywhere; }
        .hr .ha { flex: none; }
        .bver { border-top: 1px solid ${p.line}; padding: 10px 16px; font-size: 12px; color: ${p.muted};
                display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; }
        .bver a { color: inherit; text-decoration: none; }
        .bver .vok { color: ${p.ok}; font-weight: 700; } .bver .vup { color: ${p.warn}; font-weight: 700; }
        .bver .vn { flex: 1; }
        .hq { width: 30px; height: 30px; border-radius: 9px; flex: none; font: inherit; font-weight: 700; font-size: 14px;
              cursor: pointer; border: 1.5px solid ${p.line}; background: ${p.panel}; color: ${p.muted}; }
        .hq[aria-expanded="true"] { border-color: ${p.brand}; color: ${p.brandD}; background: ${p.soft}; }
        .help { margin-top: 10px; padding: 12px 14px; border-radius: 12px; background: ${p.soft}; font-size: 12.5px;
                line-height: 1.55; display: grid; gap: 10px; }
        .help b { color: ${p.brandD}; }
        @container (min-width: 760px) {
          .band { flex-direction: row; align-items: stretch; }
          .bl { width: 290px; flex: none; }
          .band.alone .bl { width: auto; flex: 1; }
          .brows .hr:first-child { border-top: 0; }
          .brows .hr { border-top: 1px solid ${p.line}; border-left: 0; }
          .bver { border-top: 0; border-left: 1px solid ${p.line}; width: 210px; flex: none; flex-direction: column;
                  align-items: flex-start; justify-content: center; position: relative; padding-right: 48px; }
          .bver .hq { position: absolute; top: 8px; right: 8px; }
          .help { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
        }
        .now2 { display: grid; gap: 0 18px; }
        @container (min-width: 760px) { .now2 { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
        .now2 > div > .sec:first-child, .part > .sec:first-child { margin-top: 0; }
        .scr { display: flex; justify-content: space-between; gap: 12px; padding: 8px 2px; border-top: 1px solid ${p.line};
               font-size: 13px; align-items: center; }
        .scr:first-child { border-top: 0; }
        .scr b { font-weight: 650; overflow-wrap: anywhere; }
        .scr .eff { font-size: 12px; color: ${p.muted}; text-align: right; }
        .scr.go { cursor: pointer; }
        .effnow { margin-top: 8px; padding: 8px 10px; border-radius: 10px; background: ${p.soft}; font-size: 12.5px; color: ${p.muted}; }
        .effnow b { color: ${p.ink}; }
        .hgo { border: 0; background: none; font: inherit; cursor: pointer; }
        .chip.go { cursor: pointer; }
      </style>
      <ha-card>
        ${snIntro(this._config, this._dark)}
        ${P.has("status") ? `<div class="part"><div class="health" id="health"></div>${band ? `<div id="helpBox"></div>` : ""}</div>` : ""}
        ${P.has("numbers") ? `<div class="part"><div class="stats" id="stats"></div></div>` : ""}
        ${nowL || P.has("scenarios") ? `<div class="part${two ? " now2" : ""}">
          ${nowL ? `<div>
            ${P.has("last") ? `<div class="sec" id="lastH">${T.last_notif}</div><div class="lastmsg" id="last">—</div>` : ""}
            ${P.has("occupancy") ? `<div class="sec">${T.occ_title}</div><div id="occ">—</div>` : ""}
          </div>` : ""}
          ${P.has("scenarios") ? `<div><div class="sec" id="scenH">${T.act_scen}</div><div id="scen">—</div></div>` : ""}
        </div>` : ""}
        ${snVer(this._config, "overview", p)}
      </ha-card>`, this._config);
    this._healthHtml = this._statsHtml = null; // fresh elements: draw them again
    this._lastHtml = this._occHtml = this._scenHtml = this._scenHeadHtml = null;
    this._update();
  }

  _update() {
    if (!this.shadowRoot) return;
    const P = this._parts();
    if (P.has("status")) this._updStatus();
    if (P.has("numbers")) this._updNumbers();
    if (P.has("last")) this._updLast();
    if (P.has("occupancy")) this._updOcc();
    if (P.has("scenarios")) this._updScen();
  }

  /** 0.39.0: the status band (or the chips of `health: chips`). */
  _updStatus() {
    const healthEl = this.shadowRoot.getElementById("health");
    if (!healthEl) return;
    const esc = snEsc;
    const T = snT(this._config, this._hass);
    const c = this._config;
    let html = "";
    let goes = [];
    if (c.health === "chips") {
      html = this._health().map((h) => h.href
        ? `<a class="hc ${h.k}" href="${esc(h.href)}" target="_blank" rel="noopener">${esc(h.t)}</a>`
        : `<span class="hc ${h.k}"${h.title ? ` title="${esc(h.title)}"` : ""}>${esc(h.t)}</span>`).join("");
      html = html.replace(/ href="\/config\/repairs" target="_blank" rel="noopener"/g, ' href="/config/repairs" data-nav="1"');
    } else {
      // 0.52.0: one sentence, then what to look at, each with its detail and action
      const dels = this._scan("delivery");
      const delsOn = dels.filter((d) => d.state === "on").length;
      const all = this._health();
      const todo = all.filter((h) => h.k === "crit" || h.k === "warn" || h.k === "off");
      const chOn = T.h_ch_on.replace("{on}", delsOn).replace("{tot}", dels.length);
      const lvl = todo.some((h) => h.k === "crit") ? "crit" : todo.length ? "warn" : "ok";
      const head = todo.length
        ? (todo.length === 1 ? T.h_look_1 : T.h_look_n.replace("{n}", todo.length))
        : T.h_all_good;
      const sub = todo.length ? `${T.h_rest_ok}${dels.length ? " · " + chOn : ""}` : (dels.length ? chOn : "");
      const canResume = snHasSnoozeAction(this._hass);
      const row = (h) => {
        const m = String(h.t).match(/^(\S+)\s+(.*)$/);
        const icon = m ? m[1] : "", text = m ? m[2] : h.t;
        let btn = "";
        if (h.snz && canResume) btn = `<button class="act ha" data-resume="1">▶ ${esc(h.snz > 1 ? T.snz_resume_all : T.snz_resume)}</button>`;
        else if (h.href) btn = `<a class="act ha" href="${esc(h.href)}"${h.nav ? ' data-nav="1"' : ' target="_blank" rel="noopener"'}>${esc(T.h_open)} ›</a>`;
        else if (h.go && snCardReach(h.go[0])) btn = `<button class="act ha hgo" data-go="${goes.push(h.go) - 1}">${esc(T.go_open)} ›</button>`;
        const det = h.detail || (h.title && !text.includes(h.title) ? h.title : "");
        return `<div class="hr ${h.k}"><span class="hi">${esc(icon)}</span>
          <div class="ht"><b>${esc(text)}</b>${det ? `<div class="hd">${esc(det)}</div>` : ""}</div>${btn}</div>`;
      };
      const icon = lvl === "ok"
        ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`
        : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 6.5v7M12 17.5h.01"/></svg>`;
      html = `<div class="band ${lvl}${todo.length ? "" : " alone"}">
        <div class="bl"><span class="bi">${icon}</span><div><div class="hbt">${esc(head)}</div>${sub ? `<div class="hbs">${esc(sub)}</div>` : ""}</div></div>
        ${todo.length ? `<div class="brows">${todo.map(row).join("")}</div>` : ""}
        ${this._versionsHtml()}</div>`;
    }
    // redrawn only when something changed: a click is not lost to a redraw on every state change
    const hb = this.shadowRoot.getElementById("helpBox");
    const helpHtml = this._helpOpen ? `<div class="help">${T.ov_help.map((s) => `<div>${s}</div>`).join("")}</div>` : "";
    if (hb && hb.innerHTML !== helpHtml) hb.innerHTML = helpHtml;
    if (html === this._healthHtml) return;
    this._healthHtml = html;
    healthEl.innerHTML = snIconify(html, this._config);
    healthEl.querySelectorAll("a[data-nav]").forEach((a) => {
      a.onclick = (e) => { e.preventDefault(); snNavigate(a.getAttribute("href")); };
    });
    this._goes = goes;
    healthEl.querySelectorAll("[data-go]").forEach((b) => {
      b.onclick = () => { const g = this._goes[+b.dataset.go]; if (g) snGo(g[0], g[1]); };
    });
    healthEl.querySelectorAll("[data-resume]").forEach((b) => { b.onclick = () => this._resume(b); });
    const hq = healthEl.querySelector(".hq");
    if (hq) hq.onclick = () => { this._helpOpen = !this._helpOpen; this._updStatus(); };
  }

  /** Versions on the right of the status band: SuperNotify and these cards, with "?" (0.39.0). */
  _versionsHtml() {
    const esc = snEsc;
    const T = snT(this._config, this._hass);
    const c = this._config;
    const one = (id, name, fallback) => {
      const v = snVersionInfo(this._hass, id);
      if (!v) return fallback ? { html: `<span><span class="vok">✔</span> ${esc(name)} ${esc(fallback)}</span>`, upd: false } : null;
      const txt = v.upd ? `<span class="vup">⬆</span> ${esc(name)} ${esc(v.inst)} → ${esc(v.latest)}`
        : `<span class="vok">✔</span> ${esc(name)} ${esc(v.inst)}`;
      return { html: v.url ? `<a href="${esc(v.url)}" target="_blank" rel="noopener">${txt}</a>` : `<span>${txt}</span>`, upd: v.upd };
    };
    // the cards: the version running in this browser (HACS may not know a manual install)
    const cst = c.cards_update_entity && this._hass.states[c.cards_update_entity];
    const ca = (cst && cst.attributes) || {};
    const newer = ca.latest_version && snVerCmp(String(ca.latest_version).replace(/^v/, ""), VERSION) > 0;
    const caUrl = snSafeUrl(ca.release_url);
    const cards = { upd: !!newer, html: (caUrl ? (t) => `<a href="${esc(caUrl)}" target="_blank" rel="noopener">${t}</a>` : (t) => `<span>${t}</span>`)(
      newer ? `<span class="vup">⬆</span> ${esc(T.ov_cards)} ${esc(VERSION)} → ${esc(ca.latest_version)}` : `<span class="vok">✔</span> ${esc(T.ov_cards)} ${esc(VERSION)}`) };
    const vs = [one(c.update_entity, "SuperNotify"), cards].filter(Boolean);
    const q = c.help !== false ? `<button class="hq" aria-label="${esc(T.ov_help_btn)}" title="${esc(T.ov_help_btn)}" aria-expanded="${this._helpOpen ? "true" : "false"}">?</button>` : "";
    if (!vs.length && !q) return "";
    return `<div class="bver">${vs.map((v) => v.html).join("")}${vs.length ? `<span class="vn">${esc(vs.some((v) => v.upd) ? T.ov_upd_avail : T.ov_up_to_date)}</span>` : ""}${q}</div>`;
  }

  /** ▶ Resume on the pause row: the one pause, or all of them. */
  async _resume(b) {
    const T = snT(this._config, this._hass);
    const live = snLiveSnoozes(this._snoozes);
    b.disabled = true;
    try {
      if (live.length === 1) await snSnoozeCall(this._hass, snResumeData(live[0]));
      else await snResumeAll(this._hass);
    } catch (e) {
      b.disabled = false;
      b.textContent = `✖ ${(e && e.message) || e}`;
      return;
    }
    b.textContent = `✔ ${T.snz_resumed}`;
    snEnquireBust(400);
    setTimeout(() => this._refresh(), 600);
  }

  /** The numbers: today, delivered, channels, silence from the archive (0.39.0). */
  _updNumbers() {
    const statsEl = this.shadowRoot.getElementById("stats");
    if (!statsEl) return;
    const esc = snEsc;
    const p = this._palette();
    const T = snT(this._config, this._hass);
    this._failures(); // keeps the archive's daily totals current
    const dels = this._scan("delivery");
    const delsOn = dels.filter((d) => d.state === "on").length;
    const snz = snLiveSnoozes(this._snoozes);
    const stat = (k, v, s, color) =>
      `<div class="stat"><div class="k">${k}</div><div class="v"${color ? ` style="color:${color}"` : ""}>${v}</div>${s ? `<div class="s">${s}</div>` : ""}</div>`;
    const fmt = (n, dec) => Number(n || 0).toLocaleString(this._hass.language || undefined, { maximumFractionDigits: dec || 0 });
    const d = this._d30;
    let html;
    // every channel that is off, as in "18 / 24 on" (the status band names the ones switched off by hand)
    const off = dels.filter((x) => x.state !== "on");
    const chSub = off.length
      ? `${esc(snPl(T, "ov_off", off.length))}${snCardReach("deliveries") ? ` · <button class="hgo" data-goch="1">${esc(T.ov_see_which)} ›</button>` : ""}`
      : esc(T.ov_all_on);
    const chStat = stat(T.ov_k_channels, dels.length ? `${delsOn}<small> / ${dels.length} ${esc(T.ov_on)}</small>` : "—", chSub);
    const quiet = this._config.quiet_entity ? this._st(this._config.quiet_entity) : null;
    const lastEnd = snz.map((x) => x._end).filter(Boolean).sort((a, b) => b - a)[0];
    const silSub = [quiet != null ? `${esc(T.dnd)}: ${esc(quiet === "on" ? T.active : T.off)}` : "",
      lastEnd ? `${esc(T.until)} ${esc(snSnzUntil(lastEnd, this._hass))}` : ""].filter(Boolean).join(" · ");
    const silStat = stat(T.ov_k_silence, snz.length ? `${snz.length}<small> ${esc(snW(T, "ov_pauses", snz.length))}</small>` : `<small>${esc(T.ov_no_pause)}</small>`,
      silSub, snz.length || quiet === "on" ? p.warn : undefined);
    // the archive's answer is on its way: the boxes with a dash
    if (!d) {
      html = stat(T.ov_k_today, "—", "") + stat(T.ov_k_delivered, "—", "") + chStat + silStat;
    } else if (d.counters || !snAccess(this._hass).archive) {
      // 1.4.0: from the counter (not an administrator): what was delivered, nothing on the failures
      // 0.42.2: by who is looking - with no row in 30 days d.counters is false and "no channel failed" showed
      html = stat(T.ov_k_today, `${fmt(d.today)}<small> ${esc(T.ov_notif)}</small>`,
          [d.yesterday != null ? `${esc(T.yesterday)} ${fmt(d.yesterday)}` : "", d.avg != null ? `${esc(T.ov_avg30)} ${fmt(d.avg, 1)}` : ""].filter(Boolean).join(" · "))
        + stat(T.ov_k_delivered, fmt(d.success), `<span class="adm">🔒 ${esc(T.adm_fail)}</span>`, d.success ? p.ok : undefined)
        + chStat + silStat;
    } else {
      const fail30 = d.fail30 ? ` · ${esc(T.ov_in_30).replace("{n}", fmt(d.fail30))}` : "";
      html = stat(T.ov_k_today, `${fmt(d.today)}<small> ${esc(T.ov_notif)}</small>`,
          [d.yesterday != null ? `${esc(T.yesterday)} ${fmt(d.yesterday)}` : "", d.avg != null ? `${esc(T.ov_avg30)} ${fmt(d.avg, 1)}` : ""].filter(Boolean).join(" · "))
        + stat(T.ov_k_delivered, `${fmt(d.success)}${d.dupes ? `<small> · ${esc(snPl(T, "ov_dupes", d.dupes))}</small>` : ""}`,
          (d.failToday ? `<span class="bad">✖ ${esc(snPl(T, "ov_ch_failed", d.failToday))}</span>` : `${esc(T.ov_no_fail)}`) + fail30
          + (d.noDel ? ` · ${esc(snPl(T, "ov_nodel", d.noDel))}` : ""), d.success ? p.ok : undefined)
        + chStat + silStat;
    }
    if (html === this._statsHtml) return;
    this._statsHtml = html;
    statsEl.innerHTML = snIconify(html, this._config);
    statsEl.dataset.n = statsEl.children.length;
    const goch = statsEl.querySelector("[data-goch]");
    if (goch) goch.onclick = () => snGo("deliveries", { ids: off.map((x) => x.id) });
  }

  /** 0.56.0 / 0.39.0: the last notification - title, message, priority, channels, Repeat and Why. */
  _updLast() {
    const lastEl = this.shadowRoot.getElementById("last");
    if (!lastEl) return;
    const esc = snEsc;
    const p = this._palette();
    const T = snT(this._config, this._hass);
    const c = this._config;
    const head = this.shadowRoot.getElementById("lastH");
    // 1.4.0: what notifications said is for administrators (enquire_last_notification)
    if (!snAccess(this._hass).last) {
      const h = `<span class="adm">🔒 ${esc(T.adm_only)}</span>`;
      if (h !== this._lastHtml) { lastEl.innerHTML = h; this._lastHtml = h; }
      if (head) head.textContent = T.last_notif;
      return;
    }
    if (!this._last) { lastEl.textContent = "—"; this._lastHtml = null; if (head) head.textContent = T.last_notif; return; }
    const n = this._last;
    const title = snPlainMsg(snNotifTitle(n));
    const msg = snPlainMsg(n.message).slice(0, 600);
    const prioCol = snPrioColor(p, n.priority);
    const d = n.created ? new Date(n.created) : null;
    if (head) head.textContent = d && !isNaN(d) ? `${T.last_notif} · ${snAgo(d, T)}` : T.last_notif;
    const meta = n.priority ? `<span style="color:${prioCol || p.muted};font-weight:600">● ${esc(T["prio_" + n.priority] || n.priority)}</span>` : "";
    const chips = snLastChips(this._hass, n, T, { ok: "badge b-ok", err: "badge b-crit",
      mis: `class="badge" style="background:${p.warnSoft};color:${p.warnInk}"`, skip: "badge b-off" }, false, true);
    const rep = c.repeat_entity ? `<button class="act" id="repBtn">🔁 ${esc(T.repeat)}</button>` : "";
    // Why: the archive card on this page, else the archive card of another view
    const whyHere = n.id && window.__snWhyCards;
    const why = n.id && (whyHere || snCardReach("archive")) ? `<button class="whyb" id="whyBtn">${esc(T.ln_why)} ›</button>` : "";
    const html = snIconify(`${title ? `<div class="lt">${esc(snTitleShow(title))}</div>` : ""}
      <div class="lmm${title ? "" : " solo"}">${esc(msg || "—")}</div>
      ${meta ? `<div class="t">${meta}</div>` : ""}
      <div class="lf">${chips.join("")}</div>
      ${rep || why ? `<div class="lf lb">${rep}${why}</div>` : ""}`, this._config);
    // 1.0.0 (perf): the same notification drawn the same way - nothing to rebuild
    if (html === this._lastHtml && lastEl.firstElementChild) return;
    this._lastHtml = html;
    lastEl.innerHTML = html;
    const wb = lastEl.querySelector("#whyBtn");
    if (wb) wb.onclick = () => { if (!snWhyOpen(n.id)) snGo("archive", { id: n.id }); };
    const rb = lastEl.querySelector("#repBtn");
    if (rb) rb.onclick = () => {
      snRepeat(this._hass, c.repeat_entity);
      rb.textContent = `✔ ${T.repeat}`;
      setTimeout(() => { if (rb.isConnected) rb.textContent = `🔁 ${T.repeat}`; }, 2500);
    };
  }

  _updOcc() {
    const occEl = this.shadowRoot.getElementById("occ");
    if (!occEl) return;
    const esc = snEsc;
    const p = this._palette();
    const T = snT(this._config, this._hass);
    const o = this._occ;
    const html = o ? snIconify(`<div style="display:flex;flex-wrap:wrap;align-items:flex-start">`
      + `<span class="badge ${o.home.length ? "b-ok" : "b-off"}" style="padding:7px 12px;margin:0 6px 6px 0">${esc(T["occ_" + o.state] || o.state)}</span>`
      + o.home.map((n) => `<span class="chip${snCardReach("recipients") ? " go" : ""}" data-gor="1">🏠 ${esc(n)}</span>`).join("")
      + o.away.map((n) => `<span class="chip${snCardReach("recipients") ? " go" : ""}" data-gor="1" style="color:${p.muted}">🚶 ${esc(n)}</span>`).join("") + `</div>`, this._config) : "—";
    // 1.0.0 (perf): rebuilt only when it changed
    if (html === this._occHtml && occEl.firstChild) return;
    this._occHtml = html;
    occEl.innerHTML = html;
    if (o && snCardReach("recipients")) occEl.querySelectorAll("[data-gor]").forEach((c) => { c.onclick = () => snGo("recipients", { persons: o.ids }); });
  }

  /** 0.39.0: active scenarios as rows - name and what it changes - and one line on the effect now. */
  _updScen() {
    const el = this.shadowRoot.getElementById("scen");
    if (!el) return;
    const esc = snEsc;
    const T = snT(this._config, this._hass);
    const reactiveAct = this._activeScenarios();
    const act = reactiveAct !== null ? reactiveAct : this._active;
    const head = this.shadowRoot.getElementById("scenH");
    const reach = snCardReach("scenarios");
    const headHtml = `<span>${esc(T.act_scen)}${act && act.length ? ` · ${act.length}` : ""}</span><span class="sp"></span>`
      + (reach ? `<button class="lnk" id="allScen">${esc(T.ov_all_scen)} ›</button>` : "");
    // 1.0.0 (perf): head and rows rebuilt only when they changed
    if (head && headHtml !== this._scenHeadHtml) {
      this._scenHeadHtml = headHtml;
      head.innerHTML = headHtml;
      const all = head.querySelector("#allScen");
      if (all) all.onclick = () => snGo("scenarios", {});
    }
    if (!act || !act.length) {
      const none = `<span class="badge b-off">${T.none}</span>`;
      if (none !== this._scenHtml) { this._scenHtml = none; el.innerHTML = none; }
      return;
    }
    const muted = new Set(), off = new Set();
    const rows = act.map((s) => {
      const r = this._scenRow(s);
      for (const e of r.effects) {
        if (e.off) off.add(e.alias);
        else if (e.vol === 0) muted.add(e.alias);
      }
      return r.html;
    }).join("");
    for (const a of off) muted.delete(a);
    const bits = [];
    if (muted.size) bits.push(T.ov_eff_mute.replace("{x}", [...muted].join(", ")));
    if (off.size) bits.push(T.ov_eff_off.replace("{x}", [...off].join(", ")));
    const html = snIconify(`<div>${rows}</div><div class="effnow">${esc(T.ov_eff_now)}: <b>${esc(bits.length ? bits.join(" · ") : T.ov_eff_none)}</b></div>`, this._config);
    if (html === this._scenHtml && el.firstChild) return;
    this._scenHtml = html;
    el.innerHTML = html;
    if (reach) el.querySelectorAll("[data-gos]").forEach((c) => { c.onclick = () => snGo("scenarios", { names: [c.dataset.gos] }); });
  }

  /** One active scenario as a row: name, what it silences or turns down; conditions as tooltip. */
  _scenRow(s) {
    const esc = snEsc;
    const T = snT(this._config, this._hass);
    const key = snScenarioKey(s);
    const st = this._hass.states[`switch.supernotify_scenario_${key}`] || this._hass.states[`binary_sensor.supernotify_scenario_${key}`];
    const redraw = () => { if (this.shadowRoot) this._update(); };
    const actNames = [...(snActive.names || [key])];
    const effects = st ? snScenarioEffects(this._hass, st.attributes || {}, key, actNames, redraw) : [];
    const eff = snEffectShort(effects);
    const tr = snTraceEnsure(this._hass, redraw);
    const cl = snScenarioCondLine(this._hass, T, tr && tr[key]);
    const tip = [cl ? `${T.sc_when}: ${cl.text}` : "", eff].filter(Boolean).join("\n");
    return { effects, html: `<div class="scr${snCardReach("scenarios") ? " go" : ""}" data-gos="${esc(key)}"${tip ? ` title="${esc(tip)}"` : ""}>`
      + `<b>${esc(key !== String(s) ? snScenarioName(this._hass, key) : s)}</b><span class="eff">${esc(eff || T.ov_eff_none)}</span></div>` };
  }
}

customElements.define("supernotify-overview-card", SupernotifyOverviewCard);

window.customCards.push({
  type: "supernotify-overview-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/overview.md",
  name: "SuperNotify Overview Card",
  description: "Dashboard overview for SuperNotify: status band (what to look at, with its button, and versions), today's numbers from the archive, last notification with Repeat and Why, who is home, active scenarios with their effect.",
});

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-bands-card — time bands editor
 * One row per band: icon, name, active range, "now" badge on the active
 * band, inline start-time input (input_datetime) and volume slider
 * (input_number). Mirrors the prototype's "Fasce" page.
 * ════════════════════════════════════════════════════════════════════════ */

class SupernotifyBandsCard extends SnCard {
  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("bands");
  }

  // card picker (0.57.0): helpers named like the README's (…start_<band> + …<band>_volume)
  static getStubConfig(hass) {
    const st = (hass && hass.states) || {};
    const bands = {};
    for (const id of Object.keys(st)) {
      const m = id.match(/^input_datetime\.(\w*?)start_(\w+)$/);
      if (!m) continue;
      const vol = `input_number.${m[1]}${m[2]}_volume`;
      if (st[vol]) bands[m[2]] = { start: id, volume: vol };
    }
    return { bands };
  }

  setConfig(config) {
    if (!config || (config.bands != null && typeof config.bands !== "object"))
      throw new Error("bands: {name: {start: input_datetime.x, volume: input_number.y}}");
    config = { ...config, bands: config.bands || {} }; // 0.57.0: no bands yet = a hint, not an error
    this._config = { style: "supernotify", ...config };
    this._rendered = false;
  }

  getCardSize() {
    return 1 + Object.keys(this._config.bands).length;
  }

  _bands() {
    // the volume of each band too (the slider)
    const list = snBands(this._hass, this._config.bands, snT(this._config, this._hass));
    for (const b of list) b.vol = b.volume ? Math.round(+this._st(b.volume) || 0) : null;
    return list;
  }

  _activeKey(bands) {
    const b = snActiveBand(bands);
    return b ? b.key : null;
  }

  _setStart(entity, hhmm) {
    this._hass.callService("input_datetime", "set_datetime", {
      entity_id: entity, time: hhmm + ":00",
    });
  }

  _setVolume(entity, value) {
    this._hass.callService("input_number", "set_value", {
      entity_id: entity, value: +value,
    });
  }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    if (!Object.keys(this._config.bands).length) {
      const T = snT(this._config, this._hass);
      this.shadowRoot.innerHTML = snIconify(`<ha-card style="padding:16px;background:${p.card};color:${p.ink}">
        <div style="font-weight:700;font-size:15px">🕐 ${T.bands_empty_t}</div>
        <div style="color:${p.muted};font-size:13px;line-height:1.5;margin-top:6px">${T.bands_empty}</div>
        <pre style="background:${p.soft};border-radius:10px;padding:10px 12px;font-size:12px;margin:10px 0 0;overflow:auto">bands:
  morning:
    start: input_datetime.notifier_start_morning
    volume: input_number.notifier_morning_volume</pre></ha-card>`, this._config);
      return;
    }
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; }
        ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
        /* 0.59.0: one line per band - name and end, start time, volume slider, percent */
        .row { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(80px, 1fr) 42px;
               align-items: center; gap: 12px; padding: 10px 8px; border-radius: 12px; position: relative; }
        .row + .row::before { content: ""; position: absolute; left: 8px; right: 8px; top: 0;
               border-top: 1px solid ${p.line}; pointer-events: none; }
        .row.act::before, .row.act + .row::before { display: none; }
        @container (max-width: 380px) {
          .row { grid-template-columns: auto minmax(0, 1fr) 42px; row-gap: 6px; }
          .who { grid-column: 1 / -1; }
        }
        .pct { font-weight: 800; font-size: 14px; text-align: right; font-variant-numeric: tabular-nums; }
        .row.act { background: ${p.okSoft}; }
        .row.act .badge { background: ${p.panel}; }
        .who { min-width: 0; }
        .who b { font-size: 14px; }
        .who .rng { font-size: 11.5px; color: ${p.muted}; margin-top: 1px; }
        .badge { border-radius: 999px; padding: 3px 10px; font-size: 11px; white-space: nowrap;
                 display: inline-flex; align-items: center; gap: 4px; vertical-align: 1px; margin: 2px 4px 2px 0;
                 font-weight: 750; background: rgba(46,158,91,.16); color: ${p.ok}; }
        .badge.mute, .row.act .badge.mute { background: rgba(160,160,160,.20); color: ${p.muted}; }
        .badge[hidden] { display: none; }
        .row.mute .who b { opacity: .62; }
        .row.mute input[type=range] { accent-color: ${p.muted}; }
        .hint { font-size: 11.5px; line-height: 1.45; color: ${p.muted};
                border-top: 1px dashed ${p.line}; margin-top: 10px; padding-top: 8px; }
        input[type=time] { border: 1.5px solid ${p.line}; border-radius: 8px;
                 padding: 6px 8px; font-size: 13px; background: ${p.panel}; color: ${p.ink}; }
        input[type=time]:focus { outline: none; border-color: ${p.brand}; }
        .volwrap { min-width: 0; }
        input[type=range] { width: 100%; accent-color: ${p.brand}; }
        .ver { text-align: right; font-size: 10px; color: ${p.muted}; margin-top: 8px; }
        ${SN_FLOW_CSS}
        .flow { column-gap: 22px; }
      </style>
      <ha-card>
        ${snIntro(this._config, this._dark)}<div id="rows" class="flow"></div>
        <div class="hint">🔇 ${snT(this._config, this._hass).mute_hint}</div>
        ${snVer(this._config, "bands", p)}
      </ha-card>`, this._config);
    this._update();
  }

  _update() {
    if (!this.shadowRoot) return;
    // Skip re-render while the user is dragging a slider in this card.
    if (this._dragging) return;
    const bands = this._bands();
    const active = this._activeKey(bands);
    const T = snT(this._config, this._hass);
    const rows = this.shadowRoot.getElementById("rows");
    if (!rows) return; // 0.68.0: nothing drawn yet (no bands configured)

    // Build the row DOM once. Home Assistant calls `set hass` on every state
    // change in the system, so rebuilding here would tear down the
    // <input type=time> under the user and close the native time picker the
    // moment it opens. Only a change in the set or order of bands rebuilds.
    const sig = bands.map((b) => b.key + ":" + (b.min === null ? "-" : b.min)).join("|");
    if (rows.dataset.sig !== sig) {
      rows.innerHTML = snIconify(bands.map((b, i) => {
        const next = bands[(i + 1) % bands.length];
        const isAct = b.key === active;
        const isMute = b.vol === 0;
        return `<div class="row ${isAct ? "act" : ""} ${isMute ? "mute" : ""}" data-row="${snEsc(b.key)}">
        <div class="who"><b>${b.icon} ${snEsc(b.name)}</b> <span class="badge" data-now ${isAct ? "" : "hidden"}>${T.now}</span><span class="badge mute" data-m="${snEsc(b.key)}" ${isMute ? "" : "hidden"}>\u{1F507} ${T.no_voice}</span>
          <div class="rng">${T.until} ${next.hhmm || "\u2014"}${i === bands.length - 1 ? " \u00b7 " + T.crosses : ""}</div>
        </div>
        <input type="time" value="${b.hhmm}" data-e="${snEsc(b.start)}" aria-label="${snEsc(b.name)} - ${T.start}" title="${T.start}">
        <input type="range" class="volwrap" min="0" max="100" value="${b.vol != null ? b.vol : 0}" data-e="${snEsc(b.volume || "")}" data-k="${snEsc(b.key)}" aria-label="${snEsc(b.name)} - ${T.volume}" title="${T.volume}">
        <span class="pct"><span data-l="${snEsc(b.key)}">${b.vol != null ? b.vol : "\u2014"}</span>%</span>
      </div>`;
      }).join(""), this._config);
      rows.dataset.sig = sig;
      this._bind(rows);
    }

    // a band key is free YAML text: quoted for the attribute selector
    const q = (a, k) => `[${a}="${String(k).replace(/["\\]/g, "\\$&").replace(/\n/g, "\\a ")}"]`;
    // Patch values in place, never touching whatever has focus.
    const focused = this.shadowRoot.activeElement;
    bands.forEach((b, i) => {
      const next = bands[(i + 1) % bands.length];
      const row = rows.querySelector(q("data-row", b.key));
      if (!row) return;
      const isAct = b.key === active;
      const isMute = b.vol === 0;
      row.classList.toggle("act", isAct);
      row.classList.toggle("mute", isMute);
      const nowb = row.querySelector("[data-now]");
      if (nowb) nowb.hidden = !isAct;
      const mb = row.querySelector(q("data-m", b.key));
      if (mb) mb.hidden = !isMute;
      const rng = row.querySelector(".rng");
      if (rng) {
        rng.textContent = `${T.until} ${next.hhmm || "\u2014"}`
          + (i === bands.length - 1 ? " \u00b7 " + T.crosses : "");
      }
      const ti = row.querySelector("input[type=time]");
      if (ti && ti !== focused && ti.value !== b.hhmm) ti.value = b.hhmm;
      const ri = row.querySelector("input[type=range]");
      const rv = b.vol != null ? b.vol : 0;
      if (ri && ri !== focused && +ri.value !== rv) ri.value = rv;
      const lab = row.querySelector(q("data-l", b.key));
      if (lab) lab.textContent = b.vol != null ? b.vol : "\u2014";
    });
  }

  _bind(rows) {
    // a band key is free YAML text: quoted for the attribute selector
    const q = (a, k) => `[${a}="${String(k).replace(/["\\]/g, "\\$&").replace(/\n/g, "\\a ")}"]`;
    rows.querySelectorAll("input[type=time]").forEach((inp) => {
      inp.onchange = () => this._setStart(inp.dataset.e, inp.value);
    });
    rows.querySelectorAll("input[type=range]").forEach((inp) => {
      if (!inp.dataset.e) { inp.disabled = true; return; }
      inp.oninput = () => {
        this._dragging = true;
        const l = rows.querySelector(q("data-l", inp.dataset.k));
        if (l) l.textContent = inp.value;
        // Mostra/nasconde subito il badge "niente voce" senza aspettare il re-render.
        const mute = +inp.value === 0;
        const badge = rows.querySelector(q("data-m", inp.dataset.k));
        if (badge) badge.hidden = !mute;
        const row = rows.querySelector(q("data-row", inp.dataset.k));
        if (row) row.classList.toggle("mute", mute);
      };
      inp.onchange = () => {
        this._dragging = false;
        this._setVolume(inp.dataset.e, inp.value);
      };
      // 1.0.0: released on the same value there is no change event: the card stayed frozen
      const stop = () => { if (this._dragging) { this._dragging = false; this._update(); } };
      inp.addEventListener("pointerup", stop);
      inp.addEventListener("pointercancel", stop);
      inp.addEventListener("blur", stop);
      inp.addEventListener("keyup", stop);
    });
  }
}

customElements.define("supernotify-bands-card", SupernotifyBandsCard);

window.customCards.push({
  type: "supernotify-bands-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/bands.md",
  name: "SuperNotify Bands Card",
  description: "Time bands editor: one row per band with active badge, inline start time and volume slider.",
});

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-deliveries-card — the channels (deliveries)
 * One row per delivery entity, grouped by when it starts (on its own, when
 * named, with a scenario, as a fallback): transport icon, alias, what is going
 * on with it now and how its last send went, tags (fallback, action, fixed
 * targets) and an on/off switch. A tap opens the detail, with a dry run of
 * that channel alone when SuperNotify can simulate.
 * ════════════════════════════════════════════════════════════════════════ */

// Transports that resolve area_id/floor_id/label_id natively, because they
// call an HA entity service rather than the legacy notify platform (verified
// against services.yaml — see SuperNotify issue #9 upstream). Everything
// else ignores indirect target categories: has_resolved_target() only sees
// entity_id/device_id for them, so an area/floor/label-only target can end
// up NO_TARGET, silently, on those other channels.
const SN_NATIVE_TARGET_TRANSPORTS = [
  "notify_entity", "alexa_devices", "html5", "ntfy", "kodi", "media_player", "tts", "chime",
];

// readable transport names (0.59.0); a transport not listed keeps its technical name
const SN_TRANSPORT_LABELS = {
  alexa_devices: "Alexa", alexa_media_player: "Alexa Media Player", chime: "Chime", email: "Email",
  mobile_push: "Mobile app", persistent: "Home Assistant", sms: "SMS", telegram: "Telegram", tts: "Text to speech",
  media: "Media player", notify_entity: "Notify entity", generic: "Notify action", pushover: "Pushover", ntfy: "ntfy",
  gotify: "Gotify", matrix: "Matrix", discord: "Discord", html5: "HTML5 push", kodi: "Kodi", google_cast: "Google Cast",
  mqtt: "MQTT", whatsapp: "WhatsApp", signal: "Signal",
};

const SN_TRANSPORT_ICONS = {
  mobile_push: "📱", telegram: "✈️", alexa_media_player: "🗣️", alexa_devices: "🗣️",
  google_cast: "📺", pushover: "🔔", email: "✉️", ntfy: "📢", gotify: "📨",
  lametric: "🕹️", chime: "🎵", persistent: "📌", sms: "💬", tts: "🗣️",
  generic: "⚙️", notify_entity: "🔔", media: "📺", mqtt: "📡",
};

class SupernotifyDeliveriesCard extends SnListCard {
  static snKind = "deliveries";
  static snEntity = "delivery";
  static snEmpty = "no_deliveries";
  static snSize = 8;

  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("deliveries");
  }

  static getStubConfig() {
    return { hide_defaults: true };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = { hide_defaults: true, style: "supernotify", ...config };
    this._rendered = false;
  }

  // one row per delivery switch
  _list() {
    return super._list().filter((d) => !(this._config.hide_defaults && /^default_/i.test(d.name)));
  }

  _css(p) {
    return `.mid .tr { font-size: 11.5px; color: ${p.muted}; margin-top: 2px; }
        .tag { background: transparent; color: ${p.muted};
               overflow: hidden; text-overflow: ellipsis; max-width: 240px; }
        .chd { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin: 0 4px 6px; }
        .cht { font-size: 17px; font-weight: 700; } .chn { font-size: 13px; color: ${p.muted}; }
        .grp h3 { margin: 14px 4px 2px; font-size: 11.5px; font-weight: 700; letter-spacing: .05em;
                  text-transform: uppercase; color: ${p.muted}; }
        .row.dim .em, .row.dim .mid b { opacity: .6; }
        ${snDetailCss(p)}
        ${snDryCss(p)}
        .dprobe { margin: 6px 0 2px; border: 1.5px solid ${p.brand}; background: ${p.panel}; color: ${p.brandD}; border-radius: 999px;
                  padding: 7px 14px; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; min-height: 36px; }
        .dres { cursor: default; }
        .st.warn { color: ${p.warn}; font-weight: 600; } .st.crit { color: ${p.crit}; font-weight: 600; }
        .st.ok { color: ${p.ok}; font-weight: 600; }`;
  }

  // Which group a delivery belongs to, from its inclusion list (SuperNotify 2.5: `inclusion`,
  // older: `selection`). A channel that starts on its own wins over everything else.
  _group(d) {
    const r = d.a.inclusion ?? d.a.selection;
    const inc = Array.isArray(r) ? r : r ? [r] : ["default"];
    if (inc.includes("default")) return "auto";
    if (inc.includes("scenario")) return "scen";
    if (inc.some((x) => /^fallback/.test(x))) return "fallback";
    return "named";
  }

  // Active scenarios that switch this delivery off / on right now (scenario entity attribute
  // `delivery: {<name>: {enabled: …}}`, the same source as the why-card).
  _scenarioEffect(name) {
    return this._scenarioEffects().get(name) || { off: [], on: [] };
  }

  /** 1.0.0 (perf): every delivery's {off, on} at once - the active scenarios looked at once, not once per row. */
  _scenarioEffects() {
    const out = new Map();
    // 0.92.0 (perf): the scenario sensors listed once per states object, not once per row
    for (const id of snScenarioSensorIds(this._hass)) {
      const m = id.match(/^binary_sensor\.supernotify_scenario_(.+)$/);
      if (!m || !snScenarioActive(this._hass, id)) continue;
      const sw = this._hass.states[`switch.supernotify_scenario_${m[1]}`];
      const dl = sw && sw.attributes && typeof sw.attributes.delivery === "object" ? sw.attributes.delivery : null;
      if (!dl) continue;
      let label = null;
      for (const name of Object.keys(dl)) {
        if (dl[name] === undefined) continue;
        if (!out.has(name)) out.set(name, { off: [], on: [] });
        label = label || snScenarioName(this._hass, m[1]);
        (dl[name] && dl[name].enabled === false ? out.get(name).off : out.get(name).on).push(label);
      }
    }
    return out;
  }

  /** 0.66.0: a dry run through this channel only - SuperNotify says if it would send, to whom, or why not. */
  async _runProbe(name) {
    const T = snT(this._config, this._hass);
    this._probe = this._probe || {};
    this._probe[name] = "…";
    this._update();
    try {
      const doc = await snDryRun(this._hass, { message: T.probe_msg, delivery_selection: "fixed", delivery: { [name]: {} } });
      this._probe[name] = snDryHtml(this._hass, T, doc, false);
    } catch (e) {
      this._probe[name] = `✖ ${snEsc((e && (e.message || e.code)) || e)}`;
    }
    this._update();
  }

  _body(dels, T, p) {
    const esc = snEsc;
    const nOn = dels.filter((d) => d.on).length;
    // 1.0.0 (perf): worked out once for all the rows - position, scenario effects, "fallback for"
    const idxOf = new Map(dels.map((d, i) => [d, i]));
    const fx = this._scenarioEffects();
    const fbFor = new Map();
    for (const o of dels) if (Array.isArray(o.a.fallback)) for (const n of o.a.fallback) { if (!fbFor.has(n)) fbFor.set(n, []); fbFor.get(n).push(o); }
    const head = `<div class="chd"><span class="cht">${esc(this._config.title || T.ch_title)}</span>`
      + `<span class="chn">${esc(T.ch_count.replace("{on}", nOn).replace("{tot}", dels.length))}</span></div>`;
    const rowHtml = (d) => {
      const i = idxOf.get(d);
      const tr = d.a.transport || "";
      const em = SN_TRANSPORT_ICONS[tr] || "📤";
      const alias = snDeliveryAlias(this._hass, d.name) || "";
      const tech = alias && alias.toLowerCase() !== d.name.toLowerCase() ? d.name : "";
      // the one line that says what is going on with this channel right now
      let state = "", cls = "";
      if (!d.on) { state = snOverridden(d.a) === false ? T.off_config : T.off_manual; }
      else if (d.a.transport_enabled === false) { state = `⛔ ${T.transport_off}`; cls = "crit"; }
      else {
        const f = fx.get(d.name) || { off: [], on: [] };
        if (f.off.length) { state = `${T.paused_by} ${f.off.join(", ")}`; cls = "warn"; }
        else if (f.on.length && this._group(d) === "scen") { state = `${T.on_by} ${f.on.join(", ")}`; cls = "ok"; }
      }
      const tags = [];
      if (snOverridden(d.a) && d.on) tags.push(snHandTag(d.a, T)); // 0.75.0: switched on by hand
      // 0.77.0: per-delivery fallback (SuperNotify `fallback:` list on the switch)
      const fbName = (n) => snDeliveryAlias(this._hass, n) || n;
      if (Array.isArray(d.a.fallback) && d.a.fallback.length) tags.push(`🛟 ${T.fb_list} ${d.a.fallback.map(fbName).join(", ")}`);
      const fbOf = (fbFor.get(d.name) || []).map((o) => fbName(o.name));
      if (fbOf.length) tags.push(`🛟 ${T.fb_for} ${fbOf.join(", ")}`);
      if (d.a.action) tags.push(`⚙️ ${d.a.action}`);
      const tgt = d.a.target;
      const nTgt = Array.isArray(tgt) ? tgt.length : tgt && typeof tgt === "object" ? Object.keys(tgt).length : tgt ? 1 : 0;
      if (nTgt) tags.push(`🎯 ${nTgt} ${T.fixed_targets}`);
      if (d.a.target_usage && d.a.target_usage !== "no_action") tags.push(`↔️ ${d.a.target_usage}`);
      if (SN_NATIVE_TARGET_TRANSPORTS.includes(tr)) tags.push(T.native_target_tag);
      // 0.89.0: how the last send went (SuperNotify >= 2.14)
      const lsTxt = snLastSendText(d.a, T);
      const lsK = (snLastSend(d.a) || {}).k;
      const meta = [state ? `<span class="st ${cls}">${esc(state)}</span>` : "",
        lsTxt ? `<span class="st ls${lsK === "err" ? " crit" : ""}">${esc(lsTxt)}</span>` : "",
        snTech(tech, alias || d.name), tr && !snSame(tr, d.name) && !snSame(tr, alias) ? snTech(tr, "") : ""].filter(Boolean).join(" · ");
      const open = this._open && this._open.has(d.id);
      const det = open ? snDetailHtml([
        [T.det_last, snLastSendText(d.a, T) || undefined],
        [T.det_transport, tr || undefined],
        [T.det_action, d.a.action || undefined],
        [T.det_target, snTargetList(d.a.target)],
        [T.det_target_req, d.a.target_required || undefined],
        [T.det_target_use, d.a.target_usage || undefined],
        [T.det_inclusion, d.a.inclusion || undefined],
        [T.det_select, d.a.selection_rank || undefined],
        ...Object.entries(d.a.options || {}).map(([k, v]) => [k, v, true]),
        [T.det_data, d.a.data && Object.keys(d.a.data).length ? d.a.data : undefined],
        [T.det_debug, d.a.debug ? true : undefined],
      ], T, this._config, this._hass) + (snDryAvailable(this._hass, this._config)
        ? `<button class="dprobe" data-n="${esc(d.name)}">▶ ${esc(T.dl_probe)}</button>${this._probe && this._probe[d.name] ? `<div class="dryBox dres">${this._probe[d.name]}</div>` : ""}` : "") : "";
      return `<div class="row${d.on ? "" : " dim"}" data-i="${i}" aria-expanded="${open ? "true" : "false"}" data-sn-a11y="row" tabindex="0" role="button">
        <span class="em">${em}</span>
        <div class="mid"><b>${esc(alias || d.name)}</b>
          <div class="tr">${meta}</div>
          ${tags.length ? `<div class="tags">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
          ${det}
        </div><span class="chev" aria-hidden="true">${open ? "▴" : "▾"}</span>
        ${snSwitchHtml(p, d.id, d.on, alias || d.name)}
      </div>`;
    };
    let body;
    if (this._config.group === false) {
      body = dels.map(rowHtml).join("");
    } else {
      const order = [["auto", T.grp_auto], ["named", T.grp_named], ["scen", T.grp_scen], ["fallback", T.grp_fallback]];
      body = order.map(([k, label]) => {
        const g = dels.filter((d) => this._group(d) === k);
        return g.length ? `<section class="grp"><h3>${esc(label)} · ${g.length}</h3>${g.map(rowHtml).join("")}</section>` : "";
      }).join("");
    }
    // 0.65.0: "undo the changes made by hand" lives in the tools card (all or one kind)
    return head + body;
  }

  _onRow(d, node, e) {
    const pb = e.target.closest(".dprobe");
    if (pb) { this._runProbe(pb.dataset.n); return; }
    super._onRow(d, node, e);
  }
}

customElements.define("supernotify-deliveries-card", SupernotifyDeliveriesCard);

window.customCards.push({
  type: "supernotify-deliveries-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/deliveries.md",
  name: "SuperNotify Deliveries Card",
  description: "Delivery dashboard: auto-discovered rows with transport icon, selection/action/target tags and a live on/off switch.",
});

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-transports-card — the transport adaptors
 * One row per transport entity (switch, or the older binary_sensor): icon,
 * name, how many channels use it, an error tag when it has failed, and an
 * on/off switch. A tap opens the detail (last error, delivery defaults).
 * ════════════════════════════════════════════════════════════════════════ */

class SupernotifyTransportsCard extends SnListCard {
  static snKind = "transports";
  static snEntity = "transport";
  static snEmpty = "no_transports";
  static snSize = 6;

  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("transports");
  }

  _css(p) {
    return `.tag.err { color: ${p.crit}; border-color: ${p.crit}; background: rgba(226,60,60,.08); }
        ${snDetailCss(p)}
        .det { background: ${p.panel}; border: 1px solid ${p.line}; }`;
  }

  _body(trs, T, p) {
    const esc = snEsc;
    // 1.0.0 (perf): channels per transport counted once, not once per row
    const usedBy = new Map();
    for (const d of snEntityRows(this._hass, "delivery")) {
      const tr = d.a && d.a.transport;
      if (tr) usedBy.set(tr, (usedBy.get(tr) || 0) + 1);
    }
    return trs.map((t, i) => {
      const em = SN_TRANSPORT_ICONS[t.name] || "🔌";
      const tags = [];
      if (snHandTag(t.a, T, true)) tags.push(snHandTag(t.a, T, true)); // 0.75.0
      const errCount = +t.a.error_count || 0;
      if (errCount > 0) tags.push(`<span class="tag err">⚠️ ${errCount}${t.a.last_error_at ? ` · ${esc(snWhen(t.a.last_error_at))}` : ""} · ${esc(t.a.last_error_message || "")}</span>`);
      let alias = snCleanName(t.a.friendly_name, t.name);
      if (/Transport Adaptor$/i.test(alias)) alias = "";
      const label = alias || SN_TRANSPORT_LABELS[t.name] || t.name;
      const used = usedBy.get(t.name) || 0;
      const use = used ? `${T.tr_used} ${snPl(T, "channels", used)}` : T.tr_unused;
      const open = this._open && this._open.has(t.id);
      const dd = t.a.delivery_defaults || {};
      const det = open ? snDetailHtml([
        [T.det_err_last, t.a.last_error_at ? snWhen(t.a.last_error_at) : undefined, false, "err"],
        [T.det_err_in, t.a.last_error_in || undefined, false, "err"],
        [T.det_err_n, errCount || undefined, false, "err"],
        [T.det_action, dd.action || undefined],
        [T.det_target, snTargetList(dd.target)],
        [T.det_target_req, dd.target_required || undefined],
        [T.det_target_use, dd.target_usage || undefined],
        [T.det_inclusion, dd.inclusion || undefined],
        [T.det_prio, dd.priority || undefined],
        [T.det_occ, dd.occupancy && dd.occupancy !== "all" ? dd.occupancy : undefined],
        ...Object.entries(dd.options || {}).map(([k, v]) => [k, v, true]),
        [T.det_data, dd.data && Object.keys(dd.data).length ? dd.data : undefined],
      ], T, this._config, this._hass) : "";
      return `<div class="row" data-i="${i}" aria-expanded="${open ? "true" : "false"}" data-sn-a11y="row" tabindex="0" role="button">
        <span class="em">${em}</span>
        <div class="mid"><b>${esc(label)}</b>
          <div class="sub">${[snTech(t.name, label), esc(use)].filter(Boolean).join(" · ")}</div>
          ${tags.length ? `<div class="tags">${tags.join("")}</div>` : ""}
          ${det}
        </div><span class="chev" aria-hidden="true">${open ? "▴" : "▾"}</span>
        ${snSwitchHtml(p, t.id, t.on, t.name)}
      </div>`;
    }).join("");
  }
}

customElements.define("supernotify-transports-card", SupernotifyTransportsCard);

window.customCards.push({
  type: "supernotify-transports-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/transports.md",
  name: "SuperNotify Transports Card",
  description: "Transport adaptors dashboard: auto-discovered rows with icon, error tag if any, and a live on/off switch.",
});

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-recipients-card — the recipients
 * One row per recipient entity: name, home or away from the linked person,
 * contact tags (email, phone, mobile devices that open on a tap, delivery
 * overrides), when it was last notified, a test send through notify.recipient_*
 * and an on/off switch. A tap on the row opens Home Assistant's dialog.
 * ════════════════════════════════════════════════════════════════════════ */

class SupernotifyRecipientsCard extends SnListCard {
  static snKind = "recipients";
  static snEntity = "recipient"; // one row per recipient switch
  static snEmpty = "no_recipients";
  static snSize = 4;

  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("recipients");
  }

  /** A link from another card (0.65.0): outline these people. */
  _focus(d) {
    const ps = ((d && d.persons) || []).filter(Boolean);
    if (ps.length) snFlash(this, ps.map((n) => `.row[data-person="${CSS.escape(n)}"]`).join(","));
  }

  _css(p) {
    return `.em { font-size: 24px; }
        .mid b { text-transform: capitalize; }
        .tag { overflow: hidden; text-overflow: ellipsis; max-width: 220px; }
        .tag.warn { color: #c77700; }
        .gear { font-size: 17px; opacity: .5; flex-shrink: 0; cursor: pointer;
                transition: opacity .15s; padding: 2px; }
        .gear:hover { opacity: 1; }
        .last { margin-top: 5px; font-size: 11.5px; color: ${p.muted}; cursor: pointer; }
        .last b { color: ${p.ink}; text-transform: none; }
        .last.none { cursor: default; opacity: .7; }
        button.tag { font: inherit; font-size: 11px; font-weight: 650; cursor: pointer; }
        .devs { margin-top: 6px; display: flex; flex-direction: column; gap: 3px; }
        .dv { font-size: 12px; } .dv b { font-size: 12.5px; text-transform: none; margin-right: 6px; } .dv span { color: ${p.muted}; }
        .tst { margin-top: 7px; border: 1.5px solid ${p.line}; background: ${p.panel}; color: ${p.brandD}; border-radius: 999px;
               padding: 4px 12px; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; min-height: 30px; }
        .tst.arm { background: ${p.brand}; border-color: ${p.brand}; color: ${p.onBrand}; }`;
  }

  _body(recs, T, p) {
    const esc = snEsc;
    // 1.0.0 (perf): the archive index read once for every row (it was asked once per recipient)
    this._lastIdx = null;
    return recs.map((r, i) => {
      const personId = r.a.entity_id;
      const pState = personId ? (this._hass.states[personId] || {}).state : undefined;
      const home = pState === "home";
      const tags = [];
      const hand = snHandTag(r.a, T, true); // 0.75.0
      if (r.a.email) tags.push(`✉️ ${r.a.email}`);
      if (r.a.phone_number) tags.push(`💬 ${r.a.phone_number}`);
      const nDev = Array.isArray(r.a.mobile_devices) ? r.a.mobile_devices.length : 0;
      if (nDev) tags.push(`<button class="tag devb" data-dev="${esc(r.name)}" aria-expanded="${this._openDev && this._openDev.has(r.name) ? "true" : "false"}">📱 ${snPl(T, "devices", nDev)} ${this._openDev && this._openDev.has(r.name) ? "▴" : "▾"}</button>`);
      const nOvr = r.a.delivery && typeof r.a.delivery === "object" ? Object.keys(r.a.delivery).length : 0;
      if (nOvr) tags.push(`🔗 ${snPl(T, "overrides", nOvr)}`);
      if (!tags.length) tags.push(`<span class="tag warn">⚠️ ${T.no_contact}</span>`);
      if (hand) tags.unshift(hand);
      const alias = snCleanName(r.a.friendly_name, r.name);
      const last = this._lastNotified(r.name);
      const hasNotify = !!this._hass.states[`notify.recipient_${r.name}`];
      const lastHtml = last
        ? `<div class="last" data-why="${esc(last.id || "")}" data-ent="${esc(last.entity)}">🔔 ${esc(T.last_notified)}: <b>${esc(snAgo(last.when, T))}</b>${last.title ? ` · ${esc(last.title)}` : ""}</div>`
        : (hasNotify ? `<div class="last none">🔕 ${esc(T.never_notified)}</div>` : "");
      return `<div class="row" data-sn-a11y="row" tabindex="0" role="button" data-i="${i}" data-person="${esc(r.a.entity_id || r.a.person || "")}">
        <span class="em">👤</span>
        <div class="mid"><b>${esc(alias || r.name)}</b>
          <span class="sub">${esc(personId || "")}${pState !== undefined ? ` · <span style="white-space:nowrap">${home ? "🏠 " + T.home : "🚗 " + T.away}</span>` : ""}</span>
          <div class="tags">${tags.map((t) => t.startsWith("<") ? t : `<span class="tag">${esc(t)}</span>`).join("")}</div>
          ${nDev && this._openDev && this._openDev.has(r.name) ? `<div class="devs">${r.a.mobile_devices.map((d) => {
            const model = [d.manufacturer, d.model].filter(Boolean).join(" ");
            const os = [d.os_name, d.os_version].filter(Boolean).join(" ");
            return `<div class="dv"><b>${esc(d.device_name || d.mobile_app_id || "?")}</b><span>${esc([model, os, d.app_version ? "app " + d.app_version : ""].filter(Boolean).join(" · "))}</span></div>`;
          }).join("")}</div>` : ""}
          ${lastHtml}
          ${hasNotify ? `<button class="tst${this._armed === r.name ? " arm" : ""}" data-tst="${esc(r.name)}">${this._armed === r.name ? "✉️ " + esc(T.rc_test_confirm) : "✉️ " + esc(T.rc_test)}</button>` : ""}
        </div>
        <span class="gear" title="${esc(T.details)}" aria-label="${esc(T.details)}">⚙️</span>
        ${snSwitchHtml(p, r.id, r.on, alias || r.name)}
      </div>`;
    }).join("");
  }

  // 1.0.0 (perf): rebuilt only when it changed (the "sent" mark and an error line are part of what is shown)
  _key(html) {
    return this._sentErr ? null : `${html}|${this._sent || ""}`;
  }

  // a tap on the row opens HA's dialog
  _onRow(r, node, e) {
    if (e.target.closest(".devb") || e.target.closest(".tst") || e.target.closest(".last[data-ent]")) return;
    this._moreInfo(r.id);
  }

  _onOther(e) {
    // 0.62.0: the person's devices (model, system, app version) on request
    const dv = e.target.closest(".devb");
    if (dv) {
      e.stopPropagation();
      this._openDev = this._openDev || new Set();
      const n = dv.dataset.dev;
      if (this._openDev.has(n)) this._openDev.delete(n); else this._openDev.add(n);
      this._update();
      return true;
    }
    // 0.62.0: test message through the whole pipeline (scenarios, snoozes, dupe check), two taps
    const b = e.target.closest(".tst");
    if (b) {
      e.stopPropagation();
      const n = b.dataset.tst;
      if (this._armed !== n) {
        this._armed = n;
        clearTimeout(this._armT);
        this._armT = setTimeout(() => { this._armed = null; this._update(); }, 4000);
        this._update();
        return true;
      }
      this._armed = null;
      clearTimeout(this._armT);
      const T2 = snT(this._config, this._hass);
      const when = new Date();
      this._hass.callService("notify", "send_message", {
        entity_id: `notify.recipient_${n}`, title: T2.rc_test_title,
        message: `${T2.rc_test_msg} ${snHm(when)}`,
      }).then(() => {
        this._sent = n; this._update();
        clearTimeout(this._sentT);
        this._sentT = setTimeout(() => { this._sent = null; this._update(); }, 4000);
      }).catch((err) => { this._sentErr = `${n}: ${(err && err.message) || err}`; this._update(); });
      snEnquireBust(1500);
      return true;
    }
    const ln = e.target.closest(".last[data-ent]");
    if (ln) {
      e.stopPropagation();
      if (!snWhyOpen(ln.dataset.why)) this._moreInfo(ln.dataset.ent);
      return true;
    }
    return false;
  }

  _after(rows, T) {
    const esc = snEsc;
    if (this._sent || this._sentErr) {
      const tb = this._sent && rows.querySelector(`.tst[data-tst="${this._sent}"]`);
      if (tb) tb.textContent = "✔ " + T.rc_test_sent;
      if (this._sentErr) { rows.insertAdjacentHTML("afterbegin", `<div class="tag warn">${esc(this._sentErr)}</div>`); this._sentErr = null; this._rowsHtml = null; }
    }
  }

  // 1.0.0: no redraw of a card that left the page (the two-tap test button, the "sent" mark)
  disconnectedCallback() {
    clearTimeout(this._armT); this._armed = null;
    clearTimeout(this._sentT); this._sent = null;
  }

  /**
   * SuperNotify 2.7.0 stamps notify.recipient_<name> (state = ISO time, with the
   * notification's context) on every delivery that reaches the recipient. The
   * archive index gives the title: the notification created closest to that time,
   * within 2 minutes. The index is the enquire_archive store.
   */
  _lastNotified(name) {
    const entity = `notify.recipient_${name}`;
    const st = this._hass.states[entity];
    const when = st && st.state ? new Date(st.state) : null;
    if (!when || isNaN(when.getTime())) return null;
    // 0.86.0: title and time are all it needs - the light list, the newest few in full
    // 1.0.0 (perf): asked once per redraw for all the rows (_update clears _lastIdx)
    if (!this._lastIdx) {
      snArchiveStore.ensure(this._hass, SN_ARCHIVE_FULL_RECENT, this._config.trigger_entity);
      snArchiveStore.ensureLight(this._hass, SN_ARCHIVE_LIGHT, this._config.trigger_entity);
      this._lastIdx = snArchiveStore.getIndex().items || [];
    }
    const items = this._lastIdx;
    const ts = when.getTime() / 1000;
    let best = null;
    for (const it of items) {
      const d = Math.abs((it.t || 0) - ts);
      if (d <= 120 && (!best || d < best.d)) best = { d, it };
    }
    return { when, entity, id: best ? best.it.id : null, title: best ? best.it.ti : null };
  }
}

customElements.define("supernotify-recipients-card", SupernotifyRecipientsCard);

window.customCards.push({
  type: "supernotify-recipients-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/recipients.md",
  name: "SuperNotify Recipients Card",
  description: "Recipients dashboard: home state, contact tags (email, phone, devices) and a live on/off switch.",
});

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-scenarios-card — scenarios dashboard
 * Auto-discovers the scenario entities SuperNotify exposes. "Active now"
 * badge: with `scenario_control: {refresh: true}` it reads the real,
 * reactive on/off state of binary_sensor.supernotify_scenario_* directly —
 * instant, no polling. With refresh off, where that state stays
 * "unknown", it falls back to the enquire_active_scenarios response
 * service (polled every poll_seconds). Per-delivery override tags
 * (enabled/disabled) come from entity attributes. Optional groups
 * reproduce the prototype categories.
 * ════════════════════════════════════════════════════════════════════════ */

const SN_SCENARIO_ICONS = {
  critical_panic: "🚨", high_priority: "⬆️", alexa_low_whisper: "🔉",
  phone_notifications_off: "📵", screen_notifications_off: "🖥️",
  dnd_workdays: "💼", dnd_holidays: "🏖️",
  xmas: "🎄", halloween: "👻", alone_night: "🌙", multi_home: "👨‍👩‍👧",
  early_morning: "🌅", morning: "🌤️", afternoon: "☀️", evening: "🌇",
  night: "🌙", late_night: "🌃", emergency: "🚨",
  alarm_disarmed: "🛡️", alarm_armed: "🔒",
};

// 1.0.0: `icons: {scenario_name: "🔔"}` in the scenarios / simulator card config sets an icon
// for a scenario of your own; the built-in list only knows SuperNotify's examples
function snScenarioIcon(config, name) {
  const own = config && config.icons;
  return (own && own[name]) || SN_SCENARIO_ICONS[name] || "🎬";
}

class SupernotifyScenariosCard extends SnCard {
  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("scenarios");
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    this._config = { style: "supernotify", groups: null, ...(config || {}) };
    this._rendered = false;
  }

  _onHass(hass, fresh, changed) {
    super._onHass(hass, fresh, changed);
    // connectedCallback may have run before hass: first data now
    if (!this._booted) { this._booted = true; this._refresh(); }
    // 1.0.0: without the old poll the condition lines must still follow the clock - the shared trace is read
    // again at most every 30 s (snTraceEnsure), and snChanged brings a redraw at least once a minute
    else if (changed) this._loadTrace();
  }

  getCardSize() {
    return 10;
  }

  // 1.0.0 (perf): no poll of its own - the active scenarios come from snActive (shared by every card,
  // read every 30 s and after a change; a change of the list redraws the card through snChanged).
  // `poll_seconds` is still accepted and ignored.
  connectedCallback() {
    this._refresh();
    this._onRefresh = this._onRefresh || (() => this._refresh());
    window.addEventListener("supernotify-refresh", this._onRefresh);
  }

  disconnectedCallback() {
    if (this._onRefresh) window.removeEventListener("supernotify-refresh", this._onRefresh);
  }

  _refresh() {
    if (!this._hass) return;
    snActiveEnsure(this._hass);
    // before snActive's first answer: drawn again when it comes (the same shared request, no second call)
    const svc = this._hass.services && this._hass.services.supernotify;
    if (!snActive.names && snActive.busy && !(svc && !svc.enquire_active_scenarios)) {
      snEnquire(this._hass, "enquire_active_scenarios").catch(() => {}).then(() => { if (this._rendered) this._update(); });
    }
    this._loadTrace();
    if (this._rendered) this._update();
  }

  _scenarios() {
    // One entry per scenario: switch.* = enabled (and the full attributes),
    // binary_sensor.* = conditions hold, or - for a scenario without
    // conditions - the manual on/off state (bsId + manual).
    const byName = new Map();
    if (!this._hass) return [];
    // 1.0.0 (perf): the scenario sensors and switches listed once per states object (snScenarioSensorIds,
    // snEntityRows), not a scan of every entity of the house (the rows are sorted when drawn)
    const ids = snScenarioSensorIds(this._hass).concat(snEntityRows(this._hass, "scenario").map((r) => r.id));
    for (const id of ids) {
      const m = id.match(/^(switch|binary_sensor)\.supernotify_scenario_(.+)$/);
      if (!m) continue;
      const s = this._hass.states[id];
      const e = byName.get(m[2]) || { name: m[2], id, a: s.attributes || {}, state: "unknown", swId: null, bsId: null, manual: false, enabled: undefined };
      if (m[1] === "switch") {
        e.swId = id; e.id = id; e.a = s.attributes || {};
        e.enabled = s.state === "on";
      } else {
        e.state = s.state;
        e.bsId = id;
        e.manual = snIsManualScenario(this._hass, id);
        if (!e.swId) { e.id = id; e.a = s.attributes || {}; }
      }
      byName.set(m[2], e);
    }
    for (const e of byName.values()) if (e.enabled === undefined) e.enabled = e.a.enabled !== false;
    return [...byName.values()];
  }

  // binary_sensor.supernotify_scenario_* reports a real on/off state, recomputed
  // reactively with `scenario_control: {refresh: true}` — no need to wait for the
  // next enquire_active_scenarios poll. Returns null (not an empty array) when
  // every scenario is "unknown"/"unavailable" (refresh off), so the caller can
  // fall back to the polled list.
  _reactiveActive(all) {
    snActiveEnsure(this._hass);
    if (snActive.names) return all.filter((s) => snActive.names.has(s.name) && s.enabled).map((s) => s.name);
    const known = all.filter((s) => !["unknown", "unavailable"].includes(s.state));
    if (!known.length) return null;
    return known.filter((s) => s.state === "on" && s.enabled).map((s) => s.name);
  }

  /** enquire_active_scenarios with trace: true, read when a row opens (at most every 30 s). */
  _loadTrace() {
    // 0.78.0: shared by the cards (snTraceEnsure) and read at every refresh, not only on a tap
    this._trace = snTraceEnsure(this._hass, () => { this._trace = snTrace.map; if (this._rendered) this._update(); }) || this._trace;
  }

  /** What a scenario changes: two dry runs, with and without it, compared channel by channel. */
  async _runDiff(name, isAct) {
    const T = snT(this._config, this._hass);
    this._diff = this._diff || {};
    this._diff[name] = "…";
    this._update();
    try {
      const act = [...(snActive.names || [])];
      const msg = { message: T.probe_msg };
      // 1.0.0 (perf): the two dry runs together; the one without changes kept 30 s while the active scenarios stay
      const bc = this._diffBase;
      const baseP = bc && bc.v === snActive.v && bc.msg === msg.message && Date.now() - bc.at < 30000 ? bc.p : snDryRun(this._hass, msg);
      if (baseP !== (bc && bc.p)) {
        const ent = { v: snActive.v, msg: msg.message, at: Date.now(), p: baseP };
        this._diffBase = ent;
        baseP.catch(() => { if (this._diffBase === ent) this._diffBase = null; });
      }
      const [base, other] = await Promise.all([baseP, isAct
        ? snDryRun(this._hass, { ...msg, constrain_scenarios: act.filter((n) => n !== name).length ? act.filter((n) => n !== name) : ["__none__"] })
        : snDryRun(this._hass, { ...msg, apply_scenarios: [name] })]);
      const a = snDrySending(base), b = snDrySending(other);
      const add = [...b].filter((x) => !a.has(x)), rem = [...a].filter((x) => !b.has(x));
      const nm = (x) => snEsc(snDeliveryAlias(this._hass, x) || x);
      this._diff[name] = `<div class="wh">${snEsc(isAct ? T.sc_diff_off : T.sc_diff_on)}</div>`
        + add.map((x) => `<div class="wl y">+ ${snEsc(T.sc_diff_add)} ${nm(x)}</div>`).join("")
        + rem.map((x) => `<div class="wl n">− ${snEsc(T.sc_diff_rem)} ${nm(x)}</div>`).join("")
        + (add.length || rem.length ? "" : `<div class="wl q">${snEsc(T.sc_diff_none)}</div>`);
    } catch (e) {
      this._diff[name] = `✖ ${snEsc((e && (e.message || e.code)) || e)}`;
    }
    this._update();
  }

  _detailHtml(s, isAct) {
    const T = snT(this._config, this._hass);
    const esc = snEsc;
    const sc = this._trace && this._trace[s.name];
    let h = `<div class="det"><div class="dsec">${esc(T.sc_why)}</div>`;
    h += s.manual ? `<div class="wl">${esc(T.sc_manual_why)}</div>` : sc ? snScenarioWhyHtml(this._hass, T, sc, isAct) : `<div class="wl q">…</div>`;
    if (snDryAvailable(this._hass, this._config)) {
      h += `<button class="sdiff" data-act="${isAct ? 1 : 0}">${esc(isAct ? T.sc_diff_btn_off : T.sc_diff_btn_on)}</button>`;
      if (this._diff && this._diff[s.name]) h += `<div class="sdres">${this._diff[s.name]}</div>`;
    }
    return h + `<button class="dmore">${esc(T.det_more)} ›</button></div>`;
  }

  /** A link from another card (0.65.0): outline these scenarios. */
  _focus(d) {
    const names = (d && d.names) || [];
    if (names.length) snFlash(this, names.map((n) => `.row[data-name="${CSS.escape(n)}"]`).join(","));
  }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; }
        ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
        .sec { font-size: 11px; letter-spacing: .06em; text-transform: uppercase;
               font-weight: 800; color: ${p.muted}; margin: 14px 0 6px; }
        .sec:first-child { margin-top: 0; }
        .row { display: flex; align-items: center; gap: 12px; padding: 9px 8px; position: relative;
               cursor: pointer; border-radius: 8px; }
        .row + .row::before { content: ""; position: absolute; left: 8px; right: 8px; top: 0;
               border-top: 1px solid ${p.line}; pointer-events: none; }
        .row.act { background: ${p.okSoft}; }
        .row.act .badge { background: ${p.panel}; }
        .row:hover { background: ${p.soft}; }
        .em { font-size: 20px; flex-shrink: 0; width: 26px; text-align: center; }
        .mid { flex: 1; min-width: 0; }
        .mid b { font-size: 13.5px; }
        .tags { margin-top: 3px; display: flex; flex-wrap: wrap; gap: 4px; }
        .tag { border: 1px solid ${p.line}; background: ${p.soft}; color: ${p.brandD};
               border-radius: 7px; padding: 1px 7px; font-size: 10.5px; font-weight: 650;
               white-space: nowrap; }
        .tag.on { color: ${p.ok}; }
        .tag.off { color: ${p.crit}; }
        .tag.mod { color: ${p.brandD}; }
        .tag.warn { color: ${p.warn || "#b26a00"}; border-color: ${p.warn || "#b26a00"}; }
        .cond { margin-top: 2px; font-size: 11.5px; color: ${p.muted}; line-height: 1.4; }
        .cond .y { color: ${p.ok}; } .cond .n { color: ${p.crit}; }
        .cwarn { margin-top: 3px; font-size: 11.5px; font-weight: 650; color: ${p.warn || "#b26a00"}; }
        .badge { border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: 750;
                 flex-shrink: 0; }
        .b-act { background: rgba(46,158,91,.16); color: ${p.ok}; }
        .b-dis { background: rgba(226,60,60,.10); color: ${p.crit}; }
        .row.dis .mid { opacity: .55; }
        .apb { flex-shrink: 0; border: 1.5px solid ${p.brand}; background: ${p.panel}; color: ${p.brandD}; border-radius: 999px;
               padding: 6px 12px; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; min-height: 32px; }
        .apb.on { background: ${p.ok}; border-color: ${p.ok}; color: #fff; }
        ${snDetailCss(p)}
        .det { cursor: default; }
        .dsec { font-size: 11px; letter-spacing: .05em; text-transform: uppercase; font-weight: 800; color: ${p.muted}; margin-bottom: 4px; }
        .wh { font-weight: 700; margin: 2px 0 4px; }
        .wl { padding: 2px 0; } .wl.y { color: ${p.ok}; } .wl.n { color: ${p.crit}; } .wl.q, .wq { color: ${p.muted}; }
        .sdiff { margin: 8px 0 2px; border: 1.5px solid ${p.brand}; background: ${p.panel}; color: ${p.brandD}; border-radius: 999px;
                 padding: 7px 14px; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; min-height: 36px; }
        .sdres { margin-top: 6px; }
        ${SN_SWITCH_CSS}
        ${SN_FLOW_CSS}
        .ver { text-align: right; font-size: 10px; color: ${p.muted}; margin-top: 8px; }
      </style>
      <ha-card>
        ${snIntro(this._config, this._dark)}<div id="rows" class="flow"></div>
        ${snVer(this._config, "scenarios", p)}
      </ha-card>`, this._config);
    this._update();
  }

  _rowHtml(s, i, active) {
    const esc = snEsc;
    // 1.0.0 (perf): strings and palette from _update (once per drawing, not per row)
    const T = this._rT || snT(this._config, this._hass);
    const isAct = active.includes(s.name);
    const em = snScenarioIcon(this._config, s.name);
    const tags = [];
    // 0.78.0: what the scenario does to each channel (volume, options, who undoes it)
    const redraw = () => { if (this._rendered) this._update(); };
    const effs = snScenarioEffects(this._hass, s.a, s.name, active, redraw);
    for (const e of effs.slice(0, 6)) tags.push(snEffectChip(this._hass, e, T));
    if (effs.length > 6) tags.push(`<span class="tag">+${effs.length - 6}</span>`);
    const warns = effs.filter((e) => e.by.length || e.chanOff).map((e) => e.by.length
      ? T.sc_by.replace("{d}", e.alias).replace("{s}", e.by.map((x) => snScenarioName(this._hass, x)).join(", "))
      : T.sc_chan_off.replace("{d}", e.alias));
    const cl = s.manual ? null : snScenarioCondLine(this._hass, T, this._trace && this._trace[s.name]);
    const ags = Array.isArray(s.a.action_groups) ? s.a.action_groups : [];
    if (ags.length) tags.push(`<span class="tag">🔘 ${esc(ags.join(", "))}</span>`);
    if (s.a.media) tags.push(`<span class="tag">📷 ${T.media}</span>`);
    if (s.manual) tags.unshift(`<span class="tag">✋ ${T.manual}</span>`);
    const hand = snHandTag(s.a, T, true);
    if (hand) tags.unshift(hand); // 0.75.0
    const alias = snCleanName(s.a.friendly_name, s.name);
    const p = this._rP || this._palette();
    // the scenario switch; a read-only badge if the switch is missing.
    const ctl = s.swId
      ? snSwitchHtml(p, s.swId, s.enabled, alias || s.name, T.enabled_lbl)
      : (s.enabled === false ? `<span class="badge b-dis">${T.disabled}</span>` : "");
    // Manual scenario (no conditions): its binary_sensor state IS the control.
    const man = s.manual && s.bsId
      ? `<button class="apb${s.state === "on" ? " on" : ""}" data-id="${esc(s.bsId)}" data-on="${s.state === "on" ? 1 : 0}"
          aria-pressed="${s.state === "on"}" title="${esc(s.state === "on" ? T.apply_off : T.apply_now)}">${s.state === "on" ? "✔ " + esc(T.applied) : esc(T.apply_now.charAt(0).toUpperCase() + T.apply_now.slice(1))}</button>`
      : "";
    return `<div class="row ${isAct ? "act" : ""} ${s.enabled === false ? "dis" : ""}" data-i="${i}" data-name="${esc(s.name)}" aria-expanded="${this._open && this._open.has(s.name) ? "true" : "false"}">
      <span class="em">${em}</span>
      <div class="mid"><b>${esc(alias || s.name)}</b>
        ${alias && !snSame(alias, s.name) ? `<span style="color:${p.muted}"> · ${snTech(s.name, alias)}</span>` : ""}
        ${cl ? `<div class="cond" title="${esc(T.sc_when + ": " + cl.text)}">⏱ ${cl.parts.length ? cl.parts.map((p) => `<span class="${p.ok === true ? "y" : p.ok === false ? "n" : "q"}">${p.ok === true ? "✓ " : p.ok === false ? "✕ " : ""}${esc(p.t)}</span>`).join(" · ") : esc(cl.text)}</div>` : ""}
        <div class="tags">${tags.join("")}</div>
        ${warns.map((w) => `<div class="cwarn">⚠ ${esc(w)}</div>`).join("")}
        ${this._open && this._open.has(s.name) ? this._detailHtml(s, isAct) : ""}
      </div>
      ${isAct ? `<span class="badge b-act">${T.active_now}</span>` : ""}
      ${man}
      ${ctl}
    </div>`;
  }

  _update() {
    if (!this.shadowRoot) return;
    this._rT = snT(this._config, this._hass);
    this._rP = this._palette();
    try { this._update0(); } finally { this._rT = this._rP = null; }
  }

  _update0() {
    const all = this._scenarios();
    const reactive = this._reactiveActive(all);
    const active = reactive !== null ? reactive : (this._active || []);
    const rows = this.shadowRoot.getElementById("rows");
    if (!all.length) {
      rows.innerHTML = snIconify(`<span class="tag">${snT(this._config, this._hass).no_scenarios}</span>`, this._config);
      return;
    }
    const sortFn = (x, y) => {
      const ax = active.includes(x.name) ? 0 : 1, ay = active.includes(y.name) ? 0 : 1;
      return ax === ay ? x.name.localeCompare(y.name) : ax - ay;
    };
    let html = "";
    if (Array.isArray(this._config.groups) && this._config.groups.length) {
      const used = new Set();
      for (const g of this._config.groups) {
        const items = (g.scenarios || [])
          .map((n) => all.find((s) => s.name === n))
          .filter(Boolean);
        items.forEach((s) => used.add(s.name));
        if (!items.length) continue;
        html += `<div class="sec">${snEsc(g.name)}</div>` +
          items.map((s) => this._rowHtml(s, all.indexOf(s), active)).join("");
      }
      const rest = all.filter((s) => !used.has(s.name)).sort(sortFn);
      if (rest.length)
        html += `<div class="sec">${snT(this._config, this._hass).other}</div>` +
          rest.map((s) => this._rowHtml(s, all.indexOf(s), active)).join("");
    } else {
      html = all.slice().sort(sortFn).map((s) => this._rowHtml(s, all.indexOf(s), active)).join("");
    }
    rows.innerHTML = snIconify(html, this._config);
    rows.querySelectorAll(".row").forEach((node) => {
      node.onclick = (e) => {
        if (e.target.closest(".sw") || e.target.closest(".apb")) return;
        const sc = all[+node.dataset.i];
        // 0.66.0: a tap opens why it applies and what it changes; "All attributes" = HA's dialog
        if (e.target.closest(".dmore")) { this._moreInfo(sc.id); return; }
        const db = e.target.closest(".sdiff");
        if (db) { this._runDiff(sc.name, db.dataset.act === "1"); return; }
        if (e.target.closest(".det")) return;
        this._open = this._open || new Set();
        if (this._open.has(sc.name)) this._open.delete(sc.name); else { this._open.add(sc.name); this._loadTrace(); }
        this._update();
      };
    });
    // the manual scenario's binary_sensor: SuperNotify applies the scenario while it is on
    rows.querySelectorAll(".apb").forEach((b) => {
      b.onclick = (e) => { e.stopPropagation(); snToggle(this._hass, b.dataset.id, b.dataset.on !== "1"); };
    });
    // the scenario switches: one listener on #rows (switch.* -> switch service)
    snRowsDelegate(rows, null, (label, input) => snToggleSafe(this._hass, label.dataset.id, input));
  }
}

customElements.define("supernotify-scenarios-card", SupernotifyScenariosCard);

window.customCards.push({
  type: "supernotify-scenarios-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/scenarios.md",
  name: "SuperNotify Scenarios Card",
  description: "Scenarios dashboard: active-now badge, live on/off switch, per-delivery override tags, optional category groups.",
});

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-simulator-card — "who receives?" simulator
 * Pick scenarios (pre-selected with the ones active right now) and see
 * which deliveries would fire, using the REAL engine data:
 * enquire_implicit_deliveries (baseline) + enquire_deliveries_by_scenario
 * (per-scenario enabled/disabled). Disabled wins over enabled, matching
 * the engine merge semantics.
 * ════════════════════════════════════════════════════════════════════════ */

class SupernotifySimulatorCard extends SnCard {
  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("simulator");
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    this._config = { style: "supernotify", ...(config || {}) };
    this._rendered = false;
    this._sel = null;
  }

  static snTracked = false;

  _onHass(hass, fresh) {
    if (fresh) this._render();
    // connectedCallback may have run before hass: first data now, not at the first poll
    if (!this._booted) { this._booted = true; this._refresh(); }
  }

  // Sections dashboards (0.47.0): the size HA gives the card by default; a card's own
  // `grid_options:` in the dashboard still wins.
  getGridOptions() {
    return { columns: "full", min_columns: 6 };
  }

  getCardSize() {
    return 6;
  }

  connectedCallback() {
    this._refresh();
  }

  async _ws(service) {
    const r = await snEnquire(this._hass, service);
    return (r && r.response) || {};
  }

  async _refresh() {
    if (!this._hass) return;
    // 1.0.0 (perf): asked once at a time - _render and the first hass both asked at start
    if (this._refBusy) return;
    this._refBusy = true;
    try {
      // the dry run needs only the scenario names (by_scenario); the baseline (implicit) feeds the estimate alone
      const dry = snDryAvailable(this._hass, this._config);
      const [act, byScen, impl] = await Promise.all([
        this._sel === null ? this._ws("enquire_active_scenarios") : {},
        this._ws("enquire_deliveries_by_scenario"),
        dry ? {} : this._ws("enquire_implicit_deliveries"),
      ]);
      this._byScen = byScen || {};
      this._implicit = [];
      for (const names of Object.values(impl || {})) {
        if (Array.isArray(names)) this._implicit.push(...names);
      }
      if (this._sel === null) this._sel = new Set(act.scenarios || []);
      this._simulate();
    } catch (e) { /* supernotify may still be loading */ }
    finally { this._refBusy = false; }
  }

  // 1.0.0: a dry run scheduled while the card was on the page is not sent once it has left
  disconnectedCallback() {
    clearTimeout(this._dryT);
  }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; }
        ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
        .sec { font-size: 11px; letter-spacing: .06em; text-transform: uppercase;
               font-weight: 800; color: ${p.muted}; margin: 12px 0 7px; }
        .sec:first-child { margin-top: 0; }
        .chip { display: inline-flex; align-items: center; gap: 5px;
                border: 1.5px solid ${p.line}; background: ${p.panel};
                border-radius: 999px; padding: 6px 12px; font-size: 12px; font-weight: 650;
                cursor: pointer; margin: 0 5px 6px 0; user-select: none; }
        .chip.sel { background: ${p.brand}; border-color: ${p.brand}; color: ${p.onBrand}; }
        .out { display: inline-flex; align-items: center; gap: 6px;
               border: 1.5px solid ${p.line}; background: ${p.soft}; color: ${p.brandD};
               border-radius: 999px; padding: 6px 13px; font-size: 12.5px; font-weight: 700;
               margin: 0 6px 6px 0; }
        .out .tag { font-size: 10px; font-weight: 800; text-transform: uppercase;
                    color: ${p.ok}; }
        .out.sup { opacity: .55; text-decoration: line-through; color: ${p.crit}; }
        .out.sup .tag { color: ${p.crit}; text-decoration: none; }
        .hint { font-size: 11.5px; color: ${p.muted}; margin-top: 8px; }
        .sh { font-size: 12px; font-weight: 700; color: ${p.muted}; margin: 10px 0 4px; }
        .sh.go { color: ${p.ok}; }
        .sr { display: grid; grid-template-columns: 22px minmax(0, min(15em, 42%)) minmax(0, 1fr); gap: 8px 14px; align-items: baseline;
              padding: 7px 2px; border-bottom: 1px solid ${p.line}; font-size: 13.5px; }
        .sr:last-child { border-bottom: 0; }
        .sr .si { color: ${p.muted}; } .sr.go .si { color: ${p.ok}; }
        .sr .sn { font-weight: 600; } .sr.stop .sn { color: ${p.muted}; font-weight: 500; }
        .sr .sw { color: ${p.muted}; font-size: 12.5px; }
        ${snDryCss(p)}
        .dryBox { margin-top: 0; }
        .sprio { margin-left: 8px; font: inherit; font-size: 12px; border: 1.5px solid ${p.line}; border-radius: 8px;
                 background: ${p.panel}; color: ${p.ink}; padding: 3px 6px; }
      </style>
      <ha-card>
        ${snIntro(this._config, this._dark)}<div class="sec">${snT(this._config, this._hass).sim_pick}</div>
        <div id="chips"></div>
        <div class="sec">${snT(this._config, this._hass).sim_fire}</div>
        <div id="result">—</div>
        <div class="hint" id="simHint">${snT(this._config, this._hass)[snDryAvailable(this._hass, this._config) ? "sim_hint_dry" : "sim_hint"]}</div>
        ${snVer(this._config, "simulator", p)}
      </ha-card>`, this._config);
    this._refresh();
  }

  /**
   * 0.65.0: the simulator asks SuperNotify itself - supernotify.notify with dry_run: simulate, the
   * picked scenarios applied and nothing else considered - the same dry run as the composer's
   * "Try without sending". `dry_run: false` in the card config keeps the estimate below.
   */
  async _dry() {
    const res = this.shadowRoot.getElementById("result");
    const T = snT(this._config, this._hass);
    const sel = [...(this._sel || [])];
    const data = { message: T.sim_msg, priority: this._prio || "medium",
      apply_scenarios: sel, constrain_scenarios: sel.length ? sel : ["__simulator_none__"] };
    const ticket = (this._dryTicket = (this._dryTicket || 0) + 1);
    try {
      const doc = await snDryRun(this._hass, data);
      if (ticket !== this._dryTicket) return;
      res.innerHTML = snIconify(`<div class="dryBox">${snDryHtml(this._hass, T, doc, false)}</div>`, this._config);
    } catch (e) {
      if (ticket === this._dryTicket) res.textContent = `✖ ${T.dry_err}: ${(e && (e.message || e.code)) || e}`;
    }
  }

  _simulate() {
    if (!this.shadowRoot) return;
    const esc = snEsc;
    const chips = this.shadowRoot.getElementById("chips");
    const names = Object.keys(this._byScen || {}).sort();
    chips.innerHTML = snIconify(names.map((n) =>
      `<span class="chip ${this._sel.has(n) ? "sel" : ""}" data-n="${esc(n)}" title="${esc(n)}">${snScenarioIcon(this._config, n)} ${esc(snScenarioName(this._hass, n))}</span>`
    ).join("") || "—", this._config);
    chips.querySelectorAll(".chip").forEach((node) => {
      node.onclick = () => {
        const n = node.dataset.n;
        if (this._sel.has(n)) this._sel.delete(n); else this._sel.add(n);
        this._simulate();
      };
    });
    if (snDryAvailable(this._hass, this._config)) {
      const T0 = snT(this._config, this._hass);
      chips.insertAdjacentHTML("beforeend", `<select class="sprio" id="sprio" aria-label="${esc(T0.sim_prio)}">${["minimum", "low", "medium", "high", "critical"].map((pr) =>
        `<option value="${pr}"${(this._prio || "medium") === pr ? " selected" : ""}>${esc(T0["prio_" + pr] || pr)}</option>`).join("")}</select>`);
      chips.querySelector("#sprio").onchange = (e) => { this._prio = e.target.value; this._simulate(); };
      clearTimeout(this._dryT);
      this._dryT = setTimeout(() => this._dry(), 250);
      return;
    }

    const enabled = new Set(this._implicit || []);
    const byScenAdd = new Set();
    const disabled = new Set();
    for (const n of this._sel) {
      const s = this._byScen[n];
      if (!s) continue;
      (s.enabled || []).forEach((d) => { enabled.add(d); byScenAdd.add(d); });
      (s.disabled || []).forEach((d) => disabled.add(d));
    }
    const fired = [...enabled].filter((d) => !disabled.has(d)).sort();
    const suppressed = [...enabled].filter((d) => disabled.has(d)).sort();
    const res = this.shadowRoot.getElementById("result");
    const T = snT(this._config, this._hass);
    const name = (d) => snDeliveryAlias(this._hass, d) || d;
    const scenName = (n) => snScenarioName(this._hass, n);
    const onBy = (d) => [...this._sel].filter((n) => this._byScen[n] && (this._byScen[n].enabled || []).includes(d)).map(scenName);
    const offBy = (d) => [...this._sel].filter((n) => this._byScen[n] && (this._byScen[n].disabled || []).includes(d)).map(scenName);
    const row = (d, cls, icon, why) => `<div class="sr ${cls}"><span class="si">${icon}</span><span class="sn" title="${esc(d)}">${esc(name(d))}</span><span class="sw">${esc(why)}</span></div>`;
    const goRows = fired.map((d) => {
      const by = onBy(d);
      const why = [(this._implicit || []).includes(d) ? T.sim_r_default : "", by.length ? `${T.sim_r_on} ${by.join(", ")}` : ""].filter(Boolean).join(" · ");
      return row(d, "go", "✔", why);
    });
    // channels that would not go out: switched off by a selected scenario, or never selected
    const known = snEntityRows(this._hass, "delivery").filter((x) => !/^default_/i.test(x.name));
    const stopRows = suppressed.map((d) => row(d, "stop", "⊘", `${T.sim_r_off} ${offBy(d).join(", ")}`));
    for (const x of known.filter((k) => !enabled.has(k.name)).sort((p, q) => name(p.name).localeCompare(name(q.name)))) {
      const r = x.a.inclusion ?? x.a.selection;
      const inc = Array.isArray(r) ? r : r ? [r] : ["default"];
      const why = !x.on ? T.sim_r_switched
        : inc.includes("scenario") ? T.sim_r_scen
        : inc.some((i) => /^fallback/.test(i)) ? T.sim_r_fallback
        : inc.includes("default") ? T.sim_r_default
        : T.sim_r_named;
      stopRows.push(row(x.name, "stop", "⊘", why));
    }
    res.innerHTML = snIconify(
      (goRows.length ? `<div class="sh go">${esc(T.sim_go)} · ${goRows.length}</div>${goRows.join("")}` : `<span class='hint'>${T.sim_none}</span>`) +
      (stopRows.length ? `<div class="sh">${esc(T.sim_stop)} · ${stopRows.length}</div>${stopRows.join("")}` : ""), this._config);
  }
}

customElements.define("supernotify-simulator-card", SupernotifySimulatorCard);

window.customCards.push({
  type: "supernotify-simulator-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/simulator.md",
  name: "SuperNotify Simulator Card",
  description: "Who receives? Pick scenarios and see which deliveries would fire, from real engine data.",
});

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-composer-card — try & send
 * Free-form composer: title, message, priority, optional explicit delivery
 * chips, live phone preview, send via notify.supernotify.
 * ════════════════════════════════════════════════════════════════════════ */

class SupernotifyComposerCard extends SnCard {
  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("composer");
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    this._config = { style: "supernotify", ...(config || {}) };
    this._rendered = false;
    this._picked = new Set();
    this._targetValue = {};
  }

  static snTracked = false;

  _onHass(hass, fresh) {
    if (fresh) this._render();
    else {
      if (this._targetSelEl) this._targetSelEl.hass = hass;
      this._syncDry();
    }
  }

  // Sections dashboards (0.47.0): the size HA gives the card by default; a card's own
  // `grid_options:` in the dashboard still wins.
  getGridOptions() {
    return { columns: "full", min_columns: 6 };
  }

  getCardSize() {
    return 8;
  }

  // Dry run (issue #218): supernotify.notify with `dry_run: simulate` does everything a real
  // notification does except calling the integrations. `dry_run: false` hides the button.
  _syncDry() {
    const b = this.shadowRoot && this.shadowRoot.getElementById("dry");
    if (!b) return;
    const has = snDryAvailable(this._hass, this._config);
    b.style.display = has ? "" : "none";
    if (!has) this.shadowRoot.getElementById("dryBox").style.display = "none";
  }

  _deliveries() {
    // name + transport (the latter needed to tell whether an explicitly
    // picked channel actually resolves an area/floor/label target).
    if (!this._hass) return [];
    // 0.60.0: snEntityRows - switch over the deprecated binary_sensor, no double chips
    // 0.74.0: a channel switched off, or whose transport is off, can't go out - not offered
    // unless `show_off: true`
    const trOff = new Set(snEntityRows(this._hass, "transport").filter((t) => !t.on).map((t) => t.name));
    const can = (d) => this._config.show_off === true || (d.on && !trOff.has((d.a && d.a.transport) || ""));
    return snEntityRows(this._hass, "delivery").filter((d) => !/^default_/i.test(d.name) && can(d))
      .map((d) => ({ name: d.name, transport: (d.a && d.a.transport) || "" }))
      .sort((x, y) => x.name.localeCompare(y.name));
  }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    const T = snT(this._config, this._hass);
    const esc = snEsc;
    // 1.0.0 (perf): the channels and the scenarios listed once for the whole drawing
    const dlv = this._deliveries();
    const scenN = this._scenNames();
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; container-type: inline-size; }
        ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
        .grid2 { display: grid; grid-template-columns: 1fr 220px; gap: 16px; }
        @container (max-width: 560px) { .grid2 { grid-template-columns: 1fr; } }
        label { display: block; font-size: 11px; letter-spacing: .05em; text-transform: uppercase;
                font-weight: 800; color: ${p.muted}; margin: 10px 0 4px; }
        label:first-child { margin-top: 0; }
        input[type=text], textarea, select { width: 100%; box-sizing: border-box;
          border: 1.5px solid ${p.line}; border-radius: 10px; padding: 9px 11px;
          font-size: 13.5px; background: ${p.panel}; color: ${p.ink}; font-family: inherit; }
        input:focus, textarea:focus, select:focus { outline: none; border-color: ${p.brand}; }
        .chip { display: inline-flex; border: 1.5px solid ${p.line}; background: ${p.panel};
                border-radius: 999px; padding: 5px 11px; font-size: 11.5px; font-weight: 650;
                cursor: pointer; margin: 0 5px 5px 0; user-select: none; }
        .chip.sel { background: ${p.brand}; border-color: ${p.brand}; color: ${p.onBrand}; }
        details.adv { margin-top: 12px; border: 1.5px solid ${p.line}; border-radius: 10px; padding: 8px 12px; }
        details.adv summary { cursor: pointer; font-weight: 700; color: ${p.brandD}; }
        details.adv textarea { width: 100%; box-sizing: border-box; }
        .achips { display: flex; flex-wrap: wrap; gap: 6px; }
        .actr, .dcr { display: flex; gap: 6px; align-items: flex-start; margin-bottom: 6px; }
        .actr input, .dcr select, .dcr textarea { flex: 1; min-width: 0; }
        .rmx { flex: none; border: 1.5px solid ${p.line}; background: ${p.panel}; color: ${p.muted}; border-radius: 8px;
               padding: 7px 10px; cursor: pointer; font: inherit; }
        .addb { background: ${p.soft}; color: ${p.brandD}; }
        label.chk { display: flex; align-items: center; gap: 8px; text-transform: none; letter-spacing: 0; font-weight: 600; margin-top: 10px; }
        .send { border: 0; border-radius: 10px; background: ${p.brand}; color: ${p.onBrand};
                font-weight: 750; padding: 11px 20px; cursor: pointer; font-size: 13.5px;
                margin-top: 14px; }
        .send:active { transform: scale(.97); }
        .send.dry { background: ${p.panel}; color: ${p.brandD}; border: 1.5px solid ${p.brand};
                    margin-left: 8px; }
        ${snDryCss(p)}
        .phone { border: 1.5px solid ${p.line}; border-radius: 18px; padding: 12px;
                 background: ${this._dark ? "#10161e" : "#f4f7fa"}; }
        .notif { background: ${p.panel}; border-radius: 12px; padding: 10px 12px;
                 box-shadow: 0 1px 4px rgba(16,42,67,.12); }
        .pstrip { height: 3px; border-radius: 3px; margin-bottom: 7px; background: ${p.brand}; }
        .napp { font-size: 10.5px; color: ${p.muted}; font-weight: 700; }
        .ntit { font-size: 13px; font-weight: 750; margin-top: 3px; }
        .nmsg { font-size: 12.5px; margin-top: 2px; color: ${p.ink}; }
        .hint { font-size: 11px; color: ${p.muted}; margin-top: 6px; }
        .toast { position: absolute; left: 50%; bottom: 10px; transform: translateX(-50%);
                 background: ${p.ink}; color: ${p.panel}; border-radius: 10px;
                 padding: 8px 16px; font-size: 12.5px; font-weight: 650; opacity: 0;
                 pointer-events: none; transition: .25s; }
        .toast.show { opacity: .95; }
      </style>
      <ha-card style="position:relative">
        ${snIntro(this._config, this._dark)}<div class="grid2">
          <div>
            <label>${T.title}</label>
            <input type="text" id="t" placeholder="Test">
            <label>${T.message}</label>
            <textarea id="m" rows="3" placeholder="…"></textarea>
            <label>${T.priority}</label>
            <select id="p">
              <option value="">${T.default_prio}</option>
              <option value="minimum">${T.prio_minimum}</option>
              <option value="low">${T.prio_low}</option>
              <option value="medium">${T.prio_medium}</option>
              <option value="high">${T.prio_high}</option>
              <option value="critical">${T.prio_critical}</option>
            </select>
            <label>${T.channels_lbl}</label>
            <div id="chips">${dlv.map((d) => `<span class="chip" data-d="${esc(d.name)}" title="${esc(d.name)}">${esc(snDeliveryAlias(this._hass, d.name) || d.name)}</span>`).join("")}</div>
            <label>${T.target_lbl}</label>
            <div id="targetSel"></div>
            <input type="text" id="customTarget" placeholder="${T.custom_target_ph}" style="margin-top:6px">
            <div class="hint" style="margin-top:3px">${T.custom_target_lbl}</div>
            <div class="hint" id="targetWarn" style="display:none;margin-top:6px;color:${p.warn}"></div>
            <label>${T.camera_lbl}</label>
            <select id="cam"><option value="">${T.none}</option>${this._cameraNames().map((c) => `<option value="${esc(c)}">📷 ${esc(snCameraName(this._hass, c))}</option>`).join("")}</select>
            <details class="adv" id="adv"><summary>${T.adv_title}</summary>
              <label>${T.adv_spoken}</label>
              <textarea id="spk" rows="2" placeholder="${T.adv_spoken_ph}"></textarea>
              ${scenN.length ? [["apply_scenarios", T.adv_apply], ["require_scenarios", T.adv_require], ["constrain_scenarios", T.adv_constrain]].map(([k, l]) =>
                `<label>${l}</label><div class="chips achips" data-k="${k}">${scenN.map((n) =>
                  `<button class="chip" data-s="${esc(n)}">${esc(snScenarioName(this._hass, n))}</button>`).join("")}</div>`).join("") : ""}
              <label>${T.adv_html}</label>
              <textarea id="mhtml" rows="2" placeholder="&lt;b&gt;…&lt;/b&gt;"></textarea>
              <label>${T.adv_snapshot}</label>
              <input type="text" id="snapUrl" placeholder="https://…/snapshot.jpg">
              <label>${T.adv_clip}</label>
              <input type="text" id="clipUrl" placeholder="https://…/clip.mp4">
              <label>${T.adv_actions}</label>
              <div id="acts"></div>
              <button class="chip addb" id="actAdd" type="button">${T.adv_act_add}</button>
              <input type="text" id="actGroups" placeholder="${T.adv_groups}" style="margin-top:6px">
              <label>${T.adv_dc}</label>
              <div id="dcs"></div>
              <button class="chip addb" id="dcAdd" type="button">${T.adv_dc_add}</button>
              <label class="chk"><input type="checkbox" id="dbg"> ${T.adv_debug}</label>
            </details>
            <button class="send" id="send">🚀 ${T.send}</button><button class="send dry" id="dry" style="display:none">🔍 ${T.dry_btn}</button>
          </div>
          <div>
            <label>${T.preview}</label>
            <div class="phone"><div class="notif">
              <div class="pstrip" id="pvStrip"></div>
              <div class="napp">🔔 SuperNotify</div>
              <div class="ntit" id="pvT">${T.no_title}</div>
              <div class="nmsg" id="pvM">${T.no_message}</div>
              <div class="nmsg" id="pvC" style="display:none"></div>
            </div></div>
            <div class="hint">${T.comp_hint}</div>
          </div>
        </div>
        <div class="dryBox" id="dryBox" style="display:none"></div>
        <div class="toast" id="toast"></div>
        ${snVer(this._config, "composer", p)}
      </ha-card>`, this._config);
    const sr = this.shadowRoot;
    const upd = () => {
      sr.getElementById("pvT").textContent = sr.getElementById("t").value || T.no_title;
      const camSel = sr.getElementById("cam").value;
      // with a camera and no text, the card sends "📷 <camera>" as the text: show that
      sr.getElementById("pvM").textContent = sr.getElementById("m").value ||
        (camSel ? "📷 " + snCameraName(this._hass, camSel) : T.no_message);
      const pr = sr.getElementById("p").value;
      sr.getElementById("pvStrip").style.background =
        { critical: p.crit, high: p.warn, low: p.muted, minimum: p.muted }[pr] || p.brand;
      const cam = sr.getElementById("cam").value;
      const pvC = sr.getElementById("pvC");
      pvC.style.display = cam ? "" : "none";
      pvC.textContent = cam ? "🖼️ " + snCameraName(this._hass, cam) : "";
    };
    sr.getElementById("t").addEventListener("input", upd);
    sr.getElementById("m").addEventListener("input", upd);
    sr.getElementById("p").addEventListener("change", upd);
    sr.getElementById("cam").addEventListener("change", upd);
    this._adv = { apply_scenarios: new Set(), require_scenarios: new Set(), constrain_scenarios: new Set() };
    // 0.63.0: rows for the buttons and the per-channel settings
    const escA = snEsc;
    const addRow = (box, html) => {
      const div = document.createElement("div");
      div.innerHTML = html;
      const row = div.firstElementChild;
      row.querySelector(".rmx").onclick = () => row.remove();
      sr.getElementById(box).appendChild(row);
    };
    const actAdd = sr.getElementById("actAdd");
    if (actAdd) actAdd.onclick = () => addRow("acts", `<div class="actr"><input type="text" class="aid" placeholder="${escA(T.adv_act_id)}">`
      + `<input type="text" class="atl" placeholder="${escA(T.adv_act_title)}"><button type="button" class="rmx" aria-label="✕">✕</button></div>`);
    const dcAdd = sr.getElementById("dcAdd");
    if (dcAdd) dcAdd.onclick = () => addRow("dcs", `<div class="dcr"><select class="dcn">${this._deliveries().map((d) =>
      `<option value="${escA(d.name)}">${escA(snDeliveryAlias(this._hass, d.name) || d.name)}</option>`).join("")}</select>`
      + `<textarea class="dcv" rows="2" placeholder="${escA(T.adv_dc_ph)}"></textarea><button type="button" class="rmx" aria-label="✕">✕</button></div>`);
    sr.querySelectorAll(".achips .chip").forEach((b) => {
      b.onclick = () => {
        const set = this._adv[b.parentElement.dataset.k];
        const n = b.dataset.s;
        if (set.has(n)) set.delete(n); else set.add(n);
        b.classList.toggle("sel", set.has(n));
        b.setAttribute("aria-pressed", set.has(n));
      };
    });
    this._deliveryTransport = {};
    dlv.forEach((d) => { this._deliveryTransport[d.name] = d.transport; });
    sr.querySelectorAll("#chips .chip").forEach((node) => {
      node.onclick = () => {
        const d = node.dataset.d;
        if (this._picked.has(d)) this._picked.delete(d); else this._picked.add(d);
        node.classList.toggle("sel", this._picked.has(d));
        this._updateTargetWarn();
      };
    });
    sr.getElementById("send").onclick = () => this._send();
    sr.getElementById("dry").onclick = () => this._dryRun();
    this._mountTargetSelector();
    this._syncDry();
  }

  // Warn when the target selector holds only "indirect" categories
  // (area/floor/label) that most transports won't resolve — see
  // SN_NATIVE_TARGET_TRANSPORTS. Conservative on purpose: also warns when no
  // channel is explicitly picked, since the default/implicit routing could
  // include a non-native transport.
  _updateTargetWarn() {
    const el = this.shadowRoot && this.shadowRoot.getElementById("targetWarn");
    if (!el) return;
    const t = this._targetValue || {};
    const hasIndirect = ["area_id", "floor_id", "label_id"].some((k) => Array.isArray(t[k]) && t[k].length);
    const hasDirect = ["entity_id", "device_id"].some((k) => Array.isArray(t[k]) && t[k].length);
    const pickedAllNative = this._picked.size > 0 &&
      [...this._picked].every((d) => SN_NATIVE_TARGET_TRANSPORTS.includes(this._deliveryTransport[d]));
    const show = hasIndirect && !hasDirect && !pickedAllNative;
    el.style.display = show ? "" : "none";
    if (show) el.textContent = snT(this._config, this._hass).target_warn;
  }

  // Native HA target selector (people/devices/areas/floors/labels), same
  // widget HA itself uses in the supernotify.notify Developer Tools/
  // automation editor UI (services.yaml: target: {selector: {target: {}}}).
  // ha-selector is part of the core Lovelace frontend bundle, but the
  // specific target-picker sub-element can still be lazy-loaded, so we wait
  // for its definition rather than assuming it's ready synchronously.
  _mountTargetSelector() {
    const container = this.shadowRoot && this.shadowRoot.getElementById("targetSel");
    if (!container) return;
    const mount = () => {
      const sel = document.createElement("ha-selector");
      sel.hass = this._hass;
      sel.selector = { target: {} };
      sel.value = this._targetValue || {};
      sel.addEventListener("value-changed", (ev) => {
        this._targetValue = (ev.detail && ev.detail.value) || {};
        this._updateTargetWarn();
      });
      container.innerHTML = "";
      container.appendChild(sel);
      this._targetSelEl = sel;
      this._updateTargetWarn();
    };
    if (customElements.get("ha-selector")) {
      mount();
    } else {
      // 0.58.0: a short "loading" while HA defines the picker, nothing if it never comes
      // (the custom targets field below still works)
      container.innerHTML = `<span style="font-size:12px;opacity:.7">${snT(this._config, this._hass).tgt_loading || ""}</span>`;
      customElements.whenDefined("ha-selector").then(mount).catch(() => {
        container.textContent = "";
      });
      setTimeout(() => { if (!customElements.get("ha-selector")) container.textContent = ""; }, 4000);
    }
  }

  /** Scenario names (0.62.0), for the advanced options. */
  _scenNames() {
    if (!this._hass) return [];
    return snEntityRows(this._hass, "scenario").map((r) => r.name).sort();
  }

  _cameraNames() {
    if (!this._hass) return [];
    return Object.keys(this._hass.states).filter((e) => e.startsWith("camera.")).sort();
  }

  async _send() {
    const T = snT(this._config, this._hass);
    const payload = this._payload();
    if (!payload.message) {
      // supernotify.notify works without text, e.g. only a camera snapshot or a channel with a preset message
      const other = payload.camera_entity_id || (payload.delivery && Object.keys(payload.delivery).length);
      if (!other) { this._toast(T.write_or_pick); return; }
    }
    if (payload.priority === "critical" && !confirm(T.critical_confirm))
      return;
    try {
      await this._hass.callService("supernotify", "notify", payload);
      snEnquireBust(1500);
      this._toast(T.sent_toast);
    } catch (e) {
      this._toast(`✖ ${T.send_err}: ${(e && (e.message || e.code)) || e}`);
    }
  }

  // The form as a supernotify.notify payload - shared by Send and Try without sending.
  _payload() {
    const sr = this.shadowRoot;
    const message = (sr.getElementById("m").value || "").trim();
    const title = (sr.getElementById("t").value || "").trim();
    const priority = sr.getElementById("p").value;
    // Dedicated `supernotify.notify` action (SuperNotify >= 2.3.0): typed,
    // selector-driven fields instead of notify.supernotify's generic data:.
    // Context is preserved end-to-end and the target field accepts the
    // native HA target selector (people/devices/areas/floors/labels).
    const payload = {};
    if (message) payload.message = message;
    if (title) payload.title = title;
    if (priority) payload.priority = priority;
    if (this._picked.size) {
      payload.delivery_selection = "fixed";
      payload.delivery = {};
      for (const d of this._picked) payload.delivery[d] = {};
    }
    const target = this._targetValue;
    if (target && Object.keys(target).some((k) => target[k] && target[k].length))
      payload.target = target;
    const customRaw = (sr.getElementById("customTarget").value || "").trim();
    if (customRaw)
      payload.custom_target = customRaw.split(",").map((s) => s.trim()).filter(Boolean);
    // 0.62.0: advanced options
    const spk = ((sr.getElementById("spk") || {}).value || "").trim();
    if (spk) payload.spoken_message = spk;
    for (const k of ["apply_scenarios", "require_scenarios", "constrain_scenarios"]) {
      const set = this._adv && this._adv[k];
      if (set && set.size) payload[k] = [...set];
    }
    const snap = ((sr.getElementById("snapUrl") || {}).value || "").trim();
    if (snap) payload.snapshot_url = snap;
    // 0.63.0: the rest of supernotify.notify
    const mh = ((sr.getElementById("mhtml") || {}).value || "").trim();
    if (mh) payload.message_html = mh;
    const clip = ((sr.getElementById("clipUrl") || {}).value || "").trim();
    if (clip) payload.clip_url = clip;
    const acts = [...sr.querySelectorAll("#acts .actr")].map((r) => ({
      action: (r.querySelector(".aid").value || "").trim(), title: (r.querySelector(".atl").value || "").trim(),
    })).filter((a) => a.action).map((a) => (a.title ? a : { action: a.action }));
    if (acts.length) payload.actions = acts;
    const groups = ((sr.getElementById("actGroups") || {}).value || "").split(",").map((x) => x.trim()).filter(Boolean);
    if (groups.length) payload.action_groups = groups;
    const dc = {};
    for (const r of sr.querySelectorAll("#dcs .dcr")) {
      const name = r.querySelector(".dcn").value;
      const data = {};
      for (const line of String(r.querySelector(".dcv").value || "").split("\n")) {
        const m = line.match(/^\s*([^:]+?)\s*:\s*(.*?)\s*$/);
        if (!m) continue;
        const v = m[2];
        data[m[1]] = v === "true" ? true : v === "false" ? false : v !== "" && !isNaN(+v) ? +v : v;
      }
      if (name && Object.keys(data).length) dc[name] = { ...(dc[name] || {}), data: { ...((dc[name] || {}).data || {}), ...data } };
    }
    if (Object.keys(dc).length) payload.delivery_control = dc;
    if ((sr.getElementById("dbg") || {}).checked) payload.debug = true;
    const cam = sr.getElementById("cam").value;
    if (cam) {
      payload.camera_entity_id = cam;
      // Tested on SuperNotify 2.12 + the Android companion app: a photo-only push reaches the
      // phone with message "" and the app shows nothing. So a camera with no text gets the
      // camera's name as text; a channel picked without text still goes out without one.
      if (!payload.message) {
        payload.message = "📷 " + snCameraName(this._hass, cam);
      }
    }
    return payload;
  }

  // Dry run: the notification as SuperNotify would send it now, without sending it. SuperNotify
  // keeps simulations in their own duplicate cache, so the dry run checks duplicates like a real
  // send would and the real Send after it is not held back; `dry_run_dupe_check: false` skips the
  // check (force_resend).
  async _dryRun() {
    const T = snT(this._config, this._hass);
    const box = this.shadowRoot.getElementById("dryBox");
    if (!snDryAvailable(this._hass, this._config)) return;
    const dupeCheck = this._config.dry_run_dupe_check !== false;
    box.style.display = "";
    box.textContent = "…";
    try {
      this._renderDry(await snDryRun(this._hass, this._payload(), { dupeCheck, prio: null }), !dupeCheck);
    } catch (e) {
      box.textContent = `✖ ${T.dry_err}: ${(e && (e.message || e.code)) || e}`;
    }
  }

  // The response is the notification itself (Notification.contents(), the same JSON the
  // archive keeps), read through snArchiveDetail like the why-card does.
  _renderDry(doc, noDupeCheck) {
    const box = this.shadowRoot.getElementById("dryBox");
    box.innerHTML = snIconify(snDryHtml(this._hass, snT(this._config, this._hass), doc, noDupeCheck), this._config);
  }

  _toast(msg) {
    const t = this.shadowRoot.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(this._tt);
    this._tt = setTimeout(() => t.classList.remove("show"), 2400);
  }
}

customElements.define("supernotify-composer-card", SupernotifyComposerCard);

window.customCards.push({
  type: "supernotify-composer-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/composer.md",
  name: "SuperNotify Composer Card",
  description: "Try & send: title, message, priority, optional explicit channels, live phone preview.",
});

/* ======================================================================
 * SupernotifyAutomationsCard — dynamic list of the automations that send
 * notifications via notify.supernotify.
 *
 * HA cannot expose the config of YAML/package automations (no `id`), so
 * discovery is hybrid: a scanner script writes a JSON manifest under
 * /config/www/ and this card layers everything live on top of it —
 * state, last_triggered, enable/disable toggle, search and category
 * filters. Regenerate the manifest with tools/genera_vista_automazioni.py.
 *
 * Options:
 *   manifest_url  (default /local/supernotify/automations.json)
 *   intro         optional intro text (HTML)
 *   style         "supernotify" (default) | "theme" | "auto"
 *   language      override, else follows hass.language
 * ==================================================================== */
class SupernotifyAutomationsCard extends SnCard {
  // 1.2.0 (hacs/default#11548): the manifest is no longer under /config/www (it was readable at /local/
  // without login). The script writes config/supernotify/automations.json, a command_line sensor exposes it
  // in its attributes and the card reads it from `manifest_entity` (default sensor.supernotify_automations);
  // `manifest_url` in the header above is ignored. The header stays as is: it sits in the composer's region
  // for tools/check_card_versions.py.
  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("automations");
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    // 1.2.0: `manifest_url` (a file under /config/www, readable without login) is ignored
    const { manifest_url, ...rest } = config || {};
    this._config = {
      manifest_entity: SN_AUT_ENTITY,
      style: "supernotify",
      ...rest,
    };
    this._rendered = false;
    this._manRead = false;
    this._q = "";
    this._cat = null;
    this._onlyDisabled = false;
  }

  _onHass(hass, fresh, changed) {
    // 1.2.0: the list is in the attributes of the sensor; redraw everything only when that sensor changes
    const ms = hass.states[this._config.manifest_entity];
    const manChanged = !this._manRead || ms !== this._manSt;
    if (manChanged) this._readManifest(ms);
    if (fresh || manChanged) this._render();
    else if (changed) this._updateRows();
  }

  _readManifest(ms) {
    this._manRead = true;
    this._manSt = ms;
    this._manifest = snAutManifest(ms);
    this._err = this._manifest ? null : (ms ? `state: ${ms.state}` : "entity not found");
  }

  getCardSize() {
    return 8;
  }

  _rel(iso) {
    const T = snT(this._config, this._hass);
    if (!iso) return T.never;
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 90) return T.ago_now;
    if (s < 5400) return Math.round(s / 60) + " " + T.ago_min;
    if (s < 129600) return Math.round(s / 3600) + " " + T.ago_h;
    return Math.round(s / 86400) + " " + T.ago_d;
  }

  _items() {
    const list = (this._manifest && this._manifest.automations) || [];
    return list.map((a) => ({
      e: a.e, n: a.n || a.e, c: a.c || "—", s: a.s || "",
      st: this._hass.states[a.e],
    }));
  }

  _cats(items) {
    const seen = [];
    for (const a of items) if (!seen.includes(a.c)) seen.push(a.c);
    return seen;
  }

  _filtered(items) {
    const q = this._q.trim().toLowerCase();
    return items.filter((a) =>
      (!this._cat || a.c === this._cat) &&
      (!this._onlyDisabled || !(a.st && a.st.state === "on")) &&
      (!q || a.n.toLowerCase().includes(q) || a.e.includes(q) ||
        a.s.toLowerCase().includes(q)));
  }

  _toggle(ent, on) {
    this._hass.callService("automation", on ? "turn_on" : "turn_off",
      { entity_id: ent });
  }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; }
        ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
        .top { display: flex; gap: 10px; align-items: center; margin-bottom: 10px; }
        input[type=search] { flex: 1; border: 1.5px solid ${p.line}; border-radius: 10px;
          padding: 8px 12px; font-size: 13.5px; background: ${p.panel}; color: ${p.ink}; }
        input[type=search]:focus { outline: none; border-color: ${p.brand}; }
        .tot { font-size: 12px; font-weight: 750; color: ${p.muted}; white-space: nowrap; }
        .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
        .chip { border: 1.5px solid ${p.line}; border-radius: 999px; padding: 4px 11px;
          font-size: 12px; font-weight: 650; cursor: pointer; user-select: none; }
        .chip.sel { border-color: ${p.brand}; background: ${p.soft}; color: ${p.brandD}; }
        .chip.warn.sel { border-color: #e0733a; background: rgba(224,115,58,.12); color: #e0733a; }
        .grp { font-size: 11px; letter-spacing: .05em; text-transform: uppercase;
          font-weight: 800; color: ${p.muted}; margin: 12px 4px 4px; }
        .row { display: flex; align-items: center; gap: 10px; padding: 7px 8px;
          border-radius: 10px; }
        .row:hover { background: ${p.soft}; }
        .row.off .nm { opacity: .55; }
        .who { flex: 1; min-width: 0; cursor: pointer; }
        .nm { font-size: 13.5px; font-weight: 650; overflow: hidden;
          text-overflow: ellipsis; white-space: nowrap; }
        .sub { font-size: 11px; color: ${p.muted}; }
        :host { --sn-sw-line: ${p.line}; --sn-sw-on: ${p.brand}; }
        ${SN_SWITCH_CSS}
        .empty { padding: 18px 8px; color: ${p.muted}; font-size: 13px; }
        .err { padding: 14px; border: 1.5px dashed ${p.line}; border-radius: 12px;
          color: ${p.muted}; font-size: 13px; }
        .ver { text-align: right; font-size: 10px; color: ${p.muted}; margin-top: 8px; }
        ${SN_FLOW_CSS}
      </style>
      <ha-card>
        ${snIntro(this._config, this._dark)}
        <div id="body"></div>
        <div class="ver" id="foot">${this._config && this._config.show_version ? `supernotify-automations-card v${SN_CARD_VERSIONS.automations}` : ""}</div>
      </ha-card>`, this._config);
    this._renderBody();
  }

  _renderBody() {
    const el = this.shadowRoot.getElementById("body");
    const T = snT(this._config, this._hass);
    if (this._err) {
      el.innerHTML = snIconify(`<div class="err">⚠️ ${snEsc(T.aut_err)}<br>
        <span style="opacity:.7">${snEsc(this._config.manifest_entity)} — ${snEsc(this._err)}</span></div>`, this._config);
      return;
    }
    if (!this._manifest) {
      el.innerHTML = snIconify(`<div class="empty">…</div>`, this._config);
      return;
    }
    const items = this._items();
    el.innerHTML = snIconify(`
      <div class="top">
        <input type="search" id="q" placeholder="${snEsc(T.aut_search)}"
          value="${snEsc(this._q)}" aria-label="${snEsc(T.aut_search)}">
        <span class="tot">${snPl(T, "aut_count", items.length)}${this._config.show_version ? ` · v${SN_CARD_VERSIONS.automations}` : ""}</span>
      </div>
      <div class="chips" id="chips"></div>
      <div id="list" class="flow"></div>`, this._config);
    const q = el.querySelector("#q");
    q.addEventListener("input", () => { this._q = q.value; this._renderList(); });
    this._renderChips();
    this._renderList();
    const gen = this._manifest.generated;
    if (gen) {
      const f = this.shadowRoot.getElementById("foot");
      f.innerText = `${T.aut_updated} ${this._rel(gen)}` + (this._config.show_version ? ` · supernotify-automations-card v${SN_CARD_VERSIONS.automations}` : "");
    }
  }

  _renderChips() {
    const el = this.shadowRoot.getElementById("chips");
    if (!el) return;
    const T = snT(this._config, this._hass);
    const items = this._items();
    const cats = this._cats(items);
    const offCount = items.filter((a) => !(a.st && a.st.state === "on")).length;
    const chip = (label, val, n) =>
      `<span class="chip ${this._cat === val ? "sel" : ""}" data-c="${snEsc(val || "")}">${snEsc(label)} · ${n}</span>`;
    el.innerHTML = snIconify(chip(T.aut_all, null, items.length) +
      cats.map((c) => chip(c, c, items.filter((a) => a.c === c).length)).join("") +
      `<span class="chip warn ${this._onlyDisabled ? "sel" : ""}" id="offOnly">🔕 ${snEsc(T.aut_disabled_only)} · ${offCount}</span>`, this._config);
    el.querySelectorAll(".chip[data-c]").forEach((ch) => {
      ch.addEventListener("click", () => {
        const v = ch.dataset.c || null;
        this._cat = this._cat === v ? null : v;
        this._renderChips();
        this._renderList();
      });
    });
    const offCh = el.querySelector("#offOnly");
    if (offCh) offCh.addEventListener("click", () => {
      this._onlyDisabled = !this._onlyDisabled;
      this._renderChips();
      this._renderList();
    });
  }

  _renderList() {
    const el = this.shadowRoot.getElementById("list");
    if (!el) return;
    const T = snT(this._config, this._hass);
    const all = this._items();
    // 0.74.0: grouped by category (first appearance order), so a manifest that mixes them
    // does not repeat a heading; inside a category the manifest order stays (stable sort)
    const order = this._cats(all);
    const rows = this._filtered(all).sort((x, y) => order.indexOf(x.c) - order.indexOf(y.c));
    if (!rows.length) {
      el.innerHTML = snIconify(`<div class="empty">${snEsc(T.aut_none)}</div>`, this._config);
      return;
    }
    let html = "", lastCat = null;
    for (const a of rows) {
      if (a.c !== lastCat && !this._cat) {
        html += `<div class="grp">${snEsc(a.c)}</div>`;
        lastCat = a.c;
      }
      const on = a.st && a.st.state === "on";
      const lt = a.st && a.st.attributes.last_triggered;
      html += `
        <div class="row ${on ? "" : "off"}" data-e="${snEsc(a.e)}">
          <div class="who"><div class="nm">${snEsc(a.n)}</div>
            <div class="sub"><span class="lt">${snEsc(this._rel(lt))}</span> · ${snEsc(a.s)}</div></div>
          <label class="sw"><input type="checkbox" ${on ? "checked" : ""}
            aria-label="${snEsc(a.n)}"><span class="sl"></span></label>
        </div>`;
    }
    el.innerHTML = snIconify(html, this._config);
    el.querySelectorAll(".row").forEach((row) => {
      const inp = row.querySelector("input");
      inp.addEventListener("change", () => this._toggle(row.dataset.e, inp.checked));
      const who = row.querySelector(".who");
      if (who) who.addEventListener("click", () => this._moreInfo(row.dataset.e));
    });
  }

  _updateRows() {
    if (!this.shadowRoot || !this._manifest) return;
    this.shadowRoot.querySelectorAll(".row[data-e]").forEach((row) => {
      const st = this._hass.states[row.dataset.e];
      if (!st) return;
      const on = st.state === "on";
      row.classList.toggle("off", !on);
      const inp = row.querySelector("input");
      if (inp && inp.checked !== on) inp.checked = on;
      const lt = row.querySelector(".lt");
      if (lt) lt.innerText = this._rel(st.attributes.last_triggered);
    });
  }
}
customElements.define("supernotify-automations-card", SupernotifyAutomationsCard);

window.customCards.push({
  type: "supernotify-automations-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/automations.md",
  name: "SuperNotify Automations Card",
  description: "Live list of the automations that notify via SuperNotify: search, category filters, enable/disable.",
});


const SN_STATS_KEEP = 92;  // days kept in the browser
const SN_BAND_KEYS = ["early_morning", "morning", "afternoon", "evening", "night", "late_night"];
// 1.0.0: the notification-by-notification rows of before `verbosity: daily` are no longer read: free their space
try { window.localStorage.removeItem("supernotify-stats-archive"); } catch (e) { /* private mode */ }

/**
 * 0.74.0: enquire_archive `verbosity: daily`: totals per local day, so the whole window is one
 * call of a few KB.
 */
const SN_DAILY_KEY = "supernotify-stats-daily";
const SN_COUNTER_ENTITY = "sensor.supernotify_notifications";
/** 1.4.0: a statistics row's start / end - epoch ms (HA 2023.3+) or an ISO string. */
function snStatT(v) {
  if (typeof v === "number") return v;
  const t = Date.parse(v || "");
  return isNaN(t) ? 0 : t;
}
const snStatsDaily = {
  busy: null,

  // 0.75.2: kept in this browser - {v, from: first day covered (ms), at: last reading (ms), days: {date: totals}}
  _store: snStore(SN_DAILY_KEY, () => ({ v: 1, from: 0, at: 0, days: {} }), snDaysOk),
  _load() { return this._store.load(); },
  _save(c) { this._store.save(c); },

  async _ask(hass, afterMs) {
    const r = await snWS(hass, { type: "call_service", domain: "supernotify", service: "enquire_archive",
      service_data: { verbosity: "daily", after: new Date(afterMs).toISOString() }, return_response: true }, 90000);
    const days = r && r.response && r.response.days;
    if (!Array.isArray(days)) throw new Error("no days");
    return days.filter(snIsObj);
  },

  // 1.0.0 (perf): the last answer, used again for 60 s while sensor.supernotify_notifications does not
  // change - the overview, the archive's priority counts and the stats card each asked on their own
  memo: null,

  _days(c, startMs) {
    const s0 = new Date(startMs);
    const startKey = snDayKey(s0);
    return Object.keys(c.days).filter((k) => k >= startKey).sort().map((k) => c.days[k]);
  },

  /**
   * 1.4.0: for a user who is not an administrator (no archive): the days from the statistics of
   * sensor.supernotify_notifications (recorder, open to any user) - per hour, then the current hour in
   * 5-minute steps. Only what was delivered, per day and hour (`src: "counters"`): no channels, priority,
   * duplicates or day periods. Not kept in this browser, which an administrator may share.
   */
  cmemo: null,
  async _counters(hass, startMs) {
    const trig = hass && hass.states && hass.states[SN_COUNTER_ENTITY];
    const stamp = trig ? trig.last_updated : "";
    const m = this.cmemo;
    if (m && m.stamp === stamp && Date.now() - m.at < 60000 && m.start <= startMs) return this._cdays(m.days, startMs);
    const ask = async (period, from) => {
      const r = await snWS(hass, { type: "recorder/statistics_during_period", start_time: new Date(from).toISOString(),
        statistic_ids: [SN_COUNTER_ENTITY], period, types: ["change"] }, 30000);
      return ((r && r[SN_COUNTER_ENTITY]) || []).filter(snIsObj);
    };
    const hours = await ask("hour", startMs);
    const end = hours.reduce((a, x) => Math.max(a, snStatT(x.end) || 0), startMs);
    const recent = Date.now() - end < 7200000 ? await ask("5minute", end).catch(() => []) : [];
    const by = {};
    for (const x of [...hours, ...recent]) {
      const n = +x.change || 0;
      const t = snStatT(x.start);
      if (!(n > 0) || !t || t < startMs) continue;
      const at = new Date(t);
      const k = snDayKey(at);
      const d = by[k] || (by[k] = { date: k, count: 0, hour: new Array(24).fill(0), outcome: { success: 0 }, src: "counters" });
      d.count += n;
      d.outcome.success += n;
      d.hour[at.getHours()] += n;
    }
    const days = Object.values(by);
    this.cmemo = { at: Date.now(), stamp, start: startMs, days };
    return this._cdays(days, startMs);
  },
  _cdays(days, startMs) {
    const startKey = snDayKey(new Date(startMs));
    return days.filter((d) => d.date >= startKey).sort((a, b) => (a.date < b.date ? -1 : 1));
  },

  get(hass, startMs) {
    // a reading under way may be for another window (overview 30 days, stats 7-90): wait for it, then
    // answer for this one - from the memo when it covers it, else with a reading of its own
    if (this.busy) return this.busy.catch(() => {}).then(() => this.get(hass, startMs));
    if (!snAccess(hass).archive) {
      this.busy = this._counters(hass, startMs).finally(() => { this.busy = null; });
      return this.busy;
    }
    const trig = hass && hass.states && hass.states["sensor.supernotify_notifications"];
    const stamp = trig ? trig.last_updated : "";
    const m = this.memo;
    if (m && m.stamp === stamp && Date.now() - m.at < 60000 && m.c.from && m.c.from <= startMs) return Promise.resolve(this._days(m.c, startMs));
    this.busy = (async () => {
      const c = this._load();
      // a finished day does not change: once the window is covered, read again only from the
      // start of the day of the last reading
      let after = startMs;
      if (c.from && c.from <= startMs && c.at) {
        const d = new Date(c.at); d.setHours(0, 0, 0, 0);
        after = Math.max(startMs, d.getTime());
      }
      const got = await this._ask(hass, after);
      for (const d of got) if (d.date) c.days[d.date] = d;
      if (after === startMs && (!c.from || startMs < c.from)) c.from = startMs;
      c.at = Date.now();
      const keep = new Date(Date.now() - SN_STATS_KEEP * 86400000);
      const keepKey = snDayKey(keep);
      for (const k of Object.keys(c.days)) if (k < keepKey) delete c.days[k];
      if (c.from < keep.getTime()) c.from = keep.getTime();
      this._save(c);
      this.memo = { at: Date.now(), stamp, c };
      return this._days(c, startMs);
    })().finally(() => { this.busy = null; });
    return this.busy;
  },
};

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-stats-card — usage analytics
 * Per day, hour, weekday, channel (with errors), priority and day period, plus
 * insights and the installed vs latest versions (HACS update entities).
 * The numbers come from SuperNotify's archive: enquire_archive `verbosity: daily`,
 * the totals of the whole window in one call (snStatsDaily).
 * Charts are inline SVG, no libraries.
 * ════════════════════════════════════════════════════════════════════════ */

const SN_STATS_STRINGS = {
  en: {
    st_title: "Usage", st_days_short: "d",
    st_total: "Notifications", st_avg: "per day",
    st_today: "Today", st_vs_avg: "vs. average", st_peak_hour: "Peak hour", st_top_channel: "Top channel",
    st_errors: "Channel errors", st_of_sends: "of channel sends", st_daily: "Per day", st_hourly: "By hour of day",
    st_weekday: "By weekday", st_channels: "Channels — most used", st_priority: "Priority", st_period: "Day period",
    st_insights: "Insights", st_no_data: "No history yet — data appears after the first notifications.",
    st_loading: "loading…",
    st_installed: "installed", st_latest: "latest", st_uptodate: "up to date", st_update: "update available",
    st_restart: "restart required", st_logged: "logged",
    st_from_archive: "from SuperNotify's archive",
    st_archive_err: "archive partly read",
    st_wd: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    st_i_share: "{p}% of all channel sends go through {c}.",
    st_i_peak: "Busiest hour is {h}:00 ({n} notifications in {d} days).",
    st_i_night: "{p}% of notifications arrive between 23:00 and 07:00 — consider a DND scenario if that's unwanted.",
    st_i_night_ok: "Only {p}% of notifications arrive at night (23–07): quiet hours are working.",
    st_i_weekend: "Weekend days carry {p}% {dir} notifications than weekdays.",
    st_i_errors: "{n} channel errors in {d} days, mostly on {c}.",
    st_i_noerr: "No channel errors in the last {d} days.",
    st_i_prio: "{p}% of notifications are {prio} priority.",
    st_i_trend: "Last 7 days: {n}/day, {dir} {p}% vs. the 7 before.",
    st_more: "more", st_less: "fewer", st_up: "up", st_down: "down",
  },
  it: {
    st_title: "Utilizzo", st_days_short: "gg",
    st_total: "Notifiche", st_avg: "al giorno",
    st_today: "Oggi", st_vs_avg: "vs. media", st_peak_hour: "Ora di punta", st_top_channel: "Canale principale",
    st_errors: "Errori canale", st_of_sends: "degli invii per canale", st_daily: "Per giorno", st_hourly: "Per ora del giorno",
    st_weekday: "Per giorno della settimana", st_channels: "Canali — più usati", st_priority: "Priorità", st_period: "Periodo del giorno",
    st_insights: "Osservazioni", st_no_data: "Ancora nessuna cronologia — i dati compaiono dopo le prime notifiche.",
    st_loading: "caricamento…",
    st_installed: "installata", st_latest: "ultima", st_uptodate: "aggiornato", st_update: "aggiornamento disponibile",
    st_restart: "riavvio richiesto", st_logged: "registrate",
    st_from_archive: "dall'archivio di SuperNotify",
    st_archive_err: "archivio letto in parte",
    st_wd: ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
    st_i_share: "{c} assorbe il {p}% degli invii per canale.",
    st_i_peak: "Ora più carica: le {h}:00 ({n} notifiche in {d} giorni).",
    st_i_night: "Notifiche notturne (23–07): {p}% — se non le vuoi, valuta uno scenario DND.",
    st_i_night_ok: "Notifiche notturne (23–07): solo {p}% — le fasce di silenzio funzionano.",
    st_i_weekend: "Nel weekend arrivano {p}% notifiche {dir} rispetto ai giorni feriali.",
    st_i_errors: "{n} errori di canale in {d} giorni, soprattutto su {c}.",
    st_i_noerr: "Nessun errore di canale negli ultimi {d} giorni.",
    st_i_prio: "Priorità {prio}: {p}% delle notifiche.",
    st_i_trend: "Ultimi 7 giorni: {n}/giorno, {dir} del {p}% rispetto ai 7 precedenti.",
    st_more: "in più", st_less: "in meno", st_up: "in aumento", st_down: "in calo",
  },
};
Object.assign(SN_STRINGS.en, SN_STATS_STRINGS.en);
Object.assign(SN_STRINGS.it, SN_STATS_STRINGS.it);

const SN_PRIO_COLORS = { critical: "#e23c3c", high: "#f0a020", medium: "#03a9f4", low: "#8fa1b4", minimum: "#c3ccd6" };

class SupernotifyStatsCard extends SnCard {
  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("stats");
  }

  static getStubConfig() {
    return { days: 14 };
  }

  setConfig(config) {
    this._config = {
      style: "supernotify",
      days: 14,
      update_entity: "update.supernotify_update",
      cards_update_entity: "update.supernotify_cards_update",
      refresh_minutes: 10,
      top_channels: 8,
      periods: [7, 14, 30],
      period_scenarios: SN_BAND_KEYS,
      kpis: true,                 // 0.33.0: false = no number boxes (the overview shows them)
      versions: true,             // 0.33.0: false = no version boxes (the overview's status band has them)
      ...(config || {}),
    };
    // the window picked in the header wins over `days`, and is remembered per browser
    let saved = null;
    try { saved = +window.localStorage.getItem("supernotify-stats-days"); } catch (e) { /* private mode */ }
    const periods = (this._config.periods || []).map(Number).filter((n) => n >= 2);
    this._days = saved && periods.includes(saved) ? saved : Math.max(2, +this._config.days || 14);
    this._rendered = false;
    this._data = null;
  }

  _setDays(n) {
    if (n === this._days) return;
    this._days = n;
    try { window.localStorage.setItem("supernotify-stats-days", String(n)); } catch (e) { /* ignore */ }
    this._data = null;
    if (this._rendered) this._render();
    this._load(true);
  }

  static snTracked = false;

  _onHass(hass, fresh, changed, first) {
    if (fresh) this._render();
    else {
      // 0.92.0 (perf): only when one of the two update entities (or the language) changed - this
      // card is not tracked, and redrew its version boxes on every state change in the house
      const c = this._config || {};
      const k = [hass.states[c.update_entity], hass.states[c.cards_update_entity], hass.language];
      const p = this._verKey;
      if (!p || k.some((x, i) => x !== p[i])) this._updateVersions();
    }
    if (first) this._load();
  }

  connectedCallback() {
    const m = (this._config && this._config.refresh_minutes) || 10;
    this._timer = setInterval(() => this._load(), m * 60000);
    // redraw the bars when the card changes width (phone rotation, sidebar, column span)
    if (window.ResizeObserver && !this._ro) {
      this._ro = new ResizeObserver(() => {
        if (this._data && this._svgW && Math.abs(this._chartWidth() - this._svgW) > 40) this._draw();
      });
    }
    if (this._ro) this._ro.observe(this);
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    if (this._ro) this._ro.disconnect();
  }

  _chartWidth() {
    const w = this.getBoundingClientRect ? this.getBoundingClientRect().width : 0;
    this._cardW = w; // 0.59.0: the side-by-side charts are drawn at half of this
    return Math.max(300, Math.min(600, Math.round((w || 600) - 28)));
  }

  // Sections dashboards (0.47.0): the size HA gives the card by default; a card's own
  // `grid_options:` in the dashboard still wins.
  getGridOptions() {
    return { columns: "full", min_columns: 6 };
  }

  getCardSize() {
    return 12;
  }

  // ── data ──────────────────────────────────────────────────────────────

  async _load(force) {
    if (!this._hass) return;
    if (this._loading && !force) return;
    const seq = (this._seq = (this._seq || 0) + 1);
    this._loading = true;
    const c = this._config;
    const days = Math.max(2, +this._days || +c.days || 14);
    const now = new Date();
    // calendar days, not days x 24 h: across a change of clock that lands on the wrong day near midnight
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - days);
    const bands = (Array.isArray(c.period_scenarios) ? c.period_scenarios : SN_BAND_KEYS).map(String);
    let dd = null;
    this._error = null;
    try { dd = await snStatsDaily.get(this._hass, start.getTime()); } catch (e) { this._error = (e && e.message) || String(e); }
    if (seq !== this._seq) return;          // a newer window was picked meanwhile
    this._data = this._compute(start, now, days, this._dailyEvents(dd || [], bands, start.getTime()));
    this._loading = false;
    if (this._rendered) this._draw();
  }

  /**
   * 0.74.0: daily totals as weighted events for _compute: per hour (time of day and weekday),
   * per day (duplicates left out, nothing was sent), priority, band of the day and channels.
   * The hour and priority counts include the few duplicates: the archive does not split them.
   */
  _dailyEvents(list, bands, startMs) {
    const out = [];
    for (const d of list) {
      const [y, m, dd] = String(d.date || "").split("-").map(Number);
      if (!y || !m || !dd) continue;
      const day = new Date(y, m - 1, dd);
      if (day.getTime() + 86400000 <= startMs) continue;
      const count = +d.count || 0;
      const sent = Math.max(0, count - (+((d.outcome || {}).dupe) || 0));
      out.push({ dk: snDayKey(day), dn: sent, dd: +((d.outcome || {}).dupe) || 0 });
      (Array.isArray(d.hour) ? d.hour : []).forEach((n, h) => {
        if (+n > 0) out.push({ t: new Date(y, m - 1, dd, h, 30).getTime(), w: +n, nd: true });
      });
      for (const [p, n] of Object.entries(d.priority || {})) if (+n > 0 && p !== "unknown") out.push({ p, w: +n });
      for (const [sc, n] of Object.entries(d.scenarios || {})) if (+n > 0 && bands.includes(sc)) out.push({ dp: sc, w: +n });
      const ok = {}, ko = {};
      for (const [name, r] of Object.entries(d.deliveries || {})) {
        if (!snIsObj(r)) continue;
        if (+r.success > 0) ok[name] = +r.success;
        if (+r.failed > 0) ko[name] = +r.failed;
      }
      out.push({ cw: { ok, ko } });
    }
    return out;
  }

  _compute(start, now, days, spine) {
    const perHour = new Array(24).fill(0);
    const perWd = new Array(7).fill(0);
    const perDayHist = {};
    const perDayDupe = {}; // 0.33.0: duplicates dropped per day (daily totals only)
    const prioCount = {};
    const periodCount = {};
    const chanOk = {};
    const chanKo = {};
    let night = 0;

    let spineCount = 0;
    // 0.74.0: an event carries a weight `w` (daily totals); `nd` = not a day count of its own,
    // `dk`/`dn` = a day's count, `cw` = channel totals
    spine.forEach((ev) => {
      const w = ev.w == null ? 1 : +ev.w;
      if (ev.t != null) {
        const d = new Date(ev.t);
        perHour[d.getHours()] += w;
        perWd[(d.getDay() + 6) % 7] += w;
        if (!ev.nd) {
          const key = snDayKey(d);
          perDayHist[key] = (perDayHist[key] || 0) + w;
        }
        if (d.getHours() >= 23 || d.getHours() < 7) night += w;
        spineCount += w;
      }
      if (ev.dk) perDayHist[ev.dk] = (perDayHist[ev.dk] || 0) + (+ev.dn || 0);
      if (ev.dk && ev.dd) perDayDupe[ev.dk] = (perDayDupe[ev.dk] || 0) + ev.dd;
      const p = ev.p;
      if (p) prioCount[p] = (prioCount[p] || 0) + w;
      const dp = ev.dp;
      if (dp) periodCount[dp] = (periodCount[dp] || 0) + w;
      if (ev.cw) {
        for (const [n, k] of Object.entries(ev.cw.ok)) chanOk[n] = (chanOk[n] || 0) + k;
        for (const [n, k] of Object.entries(ev.cw.ko)) chanKo[n] = (chanKo[n] || 0) + k;
      }
    });

    const perDay = [];
    const dayCursor = new Date(start);
    const todayKey = snDayKey(now);
    while (dayCursor <= now) {
      const k = snDayKey(dayCursor);
      const v = perDayHist[k] || 0;
      perDay.push({ key: k, d: new Date(dayCursor), n: v, today: k === todayKey, dupes: perDayDupe[k] || 0 });
      dayCursor.setDate(dayCursor.getDate() + 1);
    }
    const completeDays = perDay.filter((x) => !x.today);
    const total = perDay.reduce((a, x) => a + x.n, 0);
    const avg = completeDays.length ? completeDays.reduce((a, x) => a + x.n, 0) / completeDays.length : 0;
    const today = perDay.length ? perDay[perDay.length - 1].n : 0;
    const last7 = completeDays.slice(-7);
    const prev7 = completeDays.slice(-14, -7);
    const m7 = last7.length ? last7.reduce((a, x) => a + x.n, 0) / last7.length : 0;
    const mp7 = prev7.length ? prev7.reduce((a, x) => a + x.n, 0) / prev7.length : 0;

    const peakHour = perHour.indexOf(Math.max(...perHour));
    const channels = Object.keys(chanOk).map((n) => ({ name: n, ok: chanOk[n], ko: chanKo[n] || 0 }));
    Object.keys(chanKo).forEach((n) => { if (!chanOk[n]) channels.push({ name: n, ok: 0, ko: chanKo[n] }); });
    channels.sort((a, b) => (b.ok + b.ko) - (a.ok + a.ko));
    const sends = channels.reduce((a, x) => a + x.ok + x.ko, 0);
    const errors = channels.reduce((a, x) => a + x.ko, 0);
    const wdCount = perWd.slice(0, 5).reduce((a, b) => a + b, 0);
    const weCount = perWd[5] + perWd[6];
    // normalise on the days that have notifications (the archive can start later than the window)
    const daysWithData = perDay.filter((x) => perDayHist[x.key]);
    const wdDays = daysWithData.filter((x) => (x.d.getDay() + 6) % 7 < 5).length;
    const weDays = daysWithData.filter((x) => (x.d.getDay() + 6) % 7 >= 5).length;

    return {
      days, spineCount, perHour, perWd, perDay, prioCount, periodCount, channels, sends, errors,
      total, avg, today, peakHour, night, m7, mp7,
      wdPerDay: wdDays ? wdCount / wdDays : null, wePerDay: weDays ? weCount / weDays : null,
    };
  }

  // ── render ────────────────────────────────────────────────────────────

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    const T = snT(this._config, this._hass);
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; container-type: inline-size; }
        ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
        .hdr { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
        .hdr h3 { margin: 0; font-size: 15px; font-weight: 800; }
        .hdr .win { font-size: 11.5px; color: ${p.muted}; }
        .per { display: inline-flex; gap: 4px; margin-left: auto; }
        .pb { font: inherit; font-size: 11.5px; font-weight: 700; cursor: pointer; border-radius: 999px;
              border: 1.5px solid ${p.line}; background: ${p.panel}; color: ${p.muted}; padding: 3px 10px; }
        .pb.on { background: ${p.brand}; border-color: ${p.brand}; color: ${p.onBrand}; }
        .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(125px, 1fr)); gap: 10px; margin-top: 12px; }
        .kpi { border: 0; border-radius: 10px; padding: 12px 14px; background: ${p.soft}; }
        .kpi .k { font-size: 10px; letter-spacing: .06em; text-transform: uppercase; font-weight: 800; color: ${p.muted};
                  line-height: 1.35; overflow-wrap: anywhere; }
        .kpi .v { font-size: 21px; font-weight: 800; margin-top: 2px; }
        .kpi .s { font-size: 11px; color: ${p.muted}; margin-top: 1px; }
        .sec { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; font-weight: 800; color: ${p.muted}; margin: 16px 0 6px; display:flex; justify-content: space-between; }
        .sec .n { font-weight: 650; text-transform: none; letter-spacing: 0; }
        .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @container (max-width: 640px) { .grid2 { grid-template-columns: 1fr; } }
        @container (max-width: 460px) { .hrow .nm { width: 46%; min-width: 90px; } .hrow .ct { width: 48px; } }
        svg { width: 100%; height: auto; display: block; overflow: visible; }
        .bars text { font-size: 10.5px; fill: ${p.muted}; }
        .bars .val { font-size: 9.5px; fill: ${p.ink}; font-weight: 700; }
        .hrow { display: flex; align-items: center; gap: 8px; font-size: 12.5px; padding: 4px 0; }
        .hrow .nm { width: 38%; min-width: 110px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .hrow .nm small { font-size: 10.5px; font-weight: 400; }
        .hrow .tr { flex: 1; height: 12px; background: ${p.soft}; border-radius: 6px; overflow: hidden; display: flex; }
        .hrow .ok { background: ${p.brand}; height: 100%; }
        .hrow .ko { background: ${p.crit}; height: 100%; }
        .hrow .ct { width: 64px; text-align: right; font-variant-numeric: tabular-nums; font-size: 11.5px; color: ${p.muted}; line-height: 1.15; }
        .hrow .ct .kx { display: block; font-size: 10px; font-weight: 650; }
        .chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .chip { display: inline-flex; align-items: center; gap: 6px; border: 1.5px solid ${p.line}; border-radius: 999px; padding: 4px 10px; font-size: 11.5px; font-weight: 650; background: ${p.soft}; color: ${p.brandD}; }
        .chip i { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
        .ins { margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.55; }
        .ins li { margin: 2px 0; }
        .ver { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px; padding-top: 12px; border-top: 1px solid ${p.line}; }
        .vbox { display: flex; align-items: center; gap: 10px; border: 1.5px solid ${p.line}; border-radius: 12px; padding: 8px 12px; flex: 1; min-width: 220px; text-decoration: none; color: inherit; }
        .vbox img { width: 28px; height: 28px; border-radius: 6px; }
        .vbox .ic { width: 28px; height: 28px; border-radius: 6px; display:flex; align-items:center; justify-content:center; font-size: 18px; background: ${p.soft}; }
        .vbox b { font-size: 13px; }
        .vbox .sm { font-size: 11px; color: ${p.muted}; }
        .badge { border-radius: 999px; padding: 2px 9px; font-size: 10.5px; font-weight: 750; margin-left: auto; white-space: nowrap; }
        .b-ok { background: rgba(46,158,91,.14); color: ${p.ok}; }
        .b-upd { background: rgba(240,160,32,.16); color: ${p.warn}; }
        .empty { color: ${p.muted}; font-size: 12.5px; padding: 8px 0; }
        .foot { text-align: right; font-size: 10px; color: ${p.muted}; margin-top: 8px; }
        .ver:empty { display: none; }
        .dl { display: flex; justify-content: space-between; gap: 8px; font-size: 11px; color: ${p.muted}; margin-top: 2px; flex-wrap: wrap; }
        .hrow .ke { width: 44px; font-size: 11px; font-weight: 700; color: ${p.crit}; white-space: nowrap; }
        .tl { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 12.5px; }
        .tl i { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 5px; }
        details.insd { margin-top: 14px; border-top: 1px solid ${p.line}; padding-top: 10px; }
        details.insd summary { cursor: pointer; font-size: 12.5px; font-weight: 650; color: ${p.muted}; }
        details.insd .ins { margin-top: 6px; }
      </style>
      <ha-card>
        ${snIntro(this._config, this._dark)}
        <div class="hdr"><h3 id="sttl">${this._config.kpis === false ? T.st_loading : `📊 ${T.st_title}`}</h3>
          <span class="per">${(this._config.periods || []).map(Number).filter((n) => n >= 2).map((n) =>
            `<button class="pb${n === this._days ? " on" : ""}" data-d="${n}">${n} ${T.st_days_short}</button>`).join("")}</span>
          <span class="win" id="win">${T.st_loading}</span></div>
        <div id="body"><div class="empty">${T.st_loading}</div></div>
        <div class="ver" id="ver"></div>
        ${this._config && this._config.show_version ? `<div class="foot">supernotify-stats-card v${SN_CARD_VERSIONS.stats}</div>` : ""}
      </ha-card>`, this._config);
    this.shadowRoot.querySelectorAll(".pb").forEach((b) => { b.onclick = () => this._setDays(+b.dataset.d); });
    this._updateVersions();
    if (this._data) this._draw();
  }

  _fmt(n, dec) {
    return Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: dec == null ? 0 : dec });
  }

  _t(key, vars) {
    const T = snT(this._config, this._hass);
    let s = T[key] || key;
    Object.keys(vars || {}).forEach((k) => { s = s.replace(new RegExp(`\\{${k}\\}`, "g"), vars[k]); });
    return s;
  }

  _draw() {
    const sr = this.shadowRoot;
    if (!sr) return;
    this._svgW = this._chartWidth();
    const d = this._data;
    const T = snT(this._config, this._hass);
    const p = this._palette();
    const esc = snEsc;
    // 1.4.0: anyone but an administrator reads SuperNotify's counter, not its archive
    const cnt = !snAccess(this._hass).archive;
    sr.getElementById("win").textContent = this._error ? `${T.st_archive_err}: ${this._error}` : cnt ? T.st_from_counters : T.st_from_archive;
    const body = sr.getElementById("body");
    // 0.33.0: without the number boxes the header says the period, the total and the daily average
    const ttl = sr.getElementById("sttl");
    if (ttl && this._config.kpis === false) {
      ttl.textContent = [this._t("st_last_n", { n: d.days }), this._t("st_n_notif", { n: this._fmt(d.total) }),
        this._t("st_per_day", { n: this._fmt(d.avg, 0) })].join(" · ");
    }
    if (!d.total && !d.spineCount) {
      body.innerHTML = snIconify(`<div class="empty">${T.st_no_data}${this._error ? ` <small>(${esc(this._error)})</small>` : ""}</div>`, this._config);
      return;
    }
    const top = d.channels[0];
    const delta = d.avg ? Math.round(((d.today - d.avg) / d.avg) * 100) : 0;
    const kpi = (k, v, s, color) =>
      `<div class="kpi"><div class="k">${k}</div><div class="v"${color ? ` style="color:${color}"` : ""}>${v}</div>${s ? `<div class="s">${s}</div>` : ""}</div>`;
    const errRate = d.sends ? Math.round((d.errors / d.sends) * 1000) / 10 : 0;
    const kpis =
      kpi("📨 " + T.st_total, this._fmt(d.total), `≈ ${this._fmt(d.avg, 1)} ${T.st_avg}`) +
      kpi("📅 " + T.st_today, this._fmt(d.today), d.avg ? `${delta >= 0 ? "+" : ""}${delta}% ${T.st_vs_avg}` : "", d.avg && Math.abs(delta) >= 50 ? p.warn : undefined) +
      kpi("⏰ " + T.st_peak_hour, d.spineCount ? `${String(d.peakHour).padStart(2, "0")}:00` : "—", d.spineCount ? `${d.perHour[d.peakHour]} ${T.st_total.toLowerCase()}` : "") +
      (cnt ? "" : kpi("🏆 " + T.st_top_channel, top ? ((n) => n.length > 12 ? `<span style="font-size:17px;line-height:1.25;display:inline-block">${esc(n)}</span>` : esc(n))(this._aliasFor(top.name) || top.name) : "—", top && d.sends ? `${Math.round(((top.ok + top.ko) / d.sends) * 100)}%` : "")) +
      (cnt ? "" : kpi("⚠️ " + T.st_errors, this._fmt(d.errors), d.sends ? `${errRate}% ${T.st_of_sends}` : "", d.errors ? p.crit : p.ok));

    // daily bars
    // long windows: label one day in k so the labels never overlap (30 days -> every 2nd)
    const every = Math.max(1, Math.ceil(d.perDay.length / Math.max(6, Math.min(16, Math.floor(this._svgW / 34)))));
    const daily = this._barsSvg(d.perDay.map((x, i) => ({
      l: (d.perDay.length - 1 - i) % every === 0 ? `${x.d.getDate()}/${x.d.getMonth() + 1}` : "",
      v: x.n, hi: x.today })), p, { avg: d.avg });
    // hourly
    const hourly = this._barsSvg(d.perHour.map((v, h) => ({ l: h % 6 === 0 ? String(h) : "", v, hi: h === d.peakHour })), p, { thin: true, half: true });
    // weekday
    const wd = this._barsSvg(d.perWd.map((v, i) => ({ l: T.st_wd[i], v })), p, { half: true });
    // channels
    const maxCh = d.channels.length ? d.channels[0].ok + d.channels[0].ko : 1;
    const chRows = d.channels.slice(0, this._config.top_channels).map((ch) => {
      const tot = ch.ok + ch.ko;
      const alias = this._aliasFor(ch.name);
      return `<div class="hrow"><span class="nm" title="${esc(ch.name)}">${this._iconFor(ch.name)} ${alias ? `${esc(alias)} <small style="color:${p.muted}">${snTech(ch.name, alias)}</small>` : esc(ch.name)}</span>
        <span class="tr"><span class="ok" style="width:${(ch.ok / maxCh) * 100}%"></span><span class="ko" style="width:${(ch.ko / maxCh) * 100}%"></span></span>
        <span class="ct">${tot}</span><span class="ke">${ch.ko ? `✖ ${ch.ko}` : ""}</span></div>`;
    }).join("");
    // priority chips
    const prioOrder = ["critical", "high", "medium", "low", "minimum"];
    const prioTot = Object.values(d.prioCount).reduce((a, b) => a + b, 0) || 1;
    const prioChips = prioOrder.filter((k) => d.prioCount[k]).map((k) =>
      `<span><i style="background:${SN_PRIO_COLORS[k]}"></i>${T["prio_" + k] || k} ${Math.round((d.prioCount[k] / prioTot) * 100)}%</span>`).join("") || `<span class="empty">—</span>`;
    const perTot = Object.values(d.periodCount).reduce((a, b) => a + b, 0) || 1;
    const perChips = Object.keys(d.periodCount).sort((a, b) => d.periodCount[b] - d.periodCount[a]).map((k) =>
      `<span>${esc(snBandName(T, String(k).trim().toLowerCase().replace(/[\s-]+/g, "_")))} ${Math.round((d.periodCount[k] / perTot) * 100)}%</span>`).join("") || `<span class="empty">—</span>`;

    // 0.33.0: under the daily bars the peak (with its duplicates) and today;
    // the peak hour and the weekend difference in the titles of their charts
    const peakD = d.perDay.reduce((a, x) => (!a || x.n > a.n ? x : a), null);
    const dm = (x) => `${x.d.getDate()}/${x.d.getMonth() + 1}`;
    const dayLine = d.perDay.length ? `<div class="dl">${peakD && peakD.n
      ? `<span>${this._t("st_peak_day", { d: dm(peakD), n: this._fmt(peakD.n) })}${peakD.dupes ? ` (${this._t("st_dupes_n", { n: this._fmt(peakD.dupes) })})` : ""}</span>` : ""}`
      + `<span>${this._t("st_today_n", { n: this._fmt(d.perDay[d.perDay.length - 1].n) })}</span></div>` : "";
    const weDiff = d.wdPerDay > 0 && d.wePerDay != null ? Math.round(((d.wePerDay - d.wdPerDay) / d.wdPerDay) * 100) : null;
    const ins = this._insights(d);
    body.innerHTML = snIconify(`
      ${this._config.kpis === false ? "" : `<div class="kpis">${kpis}</div>`}
      <div class="sec"><span>${T.st_daily}</span><span class="n">${this._fmt(d.total)}</span></div>
      <div class="bars">${daily}</div>${dayLine}
      <div class="grid2">
        <div><div class="sec"><span>${T.st_hourly}${d.spineCount ? ` · ${this._t("st_peak_at", { h: d.peakHour })}` : ""}</span><span class="n">${this._fmt(d.spineCount)} ${T.st_logged}</span></div><div class="bars">${hourly}</div></div>
        <div><div class="sec"><span>${T.st_weekday}${weDiff != null && weDiff !== 0 ? ` · ${this._t("st_weekend_d", { p: `${weDiff > 0 ? "+" : "−"}${Math.abs(weDiff)}` })}` : ""}</span><span class="n">${this._fmt(d.spineCount)} ${T.st_logged}</span></div><div class="bars">${wd}</div></div>
      </div>
      ${cnt ? `<div class="empty adm">🔒 ${esc(T.adm_stats)}</div>` : `<div class="sec"><span>${T.st_channels}</span><span class="n">${this._fmt(d.sends)}</span></div>
      ${chRows || `<div class="empty">${T.st_no_data}</div>`}
      <div class="grid2">
        <div><div class="sec"><span>${T.st_priority}</span></div><div class="tl">${prioChips}</div></div>
        <div><div class="sec"><span>${T.st_period}</span></div><div class="tl">${perChips}</div></div>
      </div>`}
      <details class="insd"><summary>💡 ${ins.length} ${T.st_insights.toLowerCase()}</summary>
      <ul class="ins">${ins.map((s) => `<li>${s}</li>`).join("")}</ul></details>`, this._config);
  }

  // Channel names are DELIVERY names; look the transport up on the delivery
  // entity so the icon matches the deliveries card.
  _iconFor(deliveryName) {
    const st = snDeliveryEntity(this._hass, deliveryName);
    const tr = (st && st.attributes && st.attributes.transport) || deliveryName;
    return SN_TRANSPORT_ICONS[tr] || "📤";
  }

  // Delivery `alias:` (surfaced as friendly_name on the delivery entity).
  _aliasFor(deliveryName) {
    const alias = snDeliveryAlias(this._hass, deliveryName);
    return alias && alias !== deliveryName ? alias : null;
  }

  _barsSvg(items, p, opt) {
    const n = items.length || 1;
    // drawn at the card's own width (300-600), so 9 px labels stay 9 px on a phone
    // 0.59.0: the hour and weekday charts sit side by side above 640 px, so they are drawn at
    // half the width - otherwise the browser shrinks them and their labels drop to ~5 px
    const full = this._svgW || 600, cw = this._cardW || 0;
    const W = opt.half && cw > 640 ? Math.max(260, Math.min(600, Math.round((cw - 28 - 18) / 2))) : full, H = 110, padB = 18, padT = 14;
    const max = Math.max(1, ...items.map((i) => i.v));
    const gap = opt.thin ? 2 : 4;
    const bw = (W - gap * (n - 1)) / n;
    const y = (v) => padT + (H - padT - padB) * (1 - v / max);
    let s = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
    if (opt.avg) {
      const ya = y(opt.avg);
      s += `<line x1="0" x2="${W}" y1="${ya}" y2="${ya}" stroke="${p.muted}" stroke-dasharray="4 4" stroke-width="1" opacity=".7"/>`;
    }
    items.forEach((it, i) => {
      const x = i * (bw + gap);
      const h = Math.max(it.v ? 2 : 0, H - padB - y(it.v));
      const fill = it.hi ? p.brandD : p.brand;
      s += `<rect x="${x}" y="${H - padB - h}" width="${bw}" height="${h}" rx="3" fill="${fill}" opacity="${it.hi ? 1 : 0.8}"/>`;
      if (it.v && (n <= 16 || it.hi)) s += `<text class="val" x="${x + bw / 2}" y="${H - padB - h - 3}" text-anchor="middle">${it.v}</text>`;
      if (it.l) s += `<text x="${x + bw / 2}" y="${H - 4}" text-anchor="middle">${snEsc(it.l)}</text>`;
    });
    return s + "</svg>";
  }

  _insights(d) {
    const T = snT(this._config, this._hass);
    const out = [];
    const top = d.channels[0];
    if (top && d.sends) out.push(this._t("st_i_share", { p: Math.round(((top.ok + top.ko) / d.sends) * 100), c: snEsc(this._aliasFor(top.name) || top.name) }));
    if (d.spineCount) {
      out.push(this._t("st_i_peak", { h: String(d.peakHour).padStart(2, "0"), n: d.perHour[d.peakHour], d: d.days }));
      const np = Math.round((d.night / d.spineCount) * 100);
      out.push(this._t(np >= 15 ? "st_i_night" : "st_i_night_ok", { p: np }));
      if (d.wdPerDay > 0 && d.wePerDay != null) {
        const diff = Math.round(((d.wePerDay - d.wdPerDay) / d.wdPerDay) * 100);
        if (Math.abs(diff) >= 15) out.push(this._t("st_i_weekend", { p: Math.abs(diff), dir: diff > 0 ? T.st_more : T.st_less }));
      }
      const prioTot = Object.values(d.prioCount).reduce((a, b) => a + b, 0);
      const topPrio = Object.keys(d.prioCount).sort((a, b) => d.prioCount[b] - d.prioCount[a])[0];
      if (topPrio && prioTot) out.push(this._t("st_i_prio", { p: Math.round((d.prioCount[topPrio] / prioTot) * 100), prio: (T["prio_" + topPrio] || topPrio).toLowerCase() }));
    }
    if (d.mp7 > 0 && d.m7 >= 0) {
      const tr = Math.round(((d.m7 - d.mp7) / d.mp7) * 100);
      out.push(this._t("st_i_trend", { n: this._fmt(d.m7, 1), dir: tr >= 0 ? T.st_up : T.st_down, p: Math.abs(tr) }));
    }
    if (d.sends) {
      if (d.errors) {
        const worst = d.channels.slice().sort((a, b) => b.ko - a.ko)[0];
        out.push(this._t("st_i_errors", { n: d.errors, d: d.days, c: snEsc(worst ? (this._aliasFor(worst.name) || worst.name) : "—") }));
      } else out.push(this._t("st_i_noerr", { d: d.days }));
    }
    return out;
  }

  _updateVersions() {
    const sr = this.shadowRoot;
    if (!sr || !this._hass) return;
    this._verKey = [this._hass.states[this._config.update_entity], this._hass.states[this._config.cards_update_entity], this._hass.language];
    const el = sr.getElementById("ver");
    if (!el) return;
    if (this._config.versions === false) { el.innerHTML = ""; return; }
    const T = snT(this._config, this._hass);
    const box = (id, fallbackName, fallbackVer, emoji) => {
      const v = snVersionInfo(this._hass, id);
      if (!v) {
        if (!fallbackVer) return "";
        return `<div class="vbox"><span class="ic">${emoji}</span><div><b>${snEsc(fallbackName)}</b><div class="sm">v${snEsc(fallbackVer)}</div></div></div>`;
      }
      const { a, upd, restart } = v;
      const inst = v.inst || "—";
      const latest = v.latest || "—";
      const name = (a.title || a.friendly_name || fallbackName || "").replace(/\s*update$/i, "");
      const icon = a.entity_picture
        ? `<img src="${snEsc(a.entity_picture)}" alt="">`
        : `<span class="ic">${emoji}</span>`;
      const badge = upd
        ? `<span class="badge b-upd">⬆ ${T.st_update}</span>`
        : `<span class="badge b-ok">✔ ${restart ? T.st_restart : T.st_uptodate}</span>`;
      const sub = upd
        ? `${T.st_installed} ${snEsc(inst)} → ${T.st_latest} <b>${snEsc(latest)}</b>`
        : `${snEsc(inst)} · ${T.st_latest} ${snEsc(latest)}`;
      const url = snSafeUrl(a.release_url);
      const href = url ? ` href="${snEsc(url)}" target="_blank" rel="noopener"` : "";
      return `<a class="vbox"${href}>${icon}<div><b>${snEsc(name)}</b><div class="sm">${sub}</div></div>${badge}</a>`;
    };
    el.innerHTML =
      snIconify(box(this._config.update_entity, "SuperNotify", null, "🔔") +
      box(this._config.cards_update_entity, "SuperNotify Cards", VERSION, "🃏"), this._config);
  }
}

customElements.define("supernotify-stats-card", SupernotifyStatsCard);

window.customCards.push({
  type: "supernotify-stats-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/stats.md",
  name: "SuperNotify Stats Card",
  description: "Usage analytics from existing entities: per-day/hour/weekday, channels most used (alias-aware) with errors, priority and period mix, insights, installed vs latest version.",
});

console.info(`%c SUPERNOTIFY-CARDS %c v${VERSION} `, "background:#03a9f4;color:#fff;font-weight:700", "");
class SupernotifyArchiveCard extends SnCard {
  /*
   * 0.41.0 (bundle 0.85.0): ONE card for the notification history and its "why". On the left
   * (on top when narrow) the list: a status mark, the title, one line that says how it went;
   * repeats of the same notification in a row folded into one "×N" line. On the right (below
   * when narrow) the full detail of the selected notification - the "why" that used to be a
   * separate supernotify-why-card (now SnWhyDetail, mixed in below) - with a verdict on top and the
   * pause bar at the bottom. supernotify-why-card is now an alias of this card, so dashboards
   * that have both keep working.
   */
  // visual editor (0.55.0): Home Assistant draws the form, see snForm()
  static getConfigForm() {
    return snForm("archive");
  }

  // card picker (0.57.0): SuperNotify 2.12+ answers enquire_archive, no sensor needed
  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    this._config = {
      style: "supernotify",
      ...(config || {}),
    };
    this._q = "";
    this._filter = "all";
    this._groups = this._config.group_repeats !== false;
    this._openGroups = new Set();
    this._cache = this._cache || new Map();
    this._rendered = false;
    this._pz = {};        // 0.80.0: per row - { who: "all"|"me", subj, msg, busy }
    this._senders = {};   // 0.81.0: per notification id - [automation/script ids], null while asked
    this._snz = null;     // active pauses (enquire_snoozes)
    this._snzAt = 0;
  }

  static snTracked = false;

  _onHass(hass, fresh) {
    // 1.4.0: not an administrator - SuperNotify keeps its archive for them: one line says so
    if (!snAccess(hass).archive) {
      if (fresh || !this._admOnly) this._renderAdmOnly();
      return;
    }
    if (this._admOnly) { this._admOnly = false; fresh = true; }
    // the store redraws this card through the "supernotify-archive" event
    // 0.86.0: the newest 20 in full, the list as summaries (~1 KB each)
    snArchiveStore.ensure(hass, SN_ARCHIVE_FULL_RECENT, this._config.trigger_entity);
    snArchiveStore.ensureLight(hass, this._config.limit, this._config.trigger_entity);
    if (this._config.priority_filters !== false) snArchivePrio.refresh(hass);
    if (fresh) this._render();
    else if (this._storeVer !== snArchiveStore.version || (this._waitStore && snArchiveStore.fetched)) this._renderList();
    this._storeVer = snArchiveStore.version;
  }

  /** 1.4.0: the card for a user who is not an administrator. */
  _renderAdmOnly() {
    this._admOnly = true;
    this._rendered = false;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    const T = snT(this._config, this._hass);
    this.shadowRoot.innerHTML = snIconify(`<style>:host { display: block; }
      ha-card { padding: 16px; background: ${p.card}; color: ${p.muted}; font-size: 13.5px; line-height: 1.45; }</style>
      <ha-card><div class="adm" role="status">🔒 ${snEsc(T.adm_archive)}</div>${snVer(this._config, "archive", p)}</ha-card>`, this._config);
  }

  /** 0.86.0: critical or high over the whole archive, as an index of its own. */
  _prioIndex(p) {
    if (this._pIdx && this._pIdx.p === p && this._pIdx.ver === snArchivePrio.ver) return this._pIdx.idx;
    const chan = snArchivePool();
    const scen = snArchivePool();
    const items = [];
    for (const row of snArchivePrio.rows(p)) {
      const full = snArchiveStore.extra.get(row.id) || snArchiveStore.docs.find((d) => d.id === row.id);
      try { items.push(full ? snArchiveItem(full, chan, scen) : snArchiveItemSummary(row, chan, scen)); } catch (e) { /* skip */ }
    }
    const idx = { items, chan: chan.names, scen: scen.names, native: true };
    this._pIdx = { p, ver: snArchivePrio.ver, idx };
    return idx;
  }

  connectedCallback() {
    // 1.0.0 (perf): events that come together (store, priority counts) redraw the list once
    this._onArchive = () => {
      if (!this._rendered || this._listQ) return;
      this._listQ = true;
      queueMicrotask(() => {
        this._listQ = false;
        if (!this._rendered || !this.isConnected) return;
        this._storeVer = snArchiveStore.version;
        this._renderList();
      });
    };
    window.addEventListener("supernotify-archive", this._onArchive);
    this._onArchive();   // catch up with a fetch that finished before the card was in the page
    // 0.80.0: a pause made here or elsewhere - read the pauses again
    this._onRefresh = () => { this._snzAt = 0; if (this._rendered && this._sel) this._loadSnz(); };
    window.addEventListener("supernotify-refresh", this._onRefresh);
    // other cards open a notification here with snWhyOpen(id) (it was the why card's job)
    window.__snWhyCards = (window.__snWhyCards || 0) + 1;
    this._onWhy = (e) => {
      const id = e.detail && e.detail.id;
      if (!id) return;
      this._select(String(id).slice(0, 8), true);
      if (this.scrollIntoView) this.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("supernotify-why", this._onWhy);
  }

  disconnectedCallback() {
    window.removeEventListener("supernotify-archive", this._onArchive);
    window.removeEventListener("supernotify-refresh", this._onRefresh);
    window.removeEventListener("supernotify-why", this._onWhy);
    window.__snWhyCards = Math.max(0, (window.__snWhyCards || 1) - 1);
  }

  /** snGo() from another card: show that notification, or (0.45.0) the notifications of an appliance. */
  _focus(d) {
    if (d && d.appliance) { this._filter = "appliance"; this._apOnly = String(d.appliance); this._renderList(); return; }
    if (d && d.id) this._select(String(d.id).slice(0, 8), true);
  }

  /** 0.80.0: can a row be paused from here - supernotify.snooze and the archive's own documents. */
  _canPause() {
    return !!(this._hass && snHasSnoozeAction(this._hass)
      && this._config.pause !== false);
  }

  /** The active pauses, read at most every 30 s while a row is open. */
  _loadSnz(force) {
    if (!this._canPause()) return;
    if (this._snzBusy) { if (force) this._snzAgain = true; return; }
    if (!force && this._snz && Date.now() - this._snzAt < 30000) return;
    this._snzBusy = true;
    snEnquire(this._hass, "enquire_snoozes").then((r) => {
      this._snz = ((r && r.response) || {}).snoozes || [];
      this._snzAt = Date.now();
    }).catch(() => { this._snz = this._snz || []; }).finally(() => {
      this._snzBusy = false;
      if (this._snzAgain) { this._snzAgain = false; this._loadSnz(true); return; }
      this._renderPauses();
    });
  }

  /** The pause bar of one open row (0.80.0), see snPauseSubjects. */
  _pauseHtml(r) {
    const T = this._TA();
    const E = SN_ARCH_STRINGS.en;
    const t = (k) => T[k] || E[k] || k;
    const esc = snEsc;
    if (r.p === "critical") return `<div class="pzn">${esc(t("pz_critical"))}</div>`;
    // the index keeps 8 characters in `id` and the full one in `fid`
    const doc = snArchiveStore.findDoc(r.fid || r.id) || snArchiveStore.findDoc(r.id);
    if (!doc) return "";
    // 0.81.0: the sender too, once the logbook has answered (then the bar is drawn again)
    let senders = [];
    if (this._config.pause_sender) {
      senders = this._senders[doc.id];
      if (senders === undefined) {
        this._senders[doc.id] = null;
        snSenders(this._hass, doc).then((s) => { this._senders[doc.id] = s; this._renderPauses(); });
      }
      if (!senders) return `<div class="pzn">⏸ …</div>`;
    }
    const subs = [...snPauseSubjects(doc), ...senders.filter((s) => !snPauseSubjects(doc).includes(s))];
    if (!subs.length) return `<div class="pzn">⏸ ${esc(t(this._config.pause_sender ? "pz_none_any" : "pz_none"))}</div>`;
    const st = this._pz[r.id] || (this._pz[r.id] = { who: "all", subj: subs[0] });
    if (!subs.includes(st.subj)) st.subj = subs[0];
    const fname0 = (id) => snFname(this._hass, id, id);
    // 0.81.0: a sender reads "automation: name" / "script: name"
    const fname = (id) => /^automation\./.test(id) ? `${t("pz_auto")}: ${fname0(id)}`
      : /^script\./.test(id) ? `${t("pz_script")}: ${fname0(id)}` : fname0(id);
    const live = this._snz ? snPausesOn(this._snz, st.subj) : [];
    const subjRow = subs.length > 1 ? `<div class="pzr"><span class="pzk">${esc(t("pz_what"))}</span>${subs.map((s) =>
      `<button class="pzc${s === st.subj ? " on" : ""}" data-subj="${esc(s)}">${esc(fname(s))}</button>`).join("")}</div>` : "";
    const msg = st.msg ? `<div class="pzm">${esc(st.msg)}</div>` : "";
    if (live.length) {
      const rows = live.map((s, i) => {
        const user = String(s.recipient_type || "").toUpperCase() === "USER";
        const who = user ? ` (${esc(t("pz_only"))} ${esc(fname(s.recipient || ""))})` : ` (${esc(t("pz_all"))})`;
        const until = s._end ? `${esc(t("pz_until"))} ${esc(snSnzUntil(s._end, this._hass))}` : esc(t("pz_until_resumed"));
        return `<div class="pzr"><span class="pzl">⏸ <b>${esc(fname(st.subj))}</b> ${esc(t("pz_paused"))} ${until}${who}</span>
          <button class="pzb" data-resume="${i}"${st.busy ? " disabled" : ""}>▶ ${esc(t("pz_resume"))}</button></div>`;
      }).join("");
      return `<div class="pz">${subjRow}${rows}${msg}</div>`;
    }
    const me = snMyPerson(this._hass);
    const lens = [[30, "30 min"], [60, "1 h"], [240, "4 h"], [1440, "24 h"]];
    return `<div class="pz">${subjRow}
      <div class="pzr"><span class="pzl">⏸ ${esc(t("pz_title").replace("{x}", fname(st.subj)))}</span></div>
      <div class="pzr">${lens.map(([m, l]) => `<button class="pzb" data-min="${m}"${st.busy ? " disabled" : ""}>${l}</button>`).join("")}
        <span class="pzw">
          <button class="pzc${st.who === "all" ? " on" : ""}" data-who="all" title="${esc(t("pz_all_tip"))}">${esc(t("pz_all"))}</button>${me
            ? `<button class="pzc${st.who === "me" ? " on" : ""}" data-who="me" title="${esc(t("pz_me_tip"))}">${esc(t("pz_me"))}</button>` : ""}
        </span></div>${msg}</div>`;
  }

  /** Draw the pause bar of the selected notification, under its detail. */
  _renderPauses() {
    const h = this.shadowRoot && this.shadowRoot.getElementById("pzh");
    if (!h) return;
    const r = this._row(this._sel);
    if (!r || !this._canPause() || this._loading === this._sel) { h.innerHTML = ""; return; }
    h.innerHTML = snIconify(this._pauseHtml(r), this._config);
    this._bindPause(h, r);
  }

  _bindPause(h, r) {
    const st = this._pz[r.id];
    h.onclick = (e) => e.stopPropagation(); // the row opens and closes on its own clicks only
    if (!st) return;
    const T = this._TA();
    const t = (k) => T[k] || SN_ARCH_STRINGS.en[k] || k;
    const run = async (data, done) => {
      st.busy = true; st.msg = ""; this._renderPauses();
      try {
        await snSnoozeCall(this._hass, data);
        st.msg = done;
      } catch (e) {
        st.msg = `✖ ${(e && e.message) || e}`;
      }
      st.busy = false;
      snEnquireBust(400);
      this._loadSnz(true);
    };
    h.querySelectorAll("[data-subj]").forEach((b) => { b.onclick = (e) => { e.stopPropagation(); st.subj = b.dataset.subj; st.msg = ""; this._renderPauses(); }; });
    h.querySelectorAll("[data-who]").forEach((b) => { b.onclick = (e) => { e.stopPropagation(); st.who = b.dataset.who; this._renderPauses(); }; });
    h.querySelectorAll("[data-min]").forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        const data = { command: "snooze", scope: "tag", name: st.subj, minutes: +b.dataset.min, reason: "Dashboard: archive" };
        if (st.who === "me") { const me = snMyPerson(this._hass); if (me) data.person = me; }
        run(data, t("pz_done"));
      };
    });
    const live = this._snz ? snPausesOn(this._snz, st.subj) : [];
    h.querySelectorAll("[data-resume]").forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        const s = live[+b.dataset.resume];
        if (!s) return;
        run(snResumeData(s), t("pz_resumed")); // a tag pause: scope tag, name = the entity
      };
    });
  }

  // Sections dashboards (0.47.0): the size HA gives the card by default; a card's own
  // `grid_options:` in the dashboard still wins.
  getGridOptions() {
    return { columns: "full", min_columns: 6 };
  }

  getCardSize() { return 12; }

  _loc() { return (this._config.language || (this._hass && this._hass.language) || undefined); }

  _lang() { return snLang(this._config, this._hass); }

  /** The detail (SnWhyDetail) reads the why strings. */
  _T() { return SN_WHY_STRINGS[this._lang()] || SN_WHY_STRINGS.en; }

  /** The list and the pause bar read the archive strings. */
  _TA() { return SN_ARCH_STRINGS[this._lang()] || SN_ARCH_STRINGS.en; }

  /** One archive string, English when the language does not have it yet. */
  _ta(k) { const T = this._TA(); return T[k] != null ? T[k] : SN_ARCH_STRINGS.en[k] != null ? SN_ARCH_STRINGS.en[k] : k; }

  /**
   * The compact index built from supernotify.enquire_archive (snArchiveStore):
   *   chan: ["mobile_push", …]   channel names
   *   scen: ["dnd_globale", …]   scenario names
   *   items: [{ id, t (epoch s), ti (title), m (message), mt (cut),
   *             p (priority, none = medium), o (outcome, none = success),
   *             d/f/s (delivered/failed/skipped, none when 0),
   *             c: [index | [index,"e"] | [index,"s",reason]],
   *             sc: [scenario indexes], ms (duration) }]
   */
  _index() {
    return this._hass ? snArchiveStore.getIndex() : null;
  }

  /** The index row of a notification (the index keeps 8 characters of the id). */
  _row(id) {
    if (!id) return null;
    const idx = this._index();
    // 1.0.0 (perf): the two lists looked at in turn, not copied into a new array at each call
    const lists = [(idx && idx.items) || [], (this._pIdx && this._pIdx.idx.items) || []];
    for (const l of lists) { const r = l.find((x) => x.id === id); if (r) return r; }
    for (const l of lists) {
      const r = l.find((x) => String(x.fid || "").startsWith(id) || String(id).startsWith(x.id));
      if (r) return r;
    }
    return null;
  }

  /** 1.0.0 (perf): Intl formatters kept per language and 12/24 h (one per row was made before). */
  _fmt(kind) {
    const loc = this._loc();
    const h12 = snH12(this._hass);
    const key = `${kind}|${loc}|${h12}`;
    const c = this._fmtC || (this._fmtC = new Map());
    let f = c.get(key);
    if (!f) {
      const opt = kind === "hm" ? { hour: "2-digit", minute: "2-digit", hour12: h12 } : { weekday: "long", day: "numeric", month: "long" };
      try { f = new Intl.DateTimeFormat(loc, opt); } catch (e) { f = new Intl.DateTimeFormat(undefined, opt); }
      c.set(key, f);
    }
    return f;
  }

  /** Canali di una riga, nel formato dell'indice, espansi in oggetti leggibili. */
  _channels(row, idx) {
    return (row.c || []).map((c) => {
      if (typeof c === "number") return { name: idx.chan[c] || "?", state: "ok" };
      const [i, e, r] = c;
      // the index keeps short Italian reasons (SN_ARCHIVE_REASONS): shown in the UI language
      const T = this._TA();
      return { name: idx.chan[i] || "?", state: e === "e" ? "err" : "skip", reason: (r && T.reasons && T.reasons[r]) || r };
    });
  }

  _dayLabel(d, T) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const day = new Date(d); day.setHours(0, 0, 0, 0);
    const diff = Math.round((today - day) / 86400000);
    if (diff === 0) return T.today;
    if (diff === 1) return T.yesterday;
    return this._fmt("day").format(day);
  }

  /** ok | err | warn | none: how a notification went, from its index row. */
  _status(r) {
    // 1.0.0 (perf): worked out once per row while the list is drawn (_renderList)
    const m = this._stMap;
    if (m) { let v = m.get(r); if (v === undefined) { v = this._status0(r); m.set(r, v); } return v; }
    return this._status0(r);
  }

  _status0(r) {
    const c = r.c || [];
    if (r.f || c.some((x) => Array.isArray(x) && x[1] === "e")) return "err";
    const sent = r.d || c.some((x) => typeof x === "number");
    // nothing went out and every channel was held back by a routine rule (a pause, nobody home,
    // the priority): that is not a problem, it is a quiet notification
    // (a notification dropped as a duplicate keeps its warning, as in the detail's verdict)
    if (!sent && !r.mi && r.o !== "dupe" && c.length && c.every((x) => Array.isArray(x) && x[1] === "s" && SN_ARCHIVE_ROUTINE.has(x[2] || ""))) return "none";
    if (snArchiveProblem(r)) return "warn";
    if (!sent) return "none";
    return "ok";
  }

  /** The one line under the title: what went wrong, else where it went. */
  _sub(r, idx) {
    const esc = snEsc;
    const name = (n) => snDeliveryAlias(this._hass, n) || n;
    const chans = this._channels(r, idx);
    const okN = chans.filter((c) => c.state === "ok").map((c) => name(c.name));
    const list = (a) => snJoinMax(a, 3);
    const st = this._status(r);
    if (st === "err") {
      const bad = chans.filter((c) => c.state === "err").map((c) => name(c.name));
      return `<span class="bad">${esc((bad.length ? list(bad) : this._ta("v_some")) + " " + snW(this._TA(), "failed", bad.length || 1))}</span>`
        + (okN.length ? ` · ${esc(list(okN))}` : "");
    }
    if (st === "warn") {
      if (r.mi) return `<span class="wrn">${r.mi} ${esc(snW(this._TA(), "missed", r.mi))}</span>${okN.length ? ` · ${esc(list(okN))}` : ""}`;
      const odd = chans.find((c) => c.state === "skip" && c.reason);
      return `<span class="wrn">${esc(odd ? `${name(odd.name)}: ${odd.reason}` : this._ta("v_check"))}</span>${okN.length ? ` · ${esc(list(okN))}` : ""}`;
    }
    if (st === "none") {
      const why = [...new Set(chans.filter((c) => c.reason).map((c) => c.reason))];
      return esc(this._ta("v_none_short") + (why.length ? ` · ${why.slice(0, 2).join(", ")}` : ""));
    }
    return esc(list(okN));
  }

  _dayKey(t) { const d = new Date(t * 1000); return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    const mh = this._config.max_height ? String(this._config.max_height).replace(/[<>";{}]/g, "") : "";
    const dk = this._dark;
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; }
        ha-card { padding: 0; background: ${p.card}; color: ${p.ink}; font-size: 13px; overflow: hidden; }
        .wrap { container-type: inline-size; }
        .top { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: center; padding: 12px 14px;
               border-bottom: 1px solid ${p.line}; }
        .sum { display: flex; gap: 14px; font-size: 12.5px; color: ${p.muted}; flex-wrap: wrap; flex: 1 1 100%; }
        .sum b { color: ${p.ink}; } .sum .g b { color: ${p.ok}; } .sum .r b { color: ${p.crit}; }
        .srch { flex: 1 1 200px; min-width: 0; border: 1.5px solid ${p.line}; border-radius: 10px;
                padding: 9px 12px; font: inherit; font-size: 13px; background: ${p.panel}; color: ${p.ink}; }
        .srch:focus { outline: none; border-color: ${p.brand}; box-shadow: 0 0 0 3px rgba(3,169,244,.14); }
        .help { width: 38px; height: 38px; flex: none; border-radius: 10px; border: 1.5px solid ${p.line};
                background: ${p.panel}; color: ${p.muted}; font: inherit; font-weight: 700; cursor: pointer; }
        .help.on { border-color: ${p.brand}; color: ${p.brandD}; background: ${p.soft}; }
        .legend { padding: 10px 14px; font-size: 12.5px; line-height: 1.55; color: ${p.ink};
                  background: ${p.soft}; border-bottom: 1px solid ${p.line}; }
        .legend b { color: ${p.brandD}; }
        .split { display: grid; grid-template-columns: minmax(0, 1fr); }
        .lp { display: flex; flex-direction: column; min-width: 0; border-bottom: 1px solid ${p.line}; }
        .fl { display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 12px; border-bottom: 1px solid ${p.line}; }
        .fl .chip { border: 1.5px solid ${p.line}; background: ${p.panel}; color: ${p.ink}; border-radius: 999px;
                    padding: 6px 12px; font: inherit; font-size: 12.5px; font-weight: 650; cursor: pointer; min-height: 34px; }
        .fl .chip:hover { border-color: ${p.brand}; }
        .fl .chip.on { border-color: ${p.brand}; color: ${p.brandD}; background: ${p.soft}; }
        .fl .chip .n { opacity: .65; font-weight: 600; margin-left: 2px; }
        .fl .chip .n.r { color: ${p.crit}; opacity: 1; }
        .fl .chip .n.o { color: ${p.warn}; opacity: 1; }
        .fl .grp { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; }
        .tgl { width: 26px; height: 16px; border-radius: 99px; background: ${p.dot}; position: relative; flex: none; }
        .tgl::after { content: ""; position: absolute; top: 2px; left: 2px; width: 12px; height: 12px; border-radius: 50%; background: #fff; }
        .grp.on .tgl { background: ${p.brand}; } .grp.on .tgl::after { left: 12px; }
        #list { overflow-y: auto; padding: 0 6px 6px; max-height: ${mh ? `min(${mh}, 320px)` : "320px"}; }
        .day { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; font-weight: 800; color: ${p.muted};
               padding: 12px 8px 4px; position: sticky; top: 0; background: ${p.panel}; z-index: 1; }
        .it { display: flex; gap: 10px; align-items: flex-start; padding: 9px 10px; border-radius: 10px; cursor: pointer; }
        .it:hover { background: ${p.soft}; }
        .it.sel { background: ${p.soft}; box-shadow: inset 3px 0 0 ${p.brand}; }
        .it.sub { margin-left: 22px; padding-top: 6px; padding-bottom: 6px; }
        .ic { flex: none; width: 22px; height: 22px; border-radius: 50%; display: inline-flex; align-items: center;
              justify-content: center; margin-top: 1px; }
        .ic.ok { background: ${p.okSoft}; color: ${p.ok}; }
        .ic.err { background: ${dk ? "rgba(255,154,154,.16)" : "#fde4e4"}; color: ${p.crit}; }
        .ic.warn { background: ${p.warnSoft}; color: ${p.warn}; }
        .ic.none { background: ${p.soft}; color: ${p.muted}; }
        .it .bd { flex: 1; min-width: 0; }
        .it .l1 { display: flex; gap: 6px; align-items: center; min-width: 0; }
        .it .ti { font-weight: 650; font-size: 13.5px; flex: 0 1 auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .it.quiet .ti { font-weight: 550; color: ${p.muted}; }
        .it .l2 { font-size: 12px; color: ${p.muted}; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .it .l2 .bad { color: ${p.crit}; font-weight: 650; } .it .l2 .wrn { color: ${p.warn}; font-weight: 650; }
        .it .hm { flex: none; font-variant-numeric: tabular-nums; font-size: 12px; color: ${p.muted}; margin-top: 2px; }
        .bdg { flex: none; font-size: 11px; font-weight: 700; border-radius: 6px; padding: 1px 6px; background: ${p.soft}; color: ${p.brandD}; }
        button.bdg { border: 0; font: inherit; font-size: 11px; font-weight: 700; cursor: pointer; }
        .bdg.pr.high { color: ${p.warn}; background: ${p.warnSoft}; }
        .bdg.pr.critical { color: ${p.crit}; background: ${dk ? "rgba(239,83,80,.16)" : "#fbe3e3"}; }
        .bdg.pr.low, .bdg.pr.minimum { color: ${p.muted}; }
        .tg.wh { font-size: 11px; font-weight: 650; color: ${p.brandD}; display: inline-flex; align-items: center; gap: 3px; }
        .meta { font-size: 11px; color: ${p.muted}; padding: 8px 14px; border-top: 1px solid ${p.line}; margin-top: auto; }
        .rp { min-width: 0; padding: 16px 18px; }
        .vd { display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 12px; margin: 12px 0 4px;
              border: 1px solid ${p.line}; }
        .vd .ic { width: 28px; height: 28px; background: ${p.panel}; }
        .vd b { display: block; font-size: 14.5px; }
        .vd span.vs { display: block; font-size: 12.5px; color: ${p.muted}; margin-top: 2px; }
        .vd.ok { background: ${p.okSoft}; border-color: transparent; }
        .vd.err { background: ${dk ? "rgba(255,154,154,.10)" : "#fdf0f0"}; border-color: ${dk ? "rgba(255,154,154,.35)" : "#f3c9c9"}; }
        .vd.warn { background: ${p.warnSoft}; border-color: ${p.warnLine}; }
        #det .said { color: ${p.ink}; font-size: 12.5px; margin-top: 8px; padding: 6px 10px; border-radius: 9px; background: ${p.soft}; }
        #det .said b { color: ${p.brandD}; }
        .pzh:empty { display: none; }
        .pzh { margin-top: 12px; }
        @container (min-width: 720px) {
          .sum { flex: 0 1 auto; }
          .split { grid-template-columns: minmax(280px, 38%) minmax(0, 1fr); }
          .lp { border-bottom: 0; border-right: 1px solid ${p.line}; }
          #list { max-height: ${mh || "680px"}; }
          .rp { max-height: ${mh || "none"}; overflow-y: auto; }
        }
        /* the detail - the why card's own look */
        #det .hd .meta { color: ${p.muted}; font-size: 12.5px; padding: 0; border: 0; }
        #det .hd .ttl { display: block; font-size: 21px; margin-top: 4px; line-height: 1.25; }
        #det { container-type: inline-size; }
        @container (min-width: 560px) { #det .path { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; } }
        #det .path { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px;
                background: ${p.line}; border: 1px solid ${p.line}; border-radius: 12px; overflow: hidden; margin: 12px 0; }
        #det .step { background: ${p.panel}; padding: 10px 12px; }
        #det .step .sk { font-size: 11px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: ${p.muted}; }
        #det .step .sb { margin-top: 4px; line-height: 1.4; font-weight: 600; } #det .step .sm { margin-top: 3px; font-size: 11.5px; color: ${p.muted}; }
        .c-ok { color: ${p.ok}; } .c-pb { color: ${p.warn}; }
        #det .pb { border-radius: 10px; padding: 12px 14px; margin-bottom: 10px; }
        #det .pb.warn { background: ${p.warnSoft}; color: ${p.warnInk}; border: 1px solid ${p.warnLine}; }
        #det .pb.crit { background: rgba(226,60,60,.08); color: ${p.ink}; border: 1px solid rgba(198,40,40,.35); }
        #det .pb.crit .pbt { color: ${p.crit}; }
        #det .pbt { font-size: 15px; font-weight: 700; } #det .pbw { margin-top: 4px; line-height: 1.45; }
        #det .pbf { margin-top: 6px; line-height: 1.45; font-size: 12.5px; opacity: .9; }
        #det details.fold { border: 1px dashed ${p.line}; border-radius: 10px; padding: 10px 12px; margin-bottom: 8px; }
        #det details.fold summary { cursor: pointer; font-weight: 600; color: ${p.muted}; }
        #det details.fold[open] summary { margin-bottom: 8px; }
        #det .msg { margin-top: 6px; line-height: 1.45; font-size: 13.5px; }
        #det .chips { display: flex; flex-wrap: wrap; gap: 5px; }
        #det .chip { border: 1px solid ${p.line}; background: ${p.soft}; color: ${p.brandD}; border-radius: 7px;
                padding: 2px 8px; font-size: 11.5px; font-weight: 650; }
        #det .chip.strong { border-color: ${p.brand}; }
        #det .chip.off { color: ${p.crit}; }
        #det .ch { border: 1px solid ${p.line}; border-radius: 10px; padding: 8px 10px; margin-bottom: 6px; }
        #det .ch .r1 { display: flex; gap: 8px; align-items: baseline; }
        #det .ch .st { flex-shrink: 0; font-weight: 800; }
        .st.ok { color: ${p.ok}; } .st.skip, .st.supp { color: ${p.muted}; } .st.err { color: ${p.crit}; }
        #det .ch .nm { font-weight: 700; } #det .ch .al { color: ${p.muted}; font-size: 12px; }
        .tech { font-family: ui-monospace, 'Roboto Mono', monospace; font-size: 11px; }
        #det .ch .why { margin-top: 3px; } #det .ch .src { margin-top: 3px; color: ${p.muted}; font-size: 12px; }
        #det .ch .tg { margin-top: 4px; font-size: 12px; color: ${p.muted}; word-break: break-word; }
        #det .ch.not { border-style: dashed; }
        #det .note { color: ${p.muted}; font-size: 11.5px; margin-top: 4px; line-height: 1.45; }
        #det .trace { font-size: 12px; } #det .trace code { font-size: 11px; }
        #det .trace .stg { display: flex; gap: 6px; padding: 2px 0; }
        #det .trace .stg span:first-child { color: ${p.muted}; min-width: 190px; font-family: monospace; font-size: 11px; }
        /* sensor index without the detail service: the row's own channels */
        #det .tags { display: flex; flex-wrap: wrap; gap: 5px; margin: 10px 0 6px; }
        #det .tg { display: inline-flex; align-items: center; gap: 4px; border-radius: 999px;
              padding: 2px 8px; font-size: 11px; font-weight: 700; background: ${p.soft}; color: ${p.muted}; }
        #det .tg.ok { color: ${p.ok}; background: ${p.okSoft}; }
        #det .tg.err { color: ${p.crit}; background: rgba(226,60,60,.12); }
        #det .tg.skip { color: ${p.muted}; background: transparent; border: 1px dashed ${p.line}; }
        .empty { color: ${p.muted}; padding: 22px 10px; text-align: center; font-size: 13px; }
        .err { color: ${p.crit}; }
        code { background: ${p.soft}; padding: 1px 4px; border-radius: 4px; }
        .ver { text-align: right; font-size: 10px; color: ${p.muted}; padding: 0 14px 8px; }
        .pz { padding: 10px 12px; border: 1px solid ${p.line}; border-radius: 12px; cursor: default; background: ${p.soft}; }
        .pzr { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 3px 0; }
        .pzl { font-size: 12.5px; color: ${p.ink}; flex: 1 1 auto; }
        .pzb { border: 1.5px solid ${p.brand}; color: ${p.brandD}; background: ${p.panel}; border-radius: 999px;
               padding: 6px 12px; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; min-height: 34px; }
        .pzb:hover:not([disabled]) { background: ${p.soft}; }
        .pzb[disabled] { opacity: .5; cursor: progress; }
        .pzw { display: inline-flex; gap: 4px; margin-left: auto; }
        .pzc { border: 1.5px solid ${p.line}; background: ${p.panel}; color: ${p.muted}; border-radius: 999px;
               padding: 5px 10px; font: inherit; font-size: 11.5px; font-weight: 650; cursor: pointer; min-height: 32px; }
        .pzc.on { border-color: ${p.brand}; color: ${p.brandD}; background: ${p.panel}; }
        .pzb:focus-visible, .pzc:focus-visible { outline: 2px solid ${p.brand}; outline-offset: 2px; }
        .pzm { font-size: 11.5px; color: ${p.muted}; margin-top: 4px; }
        .pzn { font-size: 12px; color: ${p.muted}; }
        .pzk { font-size: 11px; color: ${p.muted}; }
      </style>
      <ha-card>
        ${snIntro(this._config, this._dark)}
        <div class="wrap">
          <div class="top">
            <div class="sum" id="sum"></div>
            <input class="srch" id="q" placeholder="${snEsc(this._ta("search"))}" aria-label="${snEsc(this._ta("search"))}">
            <button class="help" id="help" title="${snEsc(this._ta("help_t"))}" aria-label="${snEsc(this._ta("help_t"))}" aria-expanded="false">?</button>
          </div>
          <div class="legend" id="legend" hidden>${this._ta("help")}</div>
          <div class="split">
            <div class="lp">
              <div class="fl" id="chips"></div>
              <div id="list"></div>
              <div class="meta" id="meta"></div>
            </div>
            <div class="rp" id="rp">
              <div id="det" class="det"><div class="empty">${snEsc(this._T().pick)}</div></div>
              <div class="pzh" id="pzh"></div>
            </div>
          </div>
        </div>
        ${snVer(this._config, "archive", p)}
      </ha-card>`, this._config);
    const q = this.shadowRoot.getElementById("q");
    q.addEventListener("input", () => { this._q = q.value.toLowerCase(); this._renderList(); });
    const help = this.shadowRoot.getElementById("help");
    help.onclick = () => {
      const lg = this.shadowRoot.getElementById("legend");
      lg.hidden = !lg.hidden;
      help.classList.toggle("on", !lg.hidden);
      help.setAttribute("aria-expanded", String(!lg.hidden));
    };
    this._renderList();
    if (this._sel) this._showDetail();
  }

  _renderList() {
    this._stMap = new Map();
    try { this._renderList0(); } finally { this._stMap = null; }
  }

  _renderList0() {
    const el = this.shadowRoot && this.shadowRoot.getElementById("list");
    if (!el) return;
    const esc = snEsc;
    const ta = (k) => this._ta(k);
    const idx = this._index();
    const meta = this.shadowRoot.getElementById("meta");
    const sum = this.shadowRoot.getElementById("sum");
    const chipsEl = this.shadowRoot.getElementById("chips");
    if (!idx) return;
    if (idx.error) {
      el.innerHTML = snIconify(`<div class="empty">⚠️ ${esc(idx.error)}</div>`, this._config);
      return;
    }
    this._waitStore = !!idx.loading; // 0.74.1: redrawn on the next update once the archive is there
    if (idx.loading) {
      meta.textContent = "";
      el.innerHTML = snIconify(`<div class="empty">${esc(ta("loading"))}</div>`, this._config);
      return;
    }
    const all = idx.items || [];
    const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
    const isToday = (r) => r.t * 1000 >= todayStart.getTime();
    // the day in one line: how many, how many arrived, how many to look at
    const today = all.filter(isToday);
    const tPb = today.filter((r) => ["err", "warn"].includes(this._status(r))).length;
    const tOk = today.filter((r) => this._status(r) === "ok").length;
    sum.innerHTML = `<span><b>${today.length}</b> ${esc(ta("sm_today"))}</span><span class="g"><b>${tOk}</b> ${esc(ta("sm_ok"))}</span>`
      + (tPb ? `<span class="r"><b>${tPb}</b> ${esc(ta("sm_pb"))}</span>` : "");
    // filters, each with how many it would show
    const isPb = (r) => ["err", "warn"].includes(this._status(r));
    const nPb = all.filter(isPb).length;
    const defs = [["all", ta("f_all"), all.length], ["problems", ta("f_problems_s"), nPb], ["today", ta("f_today"), today.length]];
    // Il filtro del sussurro compare solo se l'archivio ne contiene: a
    // sussurro spento e' rumore, se qualcuno lo riaccende si nota.
    const nW = all.filter((r) => r.w).length;
    if (nW) defs.push(["whisper", ta("f_whisper"), nW]);
    // 0.44.0: Appliance Autonotify - shown when the list has some (or it is the filter in use)
    const nAp = all.filter((r) => r.apl).length;
    if (nAp || this._filter === "appliance") defs.push(["appliance", ta("f_appliance"), nAp]);
    if (nAp && !snAppliances.names && !this._apAsked && this._hass) {
      this._apAsked = true;
      snAppliances.load(this._hass).then(() => this._renderList());
    }
    // 0.86.0: critical and high - over the whole archive when SuperNotify has the daily totals,
    // else over the list; shown when there is at least one (or when it is the filter in use)
    const wide = snArchivePrio.counts;
    if (this._config.priority_filters !== false) {
      for (const p of ["critical", "high"]) {
        const n = wide ? snArchivePrio.counts[p] : all.filter((r) => r.p === p).length;
        if (n || this._filter === p) defs.push([p, ta(p === "critical" ? "f_critical" : "f_high"), n]);
      }
    }
    chipsEl.innerHTML = defs.map(([k, label, n]) =>
      `<button class="chip${this._filter === k ? " on" : ""}" data-k="${k}" aria-pressed="${this._filter === k}">${esc(label)}<span class="n${(k === "problems" || k === "critical") && n ? " r" : k === "high" && n ? " o" : ""}">${n}</span></button>`).join("")
      + `<button class="chip grp${this._groups ? " on" : ""}" id="grp" aria-pressed="${this._groups}"><span class="tgl"></span>${esc(ta("group"))}</button>`;
    chipsEl.querySelectorAll(".chip[data-k]").forEach((n) => {
      n.onclick = () => { this._filter = n.dataset.k; this._apOnly = null; this._renderList(); };
    });
    chipsEl.querySelector("#grp").onclick = () => { this._groups = !this._groups; this._renderList(); };

    const prioF = this._filter === "critical" || this._filter === "high";
    const lidx = prioF && wide ? this._prioIndex(this._filter) : idx;
    const rows = (prioF && wide ? lidx.items : all).filter((r) => {
      if (prioF && (r.p || "medium") !== this._filter) return false;
      if (this._filter === "today" && !isToday(r)) return false;
      if (this._filter === "problems" && !isPb(r)) return false;
      if (this._filter === "whisper" && !r.w) return false;
      if (this._filter === "appliance" && (!r.apl || (this._apOnly && r.apl !== this._apOnly))) return false;
      if (this._q) {
        const hay = ((r.ti || "") + " " + (r.m || "")).toLowerCase();
        if (!hay.includes(this._q)) return false;
      }
      return true;
    });
    const hmF = this._fmt("hm");
    const gen = idx.generated ? hmF.format(new Date(idx.generated)) : "";
    const T = this._TA();
    meta.innerHTML = snIconify(prioF && wide
      ? esc(ta("prio_scope").replace("{d}", snArchivePrio.days || SN_PRIO_DAYS))
      : `${all.length} ${T.recent}` + (gen ? ` · ${T.read_at} ${gen}` : ""), this._config);
    // 0.44.0: the summary rows have no tag - Autonotify is recognised on the full documents alone
    if (this._filter === "appliance") {
      meta.insertAdjacentText("beforeend", ` · ${ta("ap_scope").replace("{n}", SN_ARCHIVE_FULL_RECENT)}`);
    }
    if (!rows.length) {
      el.innerHTML = snIconify(`<div class="empty">${esc(ta("none"))}</div>`, this._config);
      this._renderDetailIfNone();
      return;
    }
    // repeats in a row: the same title with the same outcome, the same day
    const groups = [];
    for (const r of rows) {
      const key = `${snTitleShow(r.ti || r.m || "")}|${this._status(r)}|${this._dayKey(r.t)}`;
      const g = groups[groups.length - 1];
      if (this._groups && g && g.key === key) g.items.push(r);
      else groups.push({ key, items: [r] });
    }
    const hm = (t) => hmF.format(new Date(t * 1000));
    const icon = (st) => st === "ok"
      ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>`
      : st === "none"
        ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><path d="M7 17 17 7"/></svg>`
        : `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 7v6M12 17h.01"/></svg>`;
    const stTip = { ok: ta("st_ok"), err: ta("st_err"), warn: ta("st_warn"), none: ta("st_none") };
    const line = (r, g, sub) => {
      const st = this._status(r);
      const n = g ? g.items.length : 1;
      const open = g && this._openGroups.has(r.id);
      const prio = r.p && r.p !== "medium" ? `<span class="bdg pr ${esc(r.p)}">${esc((T.prio && T.prio[r.p]) || r.p)}</span>` : "";
      const many = n > 1 ? `<button class="bdg rep" data-g="${esc(r.id)}" aria-expanded="${!!open}" title="${esc(ta(open ? "rep_close" : "rep_open"))}">×${n}</button>` : "";
      const wh = (r.w ? ` · <span class="tg wh">\u{1F92B} ${esc(T.wh)}</span>` : "")
        + (r.apl ? ` · <span class="tg apl">${esc(snAppliances.label(r.apl))}</span>` : "");
      const span = n > 1 ? `${hm(g.items[n - 1].t)} – ${hm(r.t)} · ` : "";
      // 1.0.0: the attributes snA11yScan gave a row with its own onclick (the list now has one listener)
      return `<div class="it row${sub ? " sub" : ""}${st === "none" ? " quiet" : ""}${this._sel === r.id ? " sel" : ""}" data-id="${esc(r.id)}" title="${esc(stTip[st])}" data-sn-a11y="row" tabindex="0" role="button">
        <span class="ic ${st}">${icon(st)}</span>
        <div class="bd"><div class="l1"><span class="ti">${esc(snTitleShow(r.ti || r.m || "—"))}</span>${many}${prio}</div>
          <div class="l2">${sub ? "" : span}${this._sub(r, lidx)}${wh}</div></div>
        <span class="hm">${hm(r.t)}</span></div>`;
    };
    const parts = [];
    let lastDay = "";
    for (const g of groups) {
      const r = g.items[0];
      const day = this._dayLabel(new Date(r.t * 1000), T);
      if (day !== lastDay) { parts.push(`<div class="day">${esc(day)}</div>`); lastDay = day; }
      parts.push(line(r, g.items.length > 1 ? g : null, false));
      if (g.items.length > 1 && this._openGroups.has(r.id)) g.items.slice(1).forEach((x) => parts.push(line(x, null, true)));
    }
    el.innerHTML = snIconify(parts.join(""), this._config);
    // 1.0.0 (perf): one listener on the list for every row and ×N button, set once
    if (!el._snDeleg) {
      el._snDeleg = true;
      el.addEventListener("click", (e) => {
        const b = e.target.closest && e.target.closest(".rep");
        if (b && el.contains(b)) {
          e.stopPropagation();
          const id = b.dataset.g;
          if (this._openGroups.has(id)) this._openGroups.delete(id); else this._openGroups.add(id);
          this._renderList();
          return;
        }
        const node = e.target.closest && e.target.closest(".it");
        if (node && el.contains(node)) this._select(node.dataset.id, true);
      });
    }
    // open the latest notification by itself, once, so the detail is never an empty box
    if (!this._sel && !this._autoDone && this._config.auto_select !== false) {
      this._autoDone = true;
      this._select(rows[0].id);
    }
  }

  _renderDetailIfNone() {
    if (this._sel) return;
    const det = this.shadowRoot && this.shadowRoot.getElementById("det");
    if (det) det.innerHTML = `<div class="empty">${snEsc(this._T().pick)}</div>`;
  }

  /** Select a notification: highlight it in the list, read its detail, show it. */
  async _select(id, byUser) {
    if (!id) return;
    this._sel = id;
    // 0.44.0: read before the detail rebuilds the index from the full document
    const wasLight = !!(this._row(id) || {}).light;
    snDetailCached(this._cache, id); // 1.0.0: a transient error kept here is dropped, so it is asked again
    if (this.shadowRoot) {
      this.shadowRoot.querySelectorAll("#list .it").forEach((n) => n.classList.toggle("sel", n.dataset.id === id));
    }
    if (byUser) this._scrollToDetail();
    if (!this._cache.has(id)) {
      this._loading = id;
      this._showDetail();
      const res = await this._fetch(id);
      snDetailPut(this._cache, id, res);
      this._loading = null;
    }
    if (this._sel === id) this._showDetail();
    const r = this._row(id);
    if (r && wasLight && snArchiveStore.findDoc(r.fid || r.id)) { this._pIdx = null; this._renderList(); }
    this._loadSnz();
  }

  /** On a narrow card the detail is under the list: bring it into view after a tap. */
  _scrollToDetail() {
    const sp = this.shadowRoot && this.shadowRoot.querySelector(".split");
    const rp = this.shadowRoot && this.shadowRoot.getElementById("rp");
    if (!sp || !rp || !rp.scrollIntoView) return;
    if ((sp.clientWidth || 0) >= 720 || !sp.clientWidth) return;
    setTimeout(() => rp.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  /** The why engine's detail, a verdict on top, the pause bar under it. */
  _showDetail() {
    const det = this.shadowRoot && this.shadowRoot.getElementById("det");
    if (!det) return;
    const res = this._cache.get(this._sel);
    this._renderDetail();
    if (this._loading !== this._sel && res && res.ok) { this._verdict(det, res.n || {}); this._said(det); }
    this._renderPauses();
  }

  /** The spoken text says which speaker said it (the index row knows the channel). */
  _said(det) {
    let r = this._row(this._sel);
    if (r && !r.sp) {
      const doc = snArchiveStore.findDoc(r.fid || r.id);
      if (doc) { try { r = snArchiveItem(doc, snArchivePool(), snArchivePool()); } catch (e) { r = null; } }
    }
    if (!r || !r.sp) return;
    let el = det.querySelector(".said");
    // the detail read from enquire_archive has no spoken text: the index row has it
    if (!el) {
      const hd = det.querySelector(".hd");
      if (!hd) return;
      el = document.createElement("div");
      el.className = "note said";
      hd.appendChild(el);
    }
    el.innerHTML = snIconify(this._saidHtml(r), this._config);
  }

  _saidHtml(r) {
    const T = this._TA();
    const who = r.spn && !/alexa/i.test(r.spn) ? T.said_by.replace("{ch}", snDeliveryAlias(this._hass, r.spn) || r.spn) : T.said;
    return `\u{1F50A} <b>${snEsc(who)}:</b> \u00ab${snEsc(r.sp)}\u00bb`;
  }

  /** One line on top of the detail: did it arrive, what to look at. */
  _verdict(det, n) {
    const esc = snEsc;
    const ta = (k) => this._ta(k);
    const dl = n.dl || [];
    const ok = dl.filter((c) => c.r === "ok");
    const bad = dl.filter((c) => c.r === "err");
    const skip = dl.filter((c) => c.r === "skip" || c.r === "supp");
    const name = (c) => snDeliveryAlias(this._hass, c.n) || c.n;
    const r = this._row(this._sel) || {};
    let st, head, sub = "";
    if ((n.dupe || n.o === "dupe") && !ok.length && !bad.length) {
      // the box under it says when the same text went out before
      st = "warn";
      head = ta("v_dupe");
    } else if (bad.length) {
      st = "err";
      head = ok.length ? ta("v_partial").replace("{n}", ok.length).replace("{of}", ok.length + bad.length) : ta("v_failed");
      sub = `${bad.map(name).join(", ")} ${snW(this._TA(), "failed", bad.length)}`;
    } else if ((r.id ? this._status(r) === "warn" : false) || +n.mi > 0) {
      st = "warn";
      head = ok.length ? ta(ok.length === 1 ? "v_ok1" : "v_ok").replace("{n}", ok.length) : ta("v_none");
      sub = ta("v_check");
    } else if (!ok.length) {
      st = "none";
      head = ta("v_none");
      const why = [...new Set(skip.map((c) => this._reasonText(c.why, this._T())).filter(Boolean))];
      sub = why.join(", ");
    } else {
      st = "ok";
      head = ta(ok.length === 1 ? "v_ok1" : "v_ok").replace("{n}", ok.length);
      sub = ok.map(name).join(", ") + (skip.length ? ` · ${skip.length} ${ta("v_skipped")}` : "");
    }
    if (r.w) sub += `${sub ? " · " : ""}\u{1F92B} ${this._TA().wh}`;
    const icon = st === "ok"
      ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>`
      : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 7v6M12 17h.01"/></svg>`;
    const box = document.createElement("div");
    box.className = `vd ${st}`;
    box.innerHTML = snIconify(`<span class="ic ${st}">${icon}</span><div><b>${esc(head)}</b>${sub ? `<span class="vs">${esc(sub)}</span>` : ""}</div>`, this._config);
    const hd = det.querySelector(".hd");
    if (hd && hd.nextSibling) det.insertBefore(box, hd.nextSibling); else det.appendChild(box);
  }
}


const SN_ARCH_STRINGS = {
  en: {
    search: "Search title or message…",
    f_all: "All", f_today: "Today",
    f_whisper: "Whispered", wh: "whispered", said: "Alexa said", said_by: "{ch} said",
    f_appliance: "Appliances", ap_scope: "among the latest {n} read in full - older ones are not recognised",
    none: "no notification matches",
    loading: "reading the archive…", recent: "latest notifications", read_at: "read at",
    today: "Today", yesterday: "Yesterday",
    failed: "failed", missed: "missed",
    reasons: { doppione: "duplicate", "nessun target": "no target", errore: "error", condizione: "condition",
      scenario: "scenario", presenza: "presence", priorita: "priority", spento: "off", pausa: "snoozed",
      "transport spento": "transport off", "nessuna azione": "no action", "dati non validi": "invalid data",
      sconosciuto: "unknown" },
    pz_title: "Pause notifications about {x}", pz_all: "for everyone", pz_me: "only for me", pz_only: "only for",
    pz_all_tip: "Nobody gets notifications about this entity until the pause ends",
    pz_me_tip: "You stop getting them; channels with fixed targets (speakers, dashboard) still play",
    pz_paused: "paused", pz_until: "until", pz_until_resumed: "until resumed", pz_resume: "Resume",
    pz_done: "Paused.", pz_resumed: "Resumed.",
    pz_none: "This one can't be paused on its own: the call doesn't say which entity it is about. Add entity_id to the call's data.",
    pz_critical: "Critical notifications can't be paused from here.",
    pz_auto: "automation", pz_script: "script", pz_what: "pause:",
    pz_none_any: "This one can't be paused: it names no entity and no automation or script sent it (sent by hand?).",
    sm_today: "today", sm_ok: "arrived", sm_pb: "to look at", f_problems_s: "Problems", group: "Group repeats",
    rep_open: "Show each one", rep_close: "Fold them again",
    st_ok: "Arrived", st_err: "A channel failed", st_warn: "Worth a look", st_none: "Went out on no channel",
    v_some: "a channel", v_check: "something to look at below", v_none_short: "no channel",
    v_none: "It went out on no channel", v_ok: "Arrived on {n} channels", v_ok1: "Arrived on 1 channel",
    v_partial: "Arrived on {n} channels of {of}", v_failed: "It did not arrive", v_skipped: "skipped by a rule", v_dupe: "Dropped: the same text had just gone out",
    f_critical: "Critical", f_high: "High", prio_scope: "in the whole archive (last {d} days)",
    help_t: "How to read it",
    help: "<b>Left</b>: one line per notification - ✔ arrived, <b>!</b> a channel failed or something to look at, ⊘ it went out on no channel (a pause, nobody home, a rule). <b>×N</b> = the same notification N times in a row: tap it to see each one. <b>Right</b>: the notification you tap - the scenarios in force, who was home, every channel with why it went out or not, and the pause.",
  },
  it: {
    search: "Cerca nel titolo o nel messaggio…",
    f_all: "Tutte", f_today: "Oggi",
    f_whisper: "Sussurrate", wh: "sussurrata", said: "Alexa ha detto", said_by: "{ch} ha detto",
    f_appliance: "Elettrodomestici", ap_scope: "tra le ultime {n} lette per intero: le più vecchie non vengono riconosciute",
    none: "nessuna notifica corrisponde",
    loading: "lettura dell'archivio…", recent: "notifiche più recenti", read_at: "lette alle",
    today: "Oggi", yesterday: "Ieri",
    failed: "falliti", failed_1: "fallito",
    missed: "mancati", missed_1: "mancato",
    pz_title: "Metti in pausa le notifiche su {x}", pz_all: "per tutti", pz_me: "solo per me", pz_only: "solo per",
    pz_all_tip: "Nessuno riceve notifiche su questa entità finché la pausa non finisce",
    pz_me_tip: "Smetti di riceverle tu; i canali con destinazione fissa (altoparlanti, dashboard) suonano comunque",
    pz_paused: "in pausa", pz_until: "fino alle", pz_until_resumed: "fino a quando la riprendi", pz_resume: "Riprendi",
    pz_done: "In pausa.", pz_resumed: "Ripresa.",
    pz_none: "Questa notifica non si può mettere in pausa da sola: la chiamata non dice di quale entità parla. Aggiungi entity_id ai data della chiamata.",
    pz_critical: "Le notifiche critiche non si mettono in pausa da qui.",
    pz_auto: "automazione", pz_script: "script", pz_what: "pausa su:",
    pz_none_any: "Questa notifica non si può mettere in pausa: non nomina un'entità e non l'ha mandata un'automazione o uno script (inviata a mano?).",
    sm_today: "oggi", sm_ok: "arrivate", sm_pb: "da guardare", f_problems_s: "Problemi", group: "Raggruppa ripetute",
    rep_open: "Mostrale una per una", rep_close: "Richiudi",
    st_ok: "Arrivata", st_err: "Un canale ha fallito", st_warn: "Da guardare", st_none: "Non è partita su nessun canale",
    v_some: "un canale", v_check: "c'è qualcosa da guardare qui sotto", v_none_short: "nessun canale",
    v_none: "Non è partita su nessun canale", v_ok: "Arrivata su {n} canali", v_ok1: "Arrivata su 1 canale",
    v_partial: "Arrivata su {n} canali su {of}", v_failed: "Non è arrivata", v_skipped: "saltati per una regola", v_dupe: "Scartata: lo stesso testo era appena partito",
    f_critical: "Critiche", f_high: "Alte", prio_scope: "in tutto l'archivio (ultimi {d} giorni)",
    help_t: "Come si legge",
    help: "<b>A sinistra</b>: una riga per notifica - ✔ arrivata, <b>!</b> un canale ha fallito o c'è qualcosa da guardare, ⊘ non è partita su nessun canale (una pausa, nessuno in casa, una regola). <b>×N</b> = la stessa notifica N volte di fila: toccala per vederle una per una. <b>A destra</b>: la notifica che tocchi - gli scenari in vigore, chi era in casa, ogni canale col perché è partito o no, e la pausa.",
  },
};



/* ════════════════════════════════════════════════════════════════════════
 * "Why?" - the detail of one notification in supernotify-archive-card
 *
 * Why did this notification go out (or not) on each channel, to which targets.
 * The detail comes from SuperNotify's archive: the enquire_archive action
 * (through snArchiveStore / snArchiveDetail). Channels that did not start are
 * not in the archive: their reason is rebuilt from the current configuration
 * and labelled as such; the selection trace, when archived, wins.
 * supernotify-why-card is an alias of the archive card; other cards open a
 * notification with snWhyOpen(id).
 * ════════════════════════════════════════════════════════════════════════ */
/**
 * 1.0.0: the detail cache of the archive / why cards. A transient error (timeout, lost
 * connection) was kept for good and never asked again, and the Map had no limit: a cached
 * error that is not final is dropped on the next look, and the oldest entries go past 60.
 */
function snDetailCached(cache, id) {
  const r = cache.get(id);
  if (r && !r.ok && !r.final) { cache.delete(id); return false; }
  return cache.has(id);
}
function snDetailPut(cache, id, res) {
  cache.delete(id);
  cache.set(id, res);
  while (cache.size > 60) cache.delete(cache.keys().next().value);
}

/**
 * The detail of one notification in supernotify-archive-card (and its alias supernotify-why-card):
 * why each channel went out or not. Mixed into the archive card below; a method the card has
 * itself is not replaced.
 */
const SnWhyDetail = {
  async _fetch(id) {
    try {
      const doc = await snArchiveStore.doc(this._hass, id);
      return doc ? { ok: true, n: snArchiveDetail(doc) } : { ok: false, error: this._T().gone, final: true };
    } catch (e) {
      return { ok: false, error: (e && e.message) || String(e) };
    }
  },

  // -- configuration lookups, for the channels that did not start ---------

  _deliveryRows() {
    const m = new Map();
    for (const d of snEntityRows(this._hass, "delivery")) m.set(d.name, d);
    return m;
  },

  _scenarioDeliveries(name) {
    const st = this._hass.states[`switch.supernotify_scenario_${name}`];
    return (st && st.attributes && st.attributes.delivery && typeof st.attributes.delivery === "object") ? st.attributes.delivery : {};
  },

  _personLabel(pid) {
    return snFname(this._hass, pid, String(pid).replace(/^person\./, ""));
  },

  /**
   * Label for a source in the trace's delivery_provenance: default / call /
   * scenario:<name> / recipient:<name>.
   */
  _provLabel(src, T) {
    const [kind, name] = String(src).split(/:(.*)/s);
    if (kind === "default") return T.src_default;
    if (kind === "call") return T.src_call;
    if (kind === "scenario") return `${T.src_scen} ${snScenarioName(this._hass, name)}`;
    if (kind === "recipient") return `${T.src_recipient} ${name}`;
    // 0.76.2: SuperNotify 2.13.0 per-delivery fallback
    if (kind === "fallback" && T.src_fallback) return T.src_fallback.replace("{x}", snDeliveryAlias(this._hass, name) || name);
    return String(src);
  },

  /** Which scenarios in force switch a delivery on, and which switch it off. */
  _scenarioSources(dname, scen) {
    const on = [], off = [];
    for (const s of scen) {
      const cfg = this._scenarioDeliveries(s)[dname];
      if (cfg === undefined) continue;
      if (cfg && cfg.enabled === false) off.push(s); else on.push(s);
    }
    return { on, off };
  },

  _inclusion(row) {
    const r = row && (row.a.inclusion ?? row.a.selection);
    return Array.isArray(r) ? r : r ? [r] : ["default"];
  },

  /** Best reconstruction of why a delivery never started, from the current configuration. */
  _whyNotStarted(dname, row, n, scen, T) {
    const prov = (snProvOf(n) || {})[dname];
    if (prov && (prov.disabled_by || []).length) {
      return `${T.r_off_by}: ${prov.disabled_by.map((s) => this._provLabel(s, T)).join(", ")}`;
    }
    const ov = (n.ov || {})[dname];
    if (ov && ov.en === false) return T.r_call_off;
    const tsel = n.trace && n.trace.sel;
    if (tsel) {
      const hit = (k) => Array.isArray(tsel[k]) && tsel[k].includes(dname);
      if (hit("override_disable_deliveries")) return T.r_call_off;
      if (hit("scenario_disable_deliveries")) return T.r_scen_off;
    }
    if (row && !row.on) return T.r_disabled;
    if (row && row.a.transport_enabled === false) return T.r_transport_off;
    const src = this._scenarioSources(dname, scen);
    if (src.off.length) return `${T.r_scen_off}: ${src.off.map((s) => snScenarioName(this._hass, s)).join(", ")}`;
    const inc = this._inclusion(row);
    if (!inc.includes("default") && !src.on.length && !ov) {
      if (inc.includes("scenario")) return T.r_only_scen;
      if (inc.some((x) => String(x).startsWith("fallback"))) return T.r_only_fallback;
      return T.r_only_explicit;
    }
    if (n.p && row && Array.isArray(row.a.priority) && !row.a.priority.includes(n.p)) return T.r_priority;
    return T.r_unknown;
  },

  _reasonText(code, T) {
    if (!code) return "";
    const key = String(code).toUpperCase();
    return (T.reasons && T.reasons[key]) || String(code);
  },

  _renderDetail() {
    const el = this.shadowRoot && this.shadowRoot.getElementById("det");
    if (!el) return;
    const T = this._T();
    const esc = snEsc;
    if (!this._sel) { el.innerHTML = snIconify(`<div class="empty">${T.pick}</div>`, this._config); return; }
    if (this._loading === this._sel) { el.innerHTML = snIconify(`<div class="empty">${T.loading}</div>`, this._config); return; }
    const res = this._cache.get(this._sel) || {};
    if (!res.ok) {
      const msg = esc(res.error || T.none);
      el.innerHTML = snIconify(`<div class="empty err">${msg}</div>`, this._config);
      return;
    }
    const n = res.n || {};
    const sc = n.sc || {};
    const scen = sc.sel || sc.on || [];
    const rows = this._deliveryRows();
    const tgText = (tg) => Object.entries(tg || {}).map(([cat, vals]) =>
      `${esc(T.cats[cat] || cat)}: ${vals.map((v) => esc(String(v).replace(/^(mobile_app_|person\.|media_player\.|notify\.)/, ""))).join(", ")}`).join(" · ");
    const out = [];
    const det = (open) => (open || this._config.expand ? " open" : "");

    // header: what and when
    const d = new Date((n.t || 0) * 1000);
    const when = d.toLocaleString(this._loc(), { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", hour12: snH12(this._hass) });
    const prioTxt = snT(this._config, this._hass)["prio_" + (n.p || "medium")] || n.p || "medium";
    out.push(`<div class="hd"><div class="meta">${esc(when)} · ${T.priority} ${esc(prioTxt)} · ${esc(T.outcomes[n.o] || n.o || "—")}${n.dupe && n.o !== "dupe" ? ` · ♻ ${T.dupe}` : ""}</div>
      <b class="ttl">${esc(snTitleShow(n.ti) || "—")}</b>
      ${n.m && n.m !== n.ti ? `<div class="msg">${esc(snPlainMsg(n.m))}</div>` : ""}
      ${n.sp && ![snPlainMsg(n.m || ""), n.m, n.ti].map((x) => String(x || "").trim()).includes(String(n.sp).trim()) ? `<div class="note said">🔊 ${esc(n.sp)}</div>` : ""}
      ${n.apl || (n.ctx && n.ctx.id) ? `<div class="note sentby" id="sentBy"${n.ctx && n.ctx.id ? ` title="context ${esc(n.ctx.id)}"` : ""}>…</div>` : ""}
      ${n.stt ? `<div class="note">⏱ ${esc(T.st_time)} ${esc(n.stt.ms)} ms${n.stt.slow ? ` · ${esc(T.st_slow)} ${esc(snDeliveryAlias(this._hass, n.stt.slow) || n.stt.slow)}` : ""}${n.stt.rate != null ? ` · ${Math.round(+n.stt.rate * 100)}% ${esc(T.st_rate)}` : ""}</div>` : ""}</div>`);
    // 0.79.0: a duplicate - when the original went out, and whether the same run sent both
    if (n.dupe || n.o === "dupe") out.push(`<div class="pb warn" id="dupeOf"><div class="pbt">♻ ${esc(T.dupe_no_orig)}</div></div>`);
    // 0.61.0: targets of the call that no channel took (e.g. a media_player no delivery accepts)
    if (n.ua && n.ua.length) out.push(`<div class="pb warn"><div class="pbt">⚠ ${esc(T.ua_title)}</div><div class="pbw">${esc(n.ua.join(", "))}</div><div class="pbf">${esc(T.ua_hint)}</div></div>`);
    if (n.un && n.un.length) out.push(`<div class="pb warn"><div class="pbt">⚠ ${esc(T.un_title)}</div><div class="pbw">${esc(n.un.join(" · "))}</div></div>`);

    // sort the archived channels: sent, problems (failed / missed), routine skips
    const sent = [], problems = [], skipped = [];
    for (const ch of n.dl || []) {
      if (ch.r === "ok") sent.push(ch);
      else if (ch.r === "err") problems.push(ch);
      else if (ch.r === "skip" && (!SN_ARCHIVE_ROUTINE_CODES.has(String(ch.why || "").toUpperCase())
        || (String(ch.why || "").toUpperCase() === "NO_TARGET" && ((n.ov || {})[ch.n] || +n.mi > 0)))) problems.push(ch);
      else skipped.push(ch);
    }
    const seen = new Set((n.dl || []).map((ch) => ch.n));
    const notStarted = [...rows.keys()].filter((k) => !seen.has(k) && !/^default_/i.test(k)).sort();
    const nameOf = (k) => { const al = snDeliveryAlias(this._hass, k); return al || k; };

    // the path in four steps
    const ovNames = Object.entries(n.ov || {}).filter(([, ov]) => ov && ov.en !== false).map(([k]) => nameOf(k));
    const callTxt = ovNames.length ? `${T.call_named} ${ovNames.join(", ")}` : T.call_auto;
    const scenTxt = scen.length ? scen.map((x) => snScenarioName(this._hass, x)).join(", ") : T.no_scenarios;
    const scenMore = [["ap", T.applied], ["rq", T.required], ["cs", T.constrain]]
      .filter(([k]) => (sc[k] || []).length).map(([k, l]) => `${l}: ${sc[k].map((x) => snScenarioName(this._hass, x)).join(", ")}`);
    const home = n.occ ? (n.occ.home || []).map((pid) => this._personLabel(pid)) : null;
    const away = n.occ ? (n.occ.away || []).map((pid) => this._personLabel(pid)) : [];
    const peopleTxt = home === null ? "—" : home.length ? `${T.home}: ${home.join(", ")}` : T.nobody;
    const chTxt = [`<b class="c-ok">${sent.length}</b> ${snW(T, "ch_sent", sent.length)}`,
      problems.length ? `<b class="c-pb">${problems.length}</b> ${T.ch_problems}` : "",
      skipped.length ? `<span style="opacity:.8">${snPl(T, "ch_skipped", skipped.length)}</span>` : ""].filter(Boolean).map((x) => `<div>${x}</div>`).join("");
    const step = (i, label, body, more) => `<div class="step"><div class="sk">${i} · ${label}</div><div class="sb">${body}</div>${more ? `<div class="sm">${more}</div>` : ""}</div>`;
    out.push(`<div class="path">
      ${step(1, T.step_call, esc(callTxt), n.trace ? esc(T.call_debug) : "")}
      ${step(2, T.step_scen, esc(scenTxt), esc(scenMore.join(" · ")))}
      ${step(3, T.step_people, esc(peopleTxt), away.length ? `${T.away}: ${esc(away.join(", "))}` : "")}
      ${step(4, T.step_ch, chTxt, "")}</div>`);

    // one channel, the same row everywhere
    const chRow = (ch, cls) => {
      const row = rows.get(ch.n);
      const alias = snDeliveryAlias(this._hass, ch.n);
      const src = this._scenarioSources(ch.n, scen);
      const ov = (n.ov || {})[ch.n];
      const prov = (snProvOf(n) || {})[ch.n];
      let by = [], offBy = [];
      if (prov) {
        by = (prov.enabled_by || []).map((x) => this._provLabel(x, T));
        const dis = (prov.disabled_by || []).map(String);
        src.off = dis.filter((x) => /^scenario:/.test(x)).map((x) => x.replace(/^scenario:/, ""));
        offBy = dis.filter((x) => !/^scenario:/.test(x)).map((x) => this._provLabel(x, T));
      } else {
        if (this._inclusion(row).includes("default")) by.push(T.src_default);
        if (src.on.length) by.push(`${T.src_scen} ${src.on.map((x) => snScenarioName(this._hass, x)).join(", ")}`);
        if (ov && ov.en) by.push(T.src_call);
      }
      const icon = { ok: "✔", skip: "⊘", supp: "⊘", err: "✖" }[ch.r] || "?";
      let why = "";
      if (ch.r === "ok") why = T.st_ok + (ch.calls ? ` (${snPl(T, "calls", ch.calls)})` : "");
      else if (ch.r === "err") why = `${T.st_err}${ch.err ? ": " + esc(ch.err.join(" / ")) : ""}`;
      else why = `${esc(this._reasonText(ch.why, T))}${ch.tr && String(ch.why || "").toUpperCase() === "NO_TARGET" ? ` (${T.target_required} ${esc(ch.tr)})` : ""}`;
      const tg = ch.tg ? tgText(ch.tg) : "";
      const meta = [by.length ? `${T.started_by}: ${esc(by.join(" · "))}` : "",
        src.off.length ? `${T.scen_would_off}: ${esc(src.off.map((x) => snScenarioName(this._hass, x)).join(", "))}` : "",
        offBy.length ? `${T.r_off_by}: ${esc(offBy.join(", "))}` : ""].filter(Boolean);
      return `<div class="ch ${cls || ""}"><div class="r1"><span class="st ${ch.r}">${icon}</span>
        <span class="nm">${esc(alias || ch.n)}</span>${alias && !snSame(alias, ch.n) ? `<span class="al tech">${esc(ch.n)}</span>` : ""}</div>
        <div class="why">${why}${tg ? ` · ${tg}` : ""}</div>
        ${meta.length ? `<div class="src">${meta.join("<br>")}</div>` : ""}
        ${ov && ov.tg && tgText(ov.tg) !== tg ? `<div class="src">📝 ${T.call_targets}: ${tgText(ov.tg)}</div>` : ""}
      </div>`;
    };

    // problems first, each with what it means and what to do
    for (const ch of problems) {
      const failed = ch.r === "err";
      const code = failed ? "ERROR" : String(ch.why || "").toUpperCase();
      const fix = (T.fix || {})[code];
      out.push(`<div class="pb ${failed ? "crit" : "warn"}"><div class="pbt">${failed ? "✖" : "⚠"} ${esc(nameOf(ch.n))}: ${failed ? T.pb_failed : T.pb_missed}</div>
        <div class="pbw">${failed ? esc((ch.err || []).join(" / ") || T.st_err) : esc(this._reasonText(ch.why, T))}${ch.tr && code === "NO_TARGET" ? ` (${T.target_required} ${esc(ch.tr)})` : ""}</div>
        ${fix ? `<div class="pbf">${esc(fix).replace(/`([^`]+)`/g, "<code>$1</code>")}</div>` : ""}</div>`);
    }

    // what went out
    if (sent.length) out.push(sent.map((ch) => chRow(ch, "")).join(""));
    if (!(n.dl || []).length) out.push(`<div class="note">${T.no_channels}</div>`);

    // routine skips and channels never involved, folded
    if (skipped.length) {
      const whyCount = {};
      for (const ch of skipped) { const w = this._reasonText(ch.why, T) || T.st_skip; whyCount[w] = (whyCount[w] || 0) + 1; }
      const whySum = Object.entries(whyCount).sort((a, b) => b[1] - a[1]).map(([w, c]) => skipped.length > 1 && Object.keys(whyCount).length > 1 ? `${w} ${c}` : w).join(", ");
      out.push(`<details class="fold"${det(false)}><summary>${snPl(T, "grp_skipped", skipped.length)} · ${esc(whySum)}</summary>${skipped.map((ch) => chRow(ch, "quiet")).join("")}</details>`);
    }
    if (notStarted.length) {
      out.push(`<details class="fold"${det(false)}><summary>${snPl(T, "grp_not", notStarted.length)}</summary>${notStarted.map((k) => {
        const alias = snDeliveryAlias(this._hass, k);
        return `<div class="ch not"><div class="r1"><span class="st">·</span><span class="nm">${esc(alias || k)}</span>${alias && !snSame(alias, k) ? `<span class="al tech">${esc(k)}</span>` : ""}</div>
          <div class="why">${esc(this._whyNotStarted(k, rows.get(k), n, scen, T))}</div></div>`;
      }).join("")}<div class="note">${snProvOf(n) || n.trace ? T.from_trace : T.from_config}</div></details>`);
    }

    // full trace - only with debug: true, and `prov` alone is not a trace
    const hasTrace = n.trace && (Object.keys(n.trace.sel || {}).length || Object.keys(n.trace.res || {}).length);
    if (hasTrace) {
      const tr = [];
      for (const [stage, list] of Object.entries(n.trace.sel || {})) {
        tr.push(`<div class="stg"><span>${esc(stage)}</span><span>${esc((list || []).join(", ") || "—")}</span></div>`);
      }
      for (const [dname, chain] of Object.entries(n.trace.res || {})) {
        tr.push(`<div class="note"><b>${esc(dname)}</b></div>`);
        for (const [stage, val] of chain) {
          tr.push(`<div class="stg"><span>${esc(stage)}</span><span>${typeof val === "object" ? tgText(val) || "∅" : esc(val)}</span></div>`);
        }
      }
      out.push(`<details class="fold"${det(false)}><summary>${T.trace_title}</summary><div class="trace">${tr.join("")}</div></details>`);
    } else {
      out.push(`<div class="note">ℹ️ ${T.no_trace}</div>`);
    }
    el.innerHTML = snIconify(out.join(""), this._config);
    if (n.apl || (n.ctx && n.ctx.id)) this._sentBy(n);
    if (n.dupe || n.o === "dupe") this._dupeOf(n);
  },

  /**
   * 0.79.0: the notification a duplicate repeats - the newest one before it in the list with the
   * same title and text, sent within the two minutes SuperNotify keeps texts for. Same context id
   * = the same automation/script run called SuperNotify twice.
   */
  async _dupeOf(n) {
    const T = this._T();
    const esc = snEsc;
    const idx = this._index();
    const items = (idx && idx.items) || [];
    const norm = (x) => String(x || "").trim();
    const self = (r) => r.fid === n.id || r.id === n.id || String(n.id || "").startsWith(String(r.id)); // the index keeps 8 characters
    const orig = items.filter((r) => !self(r) && r.o !== "dupe" && r.t <= n.t && n.t - r.t <= 130
      && norm(r.ti) === norm(n.ti) && (!r.m || !n.m || norm(snPlainMsg(r.m)).slice(0, 60) === norm(snPlainMsg(n.m)).slice(0, 60)))
      .sort((a, b) => b.t - a.t)[0];
    const put = (html) => { const el = this.shadowRoot && this.shadowRoot.getElementById("dupeOf"); if (el && this._sel && String(n.id || "").startsWith(String(this._sel))) el.innerHTML = snIconify(html, this._config); };
    if (!orig) return;
    const at = new Date(orig.t * 1000).toLocaleTimeString(this._loc(), { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: snH12(this._hass) });
    const head = `<div class="pbt">♻ ${esc(T.dupe_of.replace("{s}", Math.max(0, Math.round(n.t - orig.t))).replace("{t}", at))}</div>`;
    const link = `<div class="pbf"><a href="#" id="dupeLink">${esc(T.dupe_open)} ›</a></div>`;
    put(head + link);
    const wire = () => { const a = this.shadowRoot && this.shadowRoot.getElementById("dupeLink"); if (a) a.onclick = (e) => { e.preventDefault(); this._select(orig.id); }; };
    wire();
    // same run? compare the contexts (the original's detail is read once and kept)
    if (!(n.ctx && n.ctx.id)) return;
    if (!snDetailCached(this._cache, orig.id)) snDetailPut(this._cache, orig.id, await this._fetch(orig.id));
    const o = (this._cache.get(orig.id) || {}).n || {};
    if (!(o.ctx && o.ctx.id === n.ctx.id)) return;
    let who = "";
    const res = await this._sentBy(n).catch(() => null);
    if (res && res.kind !== "person") who = `${res.kind === "automation" ? T.sent_auto : T.sent_script} «${res.name}»`;
    put(head + `<div class="pbw">${esc(who ? T.dupe_same_run.replace("{a}", who) : T.dupe_same_run_anon)}</div>` + link);
    wire();
  },

  async _sentBy(n) {
    // 0.61.0: who sent it - the automation or script whose run carries the notification's context
    // (logbook), else the person of the user that made the call
    const T = this._T();
    const put = (html) => { const el = this.shadowRoot && this.shadowRoot.getElementById("sentBy"); if (el) el.innerHTML = snIconify(html, this._config); };
    const esc = snEsc;
    if (n.apl) {
      // 0.44.0: Appliance Autonotify calls SuperNotify from the appliance's state change - no
      // automation or person in the context, the tag says which appliance it is
      const show = () => put(`📨 ${esc(T.sent_by)} ${esc(snAppliances.label(n.apl))}`);
      show();
      if (!snAppliances.names) await snAppliances.load(this._hass).then(show);
      return;
    }
    let res = null;
    // the logbook entries, read once per notification (SN_SENDERS, shared with the pause panel); [] when the
    // logbook is not available to this user: then the person below
    const ev = await snSenderEvents(this._hass, { id: n.id, created: new Date((n.t || 0) * 1000).toISOString(), original_context: n.ctx });
    const hit = ev.find((e) => e.context_id === n.ctx.id) || ev[0];
    if (hit) res = { kind: hit.entity_id.split(".")[0], id: hit.entity_id, name: hit.name || hit.entity_id };
    if (!res && n.ctx.user_id) {
      const pid = snPersonOfUser(this._hass, n.ctx.user_id);
      if (pid) res = { kind: "person", id: pid, name: snFname(this._hass, pid, pid) };
    }
    if (!res) { put(`📨 ${esc(T.sent_unknown)}`); return null; }
    const what = res.kind === "automation" ? T.sent_auto : res.kind === "script" ? T.sent_script : T.sent_person;
    put(`📨 ${esc(T.sent_by)} ${esc(what)} <a href="#" id="sentLink">${esc(res.name)}</a>`);
    const a = this.shadowRoot.getElementById("sentLink");
    if (a) a.onclick = (e) => { e.preventDefault(); this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: res.id }, bubbles: true, composed: true })); };
    return res;
  },
};

Object.assign(SupernotifyArchiveCard.prototype, Object.fromEntries(
  Object.entries(SnWhyDetail).filter(([k]) => !(k in SupernotifyArchiveCard.prototype))));

/**
 * supernotify-why-card, kept as an alias (0.85.0): the same card as supernotify-archive-card,
 * so a dashboard configured with the old card keeps working - in a narrow column it shows the
 * list on top and the detail under it, as the why card did. Same editor and version as the archive.
 */
class SupernotifyWhyAliasCard extends SupernotifyArchiveCard {}

customElements.define("supernotify-archive-card", SupernotifyArchiveCard);
customElements.define("supernotify-why-card", SupernotifyWhyAliasCard);

window.customCards.push({
  type: "supernotify-archive-card",
  // 0.92.0 (perf): no live preview in HA's card picker - it read the whole archive (about 35 calls,
  // ~700 elements) every time the picker opened; the picker shows the description instead
  preview: false,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/archive.md",
  name: "SuperNotify Archive Card",
  description: "Notification history and why each one went out, or not: list on the left, the full detail (scenarios, presence, every channel, pause) on the right. Replaces the Why? card, which stays as an alias.",
});

const SN_WHY_STRINGS = {
  en: {
    pick: "Pick a notification to see why it went where it went.",
    loading: "loading…", none: "no notification",
    gone: "this notification is no longer in the archive",
    priority: "priority", dupe: "duplicate",
    outcomes: { success: "delivered", partial_delivery: "partly delivered", dupe: "duplicate", failed: "failed", error: "failed",
      fallback_delivery: "delivered by the fallback channel", no_delivery: "not delivered" },
    step_call: "Call", step_scen: "Scenarios", step_people: "People", step_ch: "Channels",
    call_auto: "no channel named: normal routing", call_named: "named in the call:", call_debug: "with debug",
    nobody: "nobody home", ch_sent: "sent", ch_problems: "to look at", ch_skipped: "skipped",
    pb_failed: "failed", pb_missed: "asked for but not sent",
    grp_skipped: "skipped", grp_not: "not involved", trace_title: "Full selection trace",
    fix: { NO_TARGET: "No recipient has an address for this channel: add one to a recipient, give the channel fixed targets, or leave it out of this call.",
      ERROR: "The integration behind this channel answered with an error: check its own log entry.",
      NO_ACTION: "The channel has no action to call: set `action:` on the delivery.",
      INVALID_ACTION_DATA: "The data passed to the action was rejected: check the `data:` of the call or of the delivery." },
    no_scenarios: "no scenario in force",
    applied: "forced by the call", required: "required by the call", constrain: "limited by the call to",
    home: "home", away: "away",
    no_channels: "no channel was selected",
    st_ok: "delivered", st_err: "failed", st_skip: "skipped", calls: "calls", calls_1: "call",
    target_required: "target required:", started_by: "selected by", scen_would_off: "switched off by (overruled)",
    src_default: "always on (default)", src_fallback: "fallback for {x}", src_scen: "scenario", src_call: "the call itself",
    src_recipient: "recipient", r_off_by: "switched off by",
    call_targets: "targets in the call",
    cats: { entity_id: "entities", mobile_app_id: "devices", person_id: "people", email: "email", phone: "phone", device_id: "devices" },
    r_call_off: "excluded by the call", r_scen_off: "switched off by a scenario in force",
    r_disabled: "switched off", r_transport_off: "its transport is off",
    r_only_scen: "starts only when a scenario turns it on", r_only_fallback: "only a fallback",
    r_only_explicit: "starts only when asked for by name", r_priority: "not for this priority",
    r_unknown: "not reconstructable without the trace",
    from_config: "Reasons for channels that did not start are reconstructed from the configuration as it is NOW, not as it was then.",
    from_trace: "Reasons come from the selection trace archived with the notification.",
    st_time: "took", st_slow: "slowest", st_rate: "of the channels succeeded",
    ua_title: "Targets no channel took", ua_hint: "They were in the call, but no selected channel accepts this kind of target.",
    dupe_of: "Duplicate: the same text went out {s} s earlier, at {t}. SuperNotify drops an identical text for two minutes.",
    dupe_open: "Open the original", dupe_same_run: "Both come from the same run of {a}: it calls SuperNotify twice with the same text. One call is enough - SuperNotify picks the speakers itself.",
    dupe_same_run_anon: "Both come from the same run (same context): whatever sent it calls SuperNotify twice with the same text.",
    dupe_no_orig: "Duplicate of a notification sent shortly before (not in the list).",
    un_title: "Names that do not exist", sent_by: "Sent by", sent_auto: "automation", sent_script: "script",
    sent_person: "", sent_unknown: "sender not known (no automation or person in its context)",
    no_trace: "The full selection trace is only recorded when the notify call has debug: true, and archived when the archive diagnostics include it.",
    reasons: { NO_TARGET: "no usable target", DUPE: "duplicate", PRIORITY: "not for this priority",
      SNOOZE: "snoozed", SNOOZED: "snoozed", DELIVERY_CONDITION: "delivery condition false", OCCUPANCY: "presence rule", ERROR: "error",
      DELIVERY_DISABLED: "switched off", SCENARIO: "scenario", TRANSPORT_DISABLED: "its transport is off",
      NO_SCENARIO: "a required scenario is not in force", NO_ACTION: "no action to call",
      INVALID_ACTION_DATA: "invalid action data", UNKNOWN: "unknown reason" },
  },
  it: {
    pick: "Scegli una notifica per vedere perché è andata dove è andata.",
    loading: "carico…", none: "nessuna notifica",
    gone: "questa notifica non è più nell'archivio",
    priority: "priorità", dupe: "doppione",
    outcomes: { success: "consegnata", partial_delivery: "consegnata in parte", dupe: "doppione", failed: "fallita", error: "fallita",
      fallback_delivery: "consegnata dal canale di riserva", no_delivery: "non consegnata" },
    step_call: "Chiamata", step_scen: "Scenari", step_people: "Persone", step_ch: "Canali",
    call_auto: "nessun canale scelto: instradamento normale", call_named: "canali chiesti:", call_debug: "con debug",
    nobody: "nessuno in casa", ch_sent: "partiti", ch_sent_1: "partito", ch_problems: "da guardare", ch_skipped: "saltati", ch_skipped_1: "saltato",
    pb_failed: "fallito", pb_missed: "chiesto ma non partito",
    grp_skipped: "saltati", grp_skipped_1: "saltato", grp_not: "non coinvolti", grp_not_1: "non coinvolto", trace_title: "Trace di selezione completo",
    fix: { NO_TARGET: "Nessun destinatario ha un indirizzo per questo canale: aggiungilo a un destinatario, dai al canale dei target fissi, oppure toglilo da questa chiamata.",
      ERROR: "L'integrazione dietro questo canale ha risposto con un errore: guarda la sua voce nel log.",
      NO_ACTION: "Il canale non ha un'azione da chiamare: imposta `action:` nella delivery.",
      INVALID_ACTION_DATA: "I dati passati all'azione sono stati rifiutati: controlla il `data:` della chiamata o della delivery." },
    no_scenarios: "nessuno scenario in vigore",
    applied: "forzati dalla chiamata", required: "richiesti dalla chiamata", constrain: "limitati dalla chiamata a",
    home: "in casa", away: "fuori",
    no_channels: "nessun canale selezionato",
    st_ok: "consegnata", st_err: "fallita", st_skip: "saltata", calls: "chiamate", calls_1: "chiamata",
    target_required: "target richiesto:", started_by: "scelto da", scen_would_off: "spento da (ma ha perso)",
    src_default: "sempre attivo (default)", src_fallback: "riserva di {x}", src_scen: "scenario", src_call: "la chiamata stessa",
    src_recipient: "destinatario", r_off_by: "spento da",
    call_targets: "target nella chiamata",
    cats: { entity_id: "entità", mobile_app_id: "dispositivi", person_id: "persone", email: "email", phone: "telefono", device_id: "dispositivi" },
    r_call_off: "escluso dalla chiamata", r_scen_off: "spento da uno scenario in vigore",
    r_disabled: "spento", r_transport_off: "il suo transport è spento",
    r_only_scen: "parte solo se uno scenario lo accende", r_only_fallback: "è solo un canale di riserva",
    r_only_explicit: "parte solo se chiesto per nome", r_priority: "non per questa priorità",
    r_unknown: "non ricostruibile senza il trace",
    from_config: "I motivi dei canali non partiti sono ricostruiti dalla configurazione di ADESSO, non da quella di allora.",
    from_trace: "I motivi vengono dal trace di selezione archiviato con la notifica.",
    st_time: "durata", st_slow: "più lento", st_rate: "dei canali riusciti",
    ua_title: "Destinatari che nessun canale ha preso", ua_hint: "Erano nella chiamata, ma nessun canale scelto accetta questo tipo di destinatario.",
    dupe_of: "Doppione: lo stesso testo è partito {s} s prima, alle {t}. SuperNotify scarta un testo uguale per due minuti.",
    dupe_open: "Apri l'originale", dupe_same_run: "Arrivano tutte e due dalla stessa esecuzione di {a}: chiama SuperNotify due volte con lo stesso testo. Basta una chiamata: gli altoparlanti li sceglie SuperNotify.",
    dupe_same_run_anon: "Arrivano tutte e due dalla stessa esecuzione (stesso contesto): chi l'ha inviata chiama SuperNotify due volte con lo stesso testo.",
    dupe_no_orig: "Doppione di una notifica partita poco prima (non è nell'elenco).",
    un_title: "Nomi che non esistono", sent_by: "Inviata da", sent_auto: "automazione", sent_script: "script",
    sent_person: "", sent_unknown: "mittente non noto (nessuna automazione o persona nel suo contesto)",
    no_trace: "Il trace completo viene registrato solo se la chiamata ha debug: true, e archiviato se la diagnostica dell'archivio lo include.",
    reasons: { NO_TARGET: "nessun destinatario utilizzabile", DUPE: "doppione", PRIORITY: "non per questa priorità",
      SNOOZE: "in pausa", SNOOZED: "in pausa", DELIVERY_CONDITION: "condizione del canale falsa", OCCUPANCY: "regola di presenza", ERROR: "errore",
      DELIVERY_DISABLED: "spento", SCENARIO: "scenario", TRANSPORT_DISABLED: "il suo transport è spento",
      NO_SCENARIO: "manca uno scenario richiesto", NO_ACTION: "nessuna azione da chiamare",
      INVALID_ACTION_DATA: "dati dell'azione non validi", UNKNOWN: "motivo sconosciuto" },
  },
};

/* ════════════════════════════════════════════════════════════════════════
 * supernotify-tools-card — maintenance and enquiries (0.62.0)
 * The buttons a SuperNotify dashboard usually builds out of mushroom cards,
 * with the result shown in the card: cleanup counts, what an override reset
 * put back, and every enquire_* answer as a readable tree (Copy JSON).
 * ════════════════════════════════════════════════════════════════════════ */

const SN_TOOLS_ENQ = [
  ["enquire_configuration", "q_config"], ["enquire_scenarios", "q_scen"], ["enquire_active_scenarios", "q_active"],
  ["enquire_deliveries_by_scenario", "q_by_scen"], ["enquire_implicit_deliveries", "q_implicit"],
  ["enquire_recipients", "q_recipients"], ["enquire_occupancy", "q_occupancy"], ["enquire_snoozes", "q_snoozes"],
  ["enquire_last_notification", "q_last"],
];

const SN_TOOLS_STRINGS = {
  en: {
    maint: "Maintenance", enq: "Ask SuperNotify", refresh: "Publish every entity again", refresh_btn: "Refresh", resume_btn: "Resume", refreshed: "Entities published again.",
    resume_all: "Resume every pause", cleared_n: "pauses resumed", purge_arch: "Clean the archive", purge_media: "Clean the pictures",
    older: "older than", days: "days", purge_btn: "Clean", confirm: "Tap again to confirm", purged: "deleted", remaining: "left",
    reset: "Undo the changes made by hand", reset_btn: "Reset", reset_none: "Nothing to reset: everything is as configured.",
    reset_done: "Back to the configuration:", k_all: "everything", k_scenario: "scenarios", k_delivery: "channels",
    k_recipient: "people", k_transport: "transports",
    q_config: "Configuration", q_scen: "Scenarios", q_active: "Active scenarios", q_by_scen: "Channels by scenario",
    q_implicit: "Default channels", q_recipients: "Recipients", q_occupancy: "Who is home", q_snoozes: "Pauses",
    q_last: "Last notification", copy: "Copy JSON", copied: "Copied", close: "Close", empty: "(empty)",
    err: "SuperNotify answered with an error:",
    settings: "Integration settings", running: "working…", more: "more",
  },
  it: {
    maint: "Manutenzione", enq: "Chiedi a SuperNotify", refresh: "Ripubblica tutte le entità", refresh_btn: "Aggiorna", resume_btn: "Riprendi", refreshed: "Entità ripubblicate.",
    resume_all: "Riprendi tutte le pause", cleared_n: "pause riprese", purge_arch: "Pulisci l'archivio", purge_media: "Pulisci le foto",
    older: "più vecchie di", days: "giorni", purge_btn: "Pulisci", confirm: "Tocca ancora per confermare", purged: "cancellati", remaining: "rimasti",
    reset: "Annulla le modifiche fatte a mano", reset_btn: "Ripristina", reset_none: "Niente da ripristinare: è tutto come da configurazione.",
    reset_done: "Tornati alla configurazione:", k_all: "tutto", k_scenario: "scenari", k_delivery: "canali",
    k_recipient: "persone", k_transport: "transport",
    q_config: "Configurazione", q_scen: "Scenari", q_active: "Scenari attivi", q_by_scen: "Canali per scenario",
    q_implicit: "Canali predefiniti", q_recipients: "Destinatari", q_occupancy: "Chi è in casa", q_snoozes: "Pause",
    q_last: "Ultima notifica", copy: "Copia JSON", copied: "Copiato", close: "Chiudi", empty: "(vuoto)",
    err: "SuperNotify ha risposto con un errore:",
    settings: "Impostazioni dell'integrazione", running: "in corso…", more: "altri",
  },
};

class SupernotifyToolsCard extends SnCard {
  static getConfigForm() {
    return snForm("tools");
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    this._config = { style: "supernotify", archive_days: 30, media_days: 7, ...(config || {}) };
    this._rendered = false;
  }

  static snTracked = false;

  _onHass(hass, fresh) {
    if (fresh) this._render();
  }

  getCardSize() {
    return 6;
  }

  _T() {
    return SN_TOOLS_STRINGS[snLang(this._config, this._hass)] || SN_TOOLS_STRINGS.en;
  }

  async _call(service, data, withResponse = true) {
    const msg = { type: "call_service", domain: "supernotify", service, service_data: data || {} };
    if (withResponse) msg.return_response = true;
    const r = await snWS(this._hass, msg, 30000); // 1.0.0: with a timeout
    return withResponse ? (r && r.response) : r;
  }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    const T = this._T();
    const c = this._config;
    const esc = snEsc;
    // 1.4.0: each user sees what they may do (snAccess); a line says what is for administrators
    const acc = snAccess(this._hass);
    const S = snT(c, this._hass);
    const enq = SN_TOOLS_ENQ.filter(([svc]) => acc.admin || !SN_ADMIN_ACTIONS.has(svc));
    this.shadowRoot.innerHTML = snIconify(`
      <style>
        :host { display: block; }
        ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
        .adm { font-size: 12.5px; color: ${p.muted}; margin-top: 10px; }
        .sec { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; font-weight: 800; color: ${p.muted}; margin: 14px 0 8px; }
        .sec:first-of-type { margin-top: 0; }
        .row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 0; position: relative; }
        .row + .row::before { content: ""; position: absolute; left: 0; right: 0; top: 0; border-top: 1px solid ${p.line}; }
        .lbl { flex: 1 1 180px; font-size: 14px; font-weight: 600; }
        .lbl small { display: block; font-weight: 400; color: ${p.muted}; font-size: 12px; }
        button { font: inherit; cursor: pointer; }
        .b { border: 1.5px solid ${p.line}; background: ${p.soft}; color: ${p.brandD}; border-radius: 999px;
             padding: 6px 14px; font-size: 13px; font-weight: 700; min-height: 34px; }
        .b.arm { background: ${p.crit}; border-color: ${p.crit}; color: #fff; }
        .b:disabled { opacity: .6; cursor: default; }
        input[type=number], select { font: inherit; font-size: 13px; padding: 6px 8px; border-radius: 8px; border: 1.5px solid ${p.line};
             background: ${p.panel}; color: ${p.ink}; }
        input[type=number] { width: 64px; }
        .res { font-size: 12.5px; color: ${p.muted}; flex-basis: 100%; }
        .res.ok { color: ${p.ok}; } .res.err { color: ${p.crit}; }
        .qs { display: flex; flex-wrap: wrap; gap: 6px; }
        .q.on { background: ${p.brand}; border-color: ${p.brand}; color: ${p.onBrand}; }
        .b.vau { background: ${p.brand}; border-color: ${p.brand}; color: ${p.onBrand}; }
        .out { margin-top: 10px; border: 1.5px solid ${p.line}; border-radius: 12px; padding: 10px 12px; }
        .oh { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
        .oh b { flex: 1; font-size: 14px; }
        .tree { font-size: 12.5px; line-height: 1.5; overflow-wrap: anywhere; max-height: 420px; overflow: auto; }
        .tree details { margin-left: 2px; } .tree summary { cursor: pointer; }
        .tree .k { color: ${p.brandD}; font-weight: 700; } .tree .v { color: ${p.ink}; } .tree .n { color: ${p.muted}; }
        .tree .kids { margin-left: 14px; border-left: 1px solid ${p.line}; padding-left: 8px; }
        .lnk { display: inline-block; margin-top: 12px; color: ${p.brandD}; font-size: 13px; font-weight: 700; text-decoration: none; }
        .ver { text-align: right; font-size: 10px; color: ${p.muted}; margin-top: 8px; }
      </style>
      <ha-card>
        ${snIntro(c, this._dark)}
        <div class="sec">${esc(T.maint)}</div>
        <div class="row"><span class="lbl">🔄 ${esc(T.refresh)}</span><button class="b" id="refresh">${esc(T.refresh_btn)}</button><div class="res" id="r_refresh"></div></div>
        ${acc.resume_all ? `<div class="row"><span class="lbl">😴 ${esc(T.resume_all)}</span><button class="b" id="clear">${esc(T.resume_btn)}</button><div class="res" id="r_clear"></div></div>` : ""}
        ${acc.purge ? `<div class="row"><span class="lbl">🗂 ${esc(T.purge_arch)}<small>${esc(T.older)} <input type="number" style="width:64px" id="dArch" min="1" value="${esc(c.archive_days)}"> ${esc(T.days)}</small></span>
          <button class="b" id="purgeArch">${esc(T.purge_btn)}</button><div class="res" id="r_purgeArch"></div></div>
        <div class="row"><span class="lbl">🖼️ ${esc(T.purge_media)}<small>${esc(T.older)} <input type="number" style="width:64px" id="dMedia" min="1" value="${esc(c.media_days)}"> ${esc(T.days)}</small></span>
          <button class="b" id="purgeMedia">${esc(T.purge_btn)}</button><div class="res" id="r_purgeMedia"></div></div>` : ""}
        ${acc.reset ? `<div class="row"><span class="lbl">↩ ${esc(T.reset)}${acc.reset === "action" ? `<small><select id="kind" aria-label="${esc(T.reset)}">
            ${["", "scenario", "delivery", "recipient", "transport"].map((k) => `<option value="${k}">${esc(T["k_" + (k || "all")])}</option>`).join("")}</select></small>` : ""}</span>
          <button class="b" id="reset">${esc(T.reset_btn)}</button><div class="res" id="r_reset"></div></div>` : ""}
        ${snRealAdmin(this._hass) ? `<div class="row"><span class="lbl">👤 ${esc(S.vau_title)}<small>${esc(S.vau_hint)}</small></span>
          <button class="b${snVau.on() ? " vau" : ""}" id="vau" aria-pressed="${snVau.on()}">${esc(snVau.on() ? S.vau_off : S.vau_on)}</button></div>` : ""}
        <div class="sec">${esc(T.enq)}</div>
        <div class="qs">${enq.map(([svc, key]) => `<button class="b q" data-q="${svc}">${esc(T[key])}</button>`).join("")}</div>
        <div id="out"></div>
        ${acc.admin ? "" : `<div class="adm">🔒 ${esc(snT(c, this._hass).adm_tools)}</div>`}
        ${acc.admin ? `<a class="lnk" href="/config/integrations/integration/supernotify">⚙️ ${esc(T.settings)} ›</a>` : ""}
        ${snVer(c, "tools", p)}
      </ha-card>`, c);
    const $ = (id) => this.shadowRoot.getElementById(id);
    const say = (id, text, cls) => { const el = $("r_" + id); if (el) { el.className = "res " + (cls || ""); el.textContent = text; } };
    const errText = (e) => (e && (e.message || e.code)) || String(e);
    // destructive buttons: first tap arms (red, "tap again"), second runs; disarms after 4 s
    const armed = (btn, run) => {
      btn.onclick = async () => {
        if (!btn.classList.contains("arm")) {
          btn.classList.add("arm"); btn.dataset.txt = btn.textContent; btn.textContent = T.confirm;
          clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove("arm"); btn.textContent = btn.dataset.txt; }, 4000);
          return;
        }
        clearTimeout(btn._t); btn.classList.remove("arm"); btn.textContent = btn.dataset.txt;
        btn.disabled = true;
        try { await run(); } finally { btn.disabled = false; }
      };
    };
    // 0.5.0: view as user - a real administrator only; every card draws again (this one too)
    if ($("vau")) $("vau").onclick = () => snVau.set(!snVau.on());
    $("refresh").onclick = async () => {
      say("refresh", T.running);
      try { await this._call("refresh_entities", {}, false); say("refresh", "✔ " + T.refreshed, "ok"); } catch (e) { say("refresh", "✖ " + errText(e), "err"); }
    };
    if ($("clear")) $("clear").onclick = async () => {
      say("clear", T.running);
      try { const n = await snResumeAll(this._hass); say("clear", `✔ ${n} ${T.cleared_n}`, "ok"); snEnquireBust(300); }
      catch (e) { say("clear", "✖ " + errText(e), "err"); }
    };
    const purge = (id, svc, input) => async () => {
      const days = Math.max(1, +$(input).value || 1);
      say(id, T.running);
      try {
        const r = await this._call(svc, { days });
        say(id, `✔ ${(r && r.purged) || 0} ${T.purged} · ${(r && r.remaining) != null ? r.remaining : "?"} ${T.remaining}`, "ok");
        if (svc === "purge_archive") snArchiveStore.poke(this._hass);
      } catch (e) { say(id, "✖ " + errText(e), "err"); }
    };
    if ($("purgeArch")) armed($("purgeArch"), purge("purgeArch", "purge_archive", "dArch"));
    if ($("purgeMedia")) armed($("purgeMedia"), purge("purgeMedia", "purge_media", "dMedia"));
    if ($("reset")) armed($("reset"), async () => {
      const kind = $("kind") ? $("kind").value : "";
      say("reset", T.running);
      try {
        const r = await snResetOverrides(this._hass, kind);
        // 1.4.0: through the button (not an administrator) there is no list of what was put back
        if (r === null) { say("reset", `✔ ${T.reset_done} ${T.k_all}`, "ok"); snEnquireBust(300); return; }
        const done = Object.entries((r && r.reset) || {}).filter(([, v]) => Array.isArray(v) && v.length);
        say("reset", done.length ? `✔ ${T.reset_done} ${done.map(([k, v]) => `${T["k_" + k] || k}: ${v.join(", ")}`).join(" · ")}` : "✔ " + T.reset_none, "ok");
        snEnquireBust(300);
      } catch (e) { say("reset", "✖ " + errText(e), "err"); }
    });
    this.shadowRoot.querySelectorAll(".q").forEach((b) => {
      b.onclick = () => this._ask(b.dataset.q);
    });
  }

  async _ask(svc) {
    const T = this._T();
    const out = this.shadowRoot.getElementById("out");
    const esc = snEsc;
    this.shadowRoot.querySelectorAll(".q").forEach((b) => b.classList.toggle("on", b.dataset.q === svc));
    const title = T[(SN_TOOLS_ENQ.find(([s]) => s === svc) || [])[1]] || svc;
    out.innerHTML = `<div class="out"><div class="oh"><b>${esc(title)}</b></div><div class="res">${esc(T.running)}</div></div>`;
    let data, err;
    try { data = await this._call(svc); } catch (e) { err = e; }
    if (err) {
      const m = String((err && (err.message || err.code)) || err);
      out.innerHTML = `<div class="out"><div class="oh"><b>${esc(title)}</b><button class="b" id="oclose">${esc(T.close)}</button></div>
        <div class="res err">✖ ${esc(T.err)} ${esc(m)}</div></div>`;
    } else {
      out.innerHTML = snIconify(`<div class="out"><div class="oh"><b>${esc(title)}</b><button class="b" id="ocopy">${esc(T.copy)}</button>
        <button class="b" id="oclose">${esc(T.close)}</button></div><div class="tree">${this._tree(data, 0)}</div></div>`, this._config);
      const cp = this.shadowRoot.getElementById("ocopy");
      cp.onclick = async () => {
        try { await navigator.clipboard.writeText(JSON.stringify(data, null, 2)); cp.textContent = "✔ " + T.copied; }
        catch (e) { cp.textContent = "✖"; }
      };
    }
    const cl = this.shadowRoot.getElementById("oclose");
    if (cl) cl.onclick = () => { out.innerHTML = ""; this.shadowRoot.querySelectorAll(".q").forEach((b) => b.classList.remove("on")); };
  }

  /** A JSON value as a readable tree: scalars inline, objects and lists foldable (first level open). */
  _tree(v, depth) {
    const T = this._T();
    const esc = snEsc;
    const scalar = (x) => x === null || x === undefined ? `<span class="n">—</span>`
      : typeof x === "boolean" ? `<span class="v">${x ? "✔" : "✖"} ${x}</span>`
      : `<span class="v">${esc(x)}</span>`;
    if (v === null || typeof v !== "object") return scalar(v);
    const entries = Array.isArray(v) ? v.map((x, i) => [i, x]) : Object.entries(v);
    if (!entries.length) return `<span class="n">${esc(T.empty)}</span>`;
    if (Array.isArray(v) && v.every((x) => x === null || typeof x !== "object")) {
      const shown = v.slice(0, 40).map((x) => esc(x)).join(", ");
      return `<span class="v">${shown}${v.length > 40 ? ` … +${v.length - 40} ${esc(T.more)}` : ""}</span>`;
    }
    const lines = entries.slice(0, 200).map(([k, x]) => {
      if (x !== null && typeof x === "object" && (Array.isArray(x) ? x.some((y) => y !== null && typeof y === "object") : Object.keys(x).length)) {
        const n = Array.isArray(x) ? x.length : Object.keys(x).length;
        return `<details${depth < 1 ? " open" : ""}><summary><span class="k">${esc(k)}</span> <span class="n">(${n})</span></summary>
          <div class="kids">${depth > 6 ? `<span class="n">…</span>` : this._tree(x, depth + 1)}</div></details>`;
      }
      return `<div><span class="k">${esc(k)}</span>: ${this._tree(x, depth + 1)}</div>`;
    });
    if (entries.length > 200) lines.push(`<div class="n">… +${entries.length - 200} ${esc(T.more)}</div>`);
    return lines.join("");
  }
}

customElements.define("supernotify-tools-card", SupernotifyToolsCard);

window.customCards.push({
  type: "supernotify-tools-card",
  preview: true,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/tools.md",
  name: "SuperNotify Tools",
  description: "Maintenance with the result on the spot (refresh, resume pauses, archive and picture cleanup, reset hand-made changes) and every SuperNotify enquiry shown readable.",
});

class SupernotifyAppliancesCard extends SnCard {
  /*
   * The appliances Appliance Autonotify watches plus devices added by hand: what asks for something or is
   * running first, the idle ones as rows; a tap opens the overview, usage and settings of one device.
   * Data: Autonotify's config entries, its notifications read back from the archive, the recorder's
   * statistics of the power sensor. History: CHANGELOG.md.
   */
  static getConfigForm() {
    return snForm("appliances");
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    this._config = { style: "supernotify", illustrations: true, animations: true, robot_dock: true, show_new: true, ...(config || {}) };
    this._rendered = false;
    this._panel = this._panel || null; // entry_id of the open details panel
    this._menu = null;
    this._busy = {};
    this._msg = {};
  }

  getCardSize() {
    return 6;
  }

  connectedCallback() {
    this._onData = this._onData || (() => { if (this._rendered) this._update(); });
    window.addEventListener("supernotify-appliances", this._onData);
    this._onArchive = this._onArchive || (() => { if (this._hass) snAppl.refreshEvents(this._hass); });
    window.addEventListener("supernotify-archive", this._onArchive);
    // 1.0.0 (perf): off screen the minute tick draws nothing - the card is brought up to date when it comes back
    this._tick = setInterval(() => { if (this._rendered && !this._offscreen) this._update(); }, 60000);
    this._readFocus();
    // the drawings move only while the card is on screen
    if (!this._io && typeof IntersectionObserver === "function") {
      this._io = new IntersectionObserver((es) => {
        const was = this._offscreen;
        this._offscreen = !es[es.length - 1].isIntersecting;
        const card = this.shadowRoot && this.shadowRoot.querySelector("ha-card");
        if (card) card.classList.toggle("offs", this._offscreen);
        if (was && !this._offscreen && this._rendered) this._update();
      });
      this._io.observe(this);
    }
  }

  disconnectedCallback() {
    window.removeEventListener("supernotify-appliances", this._onData);
    window.removeEventListener("supernotify-archive", this._onArchive);
    clearInterval(this._tick);
    if (this._io) { this._io.disconnect(); this._io = null; }
    // 1.0.0: no redraw of a card that left the page (the flash, a two-tap button, a result line)
    clearTimeout(this._flashT); this._flashT = null;
    clearTimeout(this._armT); this._armed = null;
    for (const t of this._msgT || []) clearTimeout(t);
    this._msgT = null;
  }

  /** A result line under an appliance; 1.0.0: it goes after 6 s - a timer the card cancels when it leaves the page. */
  _flash(id, ok, text) {
    this._msg[id] = { ok, text };
    const set = this._msgT || (this._msgT = new Set());
    const t = setTimeout(() => { set.delete(t); delete this._msg[id]; this._update(); }, 6000);
    set.add(t);
    this._update();
  }

  _T() {
    return SN_APPL_STRINGS[snLang(this._config, this._hass)] || SN_APPL_STRINGS.en;
  }

  _loc() {
    return (this._hass && this._hass.locale && this._hass.locale.language) || (this._hass && this._hass.language) || "en";
  }

  /** ?device=<device_id or entry_id> in the URL: that appliance first, outlined for a moment. */
  _readFocus() {
    let q = "";
    try { q = new URLSearchParams(window.location.search).get("device") || ""; } catch (e) { q = ""; }
    if (q && q !== this._focusId) { this._focusId = q; this._focusAt = Date.now(); }
  }

  /** snGo() from another card. */
  _focus(d) {
    if (d && d.device) { this._focusId = String(d.device); this._focusAt = Date.now(); if (this._rendered) this._render(); }
  }

  _onHass(hass, fresh, changed, first) {
    snAppl.ensure(hass);
    if (first) snLiveEnsure(hass);
    if (fresh) this._render();
    else if (changed) this._update();
  }

  /** The appliances, resolved and with their state, in the order they are shown. */
  _items() {
    const list = snAppl.appliances(this._hass, this._config);
    const now = Date.now();
    const items = list.map((ap) => ({ ap, s: snApplState(this._hass, ap, now, snAppl.cyclesOf(ap)) }));
    const focus = this._focusId;
    const rank = (x) => {
      if (focus && (x.ap.id === focus || x.ap.device_id === focus)) return 0;
      if (x.s.status === "error" || x.s.status === "done") return 1;
      if (x.s.status === "running") return 2;
      return 3;
    };
    items.forEach((x) => { x.rank = rank(x); });
    return items.sort((a, b) => a.rank - b.rank || a.ap.name.localeCompare(b.ap.name));
  }

  _render() {
    if (!this._hass) return;
    this._rendered = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p = this._palette();
    this.shadowRoot.innerHTML = snIconify(`
      <style>${snApplCss(p)}</style>
      <ha-card class="${this._offscreen ? "offs" : ""}">
        ${snIntro(this._config, this._dark)}
        ${this._config.device && !this._config.title ? "" : `<div class="hdr"><b class="ttl">${snEsc(this._config.title || this._T().title)}</b><span id="newdev"></span></div>`}
        <div id="body"></div>
        ${snVer(this._config, "appliances", p)}
      </ha-card>
      <div id="ov"></div>`, this._config);
    this._update();
  }

  _update() {
    const root = this.shadowRoot;
    if (!root || !this._hass) return;
    const body = root.getElementById("body");
    if (!body) return;
    const T = this._T();
    const esc = snEsc;
    if (snAppl.entries === null) {
      body.innerHTML = `<div class="empty">${esc(T.loading)}</div>`;
      return;
    }
    const items = this._items();
    this._renderNew();
    if (this._config.device) { this._renderOne(body, items); return; }
    if (!items.length) {
      body.innerHTML = snIconify(`<div class="empty">${esc(T.none)}</div>`, this._config);
      this._renderPanel();
      return;
    }
    const open = items.filter((x) => x.rank < 3);
    const idle = items.filter((x) => x.rank === 3);
    const flash = this._focusAt && Date.now() - this._focusAt < 5000;
    const parts = open.length ? [`<div class="opens">${open.map((x) => this._cardHtml(x, flash && x.rank === 0)).join("")}</div>`] : [];
    if (idle.length) {
      parts.push(`<div class="sec">${esc(T.stopped)}</div><div class="rows">${idle.map((x) => this._rowHtml(x)).join("")}</div>`);
    }
    // the power changes every few seconds: rebuild only what changed, so a focused button keeps its focus
    const html = snIconify(parts.join(""), this._config);
    this._shown = items;
    if (html !== this._bodyLast || !body.querySelector(".ap, .row")) {
      // 1.0.0 (perf): only the power readings changed - those texts, not the whole list
      if (!(this._bodyLast && body.querySelector(".ap, .row") && snApplPwPatch(body, this._bodyLast, html))) {
        body.innerHTML = html;
        this._mountArt(body, items);
        this._bind(body, items);
      }
      this._bodyLast = html;
    }
    this._artSync(body, items);
    if (flash && !this._flashT) {
      this._flashT = setTimeout(() => { this._flashT = null; this._focusAt = 0; this._update(); }, Math.max(0, 5000 - (Date.now() - this._focusAt)));
    }
    this._renderPanel(items);
  }

  _renderNew() {
    const el = this.shadowRoot.getElementById("newdev");
    if (!el || this._config.device) return;
    const n = this._config.show_new === false ? 0 : snAppl.flows || 0;
    const T = this._T();
    el.innerHTML = n ? `<a class="newb" href="/config/integrations/integration/appliance_autonotify">${snEsc((n === 1 ? T.new_dev1 : T.new_dev).replace("{n}", n))} ›</a>` : "";
  }

  /** The status dot, its colour and words. */
  _status(ap, s) {
    const T = this._T();
    const vac = ap.kind === "vacuum";
    const map = {
      running: ["run", s.paused ? T.st_paused : s.returning ? T.st_returning : vac ? T.st_cleaning : T.st_run],
      done: ["done", snApplEmptiable(ap) ? T.st_done : T.st_done_other],
      error: ["err", T.st_err],
      off: ["off", T.st_off],
      idle: ["off", s.charging ? T.st_charging : vac ? T.st_docked_w : T.st_idle],
    };
    return map[s.status] || map.idle;
  }

  _fmtTime(t) {
    if (!t) return "";
    const d = new Date(t);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const hm = d.toLocaleTimeString(this._loc(), { hour: "2-digit", minute: "2-digit", hour12: snH12(this._hass) });
    if (d >= today) return hm;
    const y = new Date(today); y.setDate(y.getDate() - 1);
    if (d >= y) return `${this._T().yesterday} ${hm}`;
    return `${d.toLocaleDateString(this._loc(), { day: "numeric", month: "short" })} ${hm}`;
  }

  _fmtHm(t) {
    return new Date(t).toLocaleTimeString(this._loc(), { hour: "2-digit", minute: "2-digit", hour12: snH12(this._hass) });
  }

  _fmtDur(ms) {
    const T = this._T();
    const m = Math.max(0, Math.round(ms / 60000));
    if (m < 60) return `${m} ${T.u_min}`;
    const h = Math.floor(m / 60);
    const r = m % 60;
    return r ? `${h} ${T.u_h} ${String(r).padStart(2, "0")} ${T.u_min}` : `${h} ${T.u_h}`;
  }

  _fmtKwh(kwh) {
    if (kwh == null || !Number.isFinite(kwh)) return "";
    return `${kwh.toLocaleString(this._loc(), { maximumFractionDigits: kwh < 10 ? 2 : 1 })} kWh`;
  }

  /** The power sensor's reading now, NaN without one or while it is unavailable. */
  _powerNow(ap) {
    return ap.power ? parseFloat(this._st(ap.power)) : NaN;
  }

  /** "1850 W", "1,85 kW", "0,8 W". */
  _fmtW(w) {
    if (!Number.isFinite(w)) return "";
    if (Math.abs(w) >= 1000) return `${(w / 1000).toLocaleString(this._loc(), { maximumFractionDigits: 2 })} kW`;
    return `${w.toLocaleString(this._loc(), { maximumFractionDigits: Math.abs(w) < 10 ? 1 : 0 })} W`;
  }

  /** €, only with a price (price_per_kwh or price_entity) - never made up. */
  _price() {
    const c = this._config;
    if (c.price_entity) {
      const s = this._hass.states[c.price_entity];
      const v = s ? parseFloat(s.state) : NaN;
      return Number.isFinite(v) ? v : null;
    }
    const v = parseFloat(c.price_per_kwh);
    return Number.isFinite(v) ? v : null;
  }

  _fmtCost(kwh) {
    const pr = this._price();
    if (pr == null || kwh == null || !Number.isFinite(kwh)) return "";
    const cur = (this._hass.config && this._hass.config.currency) || "EUR";
    try {
      return (kwh * pr).toLocaleString(this._loc(), { style: "currency", currency: cur, maximumFractionDigits: 2 });
    } catch (e) {
      return (kwh * pr).toFixed(2);
    }
  }

  /** The last cycle that ended: { start, end, kwh }, or null. */
  _lastRun(ap, s) {
    const cy = snAppl.cyclesOf(ap);
    const last = s.last || (cy && cy.done.length ? cy.done[cy.done.length - 1] : null);
    if (!last) return null;
    let kwh = last.kwh;
    if (kwh == null && cy) {
      const m = cy.done.find((c) => Math.abs(c.start - last.start) < 15 * 60000 || (c.start <= last.end && c.end >= last.start));
      if (m) kwh = m.kwh;
    }
    return { start: last.start, end: last.end, kwh };
  }

  /** "08:19 → 09:38 · 1 h 19 min · 0.85 kWh · 0.24 €" for the last (or current) cycle. */
  _summary(ap, s) {
    const T = this._T();
    const cy = snAppl.cyclesOf(ap);
    const bits = [];
    if (s.status === "running" && s.since) {
      bits.push(`${T.start} ${this._fmtHm(s.since)}`);
      const cur = cy && cy.current;
      if (cur && cur.kwh > 0.005) bits.push(`${this._fmtKwh(cur.kwh)} ${T.so_far}`);
      return bits.join(" · ");
    }
    const last = this._lastRun(ap, s);
    if (!last) return s.since ? `${T.start} ${this._fmtTime(s.since)}` : (!cy || cy.loading) && (ap.power || ap.cycle || ap.vacuum) ? T.loading : T.no_cycle;
    const kwh = last.kwh;
    bits.push(`${this._fmtTime(last.start)} → ${this._fmtHm(last.end)}`);
    bits.push(this._fmtDur(last.end - last.start));
    if (kwh != null && kwh > 0.005) {
      bits.push(this._fmtKwh(kwh));
      const cost = this._fmtCost(kwh);
      if (cost) bits.push(cost);
    }
    return bits.join(" · ");
  }

  /** The notifications line: "End of cycle at 09:38 · +3 reminders until 11:08". */
  _notesLine(s) {
    const T = this._T();
    if (s.status !== "done" || !s.endAt) return "";
    let t = T.ended_at.replace("{t}", this._fmtHm(s.endAt));
    if (s.reminders > 0) {
      t += " · " + (s.reminders === 1 ? T.reminder1 : T.reminders).replace("{n}", s.reminders).replace("{t}", this._fmtHm(s.lastReminder));
    }
    return t;
  }

  /** What the primary button does for this state, or null. */
  _primary(ap, s) {
    const T = this._T();
    const admin = snIsAdmin(this._hass);
    if (s.status === "done" && admin && !ap.manual) return { act: "finished", label: snApplEmptiable(ap) ? T.btn_empty : T.btn_seen };
    if (s.status === "error" && ap.vacuum) return { act: "resume", label: T.btn_resume };
    return null;
  }

  /**
   * 1.0.0: the actions of the ⋮ menu and of the panel's chips, worked out once: remind, switch the plug off
   * (`armed`: the first of the two taps was made) or on; `admin` for the rest.
   */
  _actions(ap, s) {
    const admin = snIsAdmin(this._hass);
    const plug = ap.switch && this._st(ap.switch);
    return { admin, remind: s.status === "done" && admin && !ap.manual,
      off: plug === "on" && s.status !== "running" && ap.switch_off !== false, armed: this._armed === `${ap.id}|switch_off`,
      on: plug === "off" && ap.switch_on !== false };
  }

  _menuItems(ap, s) {
    const T = this._T();
    const a = this._actions(ap, s);
    const out = [];
    if (a.off) out.push(["switch_off", a.armed ? T.tap_again : T.m_switch_off]);
    if (a.on) out.push(["switch_on", T.m_switch_on]);
    if (a.remind) out.push(["remind", T.m_remind]);
    out.push(["details", T.details]);
    if (a.admin && !ap.manual) out.push(["settings", T.settings]);
    return out;
  }

  _cardHtml(x, flash) {
    const { ap, s } = x;
    const T = this._T();
    const esc = snEsc;
    const [cls, word] = this._status(ap, s);
    const pri = this._primary(ap, s);
    const run = s.status === "running" ? this._runHtml(ap, s) : "";
    const extra = [];
    if (s.errorText) extra.push(`<div class="note bad">⚠ ${esc(s.errorText)}</div>`);
    for (const c of s.consumables || []) extra.push(`<div class="note wrn">🔧 ${esc(T.consumable.replace("{n}", c.name).replace("{p}", c.pct))}</div>`);
    for (const m of snApplMaints(this._hass, ap)) {
      if (m && m.near) extra.push(`<div class="note ${m.due ? "bad" : "wrn"}">🔧 ${esc(`${m.name} · ${snApplMaintWhen(T, m)}`)}</div>`);
    }
    if (s.lost) extra.push(`<div class="note wrn">⚠ ${esc(T.conn_lost)}</div>`);
    if (s.battery != null && s.status !== "running") extra.push(`<div class="note">🔋 ${esc(T.battery)} ${esc(s.battery)}%</div>`);
    const notes = this._notesLine(s);
    const msg = this._msg[ap.id];
    const menu = this._menu === ap.id ? `<div class="menu" role="menu">${this._menuItems(ap, s).map(([k, l]) =>
      `<button class="mi" role="menuitem" data-m="${k}" data-id="${esc(ap.id)}">${esc(l)}</button>`).join("")}</div>` : "";
    return `<div class="ap st-${cls}${flash ? " flash" : ""}" data-id="${esc(ap.id)}">
      <div class="art" data-art="${esc(ap.id)}" data-open="${esc(ap.id)}" title="${esc(T.details)}"></div>
      <div class="main">
        <div class="l1"><b class="nm">${esc(ap.name)}</b>
          <span class="st ${cls}"><span class="dot ${cls}"></span>${esc(word)}</span>
          <button class="more" data-more="${esc(ap.id)}" aria-haspopup="menu" aria-expanded="${this._menu === ap.id}" title="${esc(T.more)}">⋮</button>${menu}</div>
        ${run}
        <div class="sum">${Number.isFinite(this._powerNow(ap)) ? `<span class="pw" title="${esc(T.power_now)}" data-pw>⚡ ${esc(this._fmtW(this._powerNow(ap)))}</span> · ` : ""}${esc(this._summary(ap, s))}</div>
        ${notes ? `<div class="note">🔔 ${esc(notes)}</div>` : ""}
        ${extra.join("")}
        <div class="acts">${pri ? `<button class="pb" data-act="${pri.act}" data-id="${esc(ap.id)}"${this._busy[ap.id] ? " disabled" : ""}>${esc(pri.label)}</button>` : ""}
          <a href="#" class="lnk" data-open="${esc(ap.id)}" data-tab="stats">${esc(T.details_link)} ›</a></div>
        ${msg ? `<div class="res ${msg.ok ? "ok" : "err"}">${esc(msg.text)}</div>` : ""}
      </div></div>`;
  }

  /** Running: the estimated end big, a bar and the time left. */
  _runHtml(ap, s) {
    const T = this._T();
    const esc = snEsc;
    const est = snApplEstimate(this._hass, ap, s, snAppl.cyclesOf(ap), Date.now());
    if (!est) return s.since ? `<div class="eta"><span class="lbl">${esc(T.running_for.replace("{d}", this._fmtDur(Date.now() - s.since)))}</span></div>` : "";
    const pct = Math.max(2, Math.min(100, Math.round(est.pct)));
    const left = est.end - Date.now();
    return `<div class="eta"><span class="lbl">${esc(T.end_est)}</span><b class="big">${esc(this._fmtHm(est.end))}</b></div>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      <div class="left">${esc(left > 60000 ? T.left.replace("{d}", this._fmtDur(left)) : T.almost)}${est.guess ? ` · ${esc(T.est_from_avg)}` : ""}</div>`;
  }

  /**
   * What matters now, beside the drawing in the head: running, the end, a bar in the colour of the phase,
   * the time left, the program and the phase; else how long it waits, what went wrong, the average cycle.
   */
  _heroHtml(ap, s, cy) {
    const T = this._T();
    const esc = snEsc;
    const now = Date.now();
    if (s.status !== "running") {
      // the same place, what matters now: how long it waits to be emptied, what went wrong, the average cycle,
      // the last cycle, how long the plug is off - never the state again, it is just above
      const avg = cy && cy.types && cy.types.all;
      const sw = ap.switch && this._hass.states[ap.switch];
      let txt = "";
      if (s.status === "done" && s.endAt) {
        txt = `<span class="lbl">${esc(snApplEmptiable(ap) ? T.empty_since : T.done_since)}</span><b class="big">${esc(this._fmtDur(Math.max(60000, now - s.endAt)))}</b>
          <span class="left">${esc(T.ended_at.replace("{t}", this._fmtHm(s.endAt)))}</span>`;
      } else if (s.status === "error" && s.errorText) {
        txt = `<span class="lbl">${esc(T.error_h)}</span><span class="herr">${esc(s.errorText)}</span>`;
      } else if (avg && s.status !== "error") {
        txt = `<span class="lbl">${esc(T.avg_cycle)}</span><b class="big">${esc(this._fmtDur(avg.dur))}</b>${avg.kwh > 0.005
          ? `<span class="left">${esc([this._fmtKwh(avg.kwh), this._fmtCost(avg.kwh)].filter(Boolean).join(" · "))}</span>` : ""}`;
      } else if (this._heroLast(ap, s, cy)) {
        const lr = this._lastRun(ap, s);
        const day = this._fmtTime(lr.start).replace(this._fmtHm(lr.start), "").trim();
        txt = `<span class="lbl">${esc(T.last_run)}</span><b class="big">${esc(this._fmtHm(lr.start))}</b>
          <span class="left">${esc([day, this._fmtDur(lr.end - lr.start), lr.kwh > 0.005 ? this._fmtKwh(lr.kwh) : ""].filter(Boolean).join(" · "))}</span>`;
      } else if (sw && sw.state === "off" && sw.last_changed) {
        txt = `<span class="lbl">${esc(T.off_since)}</span><b class="big">${esc(this._fmtDur(Math.max(60000, now - Date.parse(sw.last_changed))))}</b>`;
      }
      return txt ? `<div class="htx">${txt}</div>` : "";
    }
    const est = snApplEstimate(this._hass, ap, s, snAppl.cyclesOf(ap), now);
    const one = (id) => {
      const st = id && this._hass.states[id];
      if (!st || ["unknown", "unavailable", "", "none", "off"].includes(String(st.state).toLowerCase())) return null;
      return { id, raw: String(st.state), text: this._hass.formatEntityState ? this._hass.formatEntityState(st) : String(st.state) };
    };
    const prog = one(ap.program);
    const phase = one(ap.phase);
    const col = snApplPhaseColor(ap, phase ? `${phase.raw} ${phase.text}` : "");
    const pct = est ? Math.max(0, Math.min(100, est.pct)) : 0;
    const left = est ? est.end - now : 0;
    const txt = est ? `<span class="lbl">${esc(T.end_est)}</span><b class="big">${esc(this._fmtHm(est.end))}</b>
        <span class="hbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><i style="width:${Math.max(2, Math.round(pct))}%;background:${col}"></i></span>
        <span class="left">${esc(left > 60000 ? T.left.replace("{d}", this._fmtDur(left)) : T.almost)} · ${Math.round(pct)}%</span>
        ${est.guess ? `<span class="guess">${esc(T.est_from_avg)}</span>` : ""}`
      : s.since ? `<span class="left">${esc(T.running_for.replace("{d}", this._fmtDur(now - s.since)))}</span>` : "";
    const pp = [prog, phase].filter(Boolean).map((x) => `<button class="fv" data-more="${esc(x.id)}" title="${esc(T.open_entity)}">${esc(x.text)}</button>`).join(" · ");
    return `<div class="htx">${txt}${pp ? `<span class="hpp">${pp}</span>` : ""}</div>`;
  }

  /** Idle, with no average to show: the last cycle goes beside the drawing (and not again in the boxes). */
  _heroLast(ap, s, cy) {
    if (["running", "done"].includes(s.status) || (s.status === "error" && s.errorText)) return false;
    if (s.status !== "error" && cy && cy.types && cy.types.all) return false;
    return !!this._lastRun(ap, s);
  }

  _rowHtml(x) {
    const { ap, s } = x;
    const T = this._T();
    const esc = snEsc;
    const [cls, word] = this._status(ap, s);
    const last = this._lastRun(ap, s);
    const sub = last ? T.last_cycle.replace("{d}", `${this._fmtTime(last.start)} · ${this._fmtDur(last.end - last.start)}`) : T.no_cycle;
    const msg = this._msg[ap.id];
    const w = this._powerNow(ap);
    return `<div class="row" data-open="${esc(ap.id)}">
      <div class="ri" data-art="${esc(ap.id)}"></div>
      <div class="rb"><b>${esc(ap.name)}</b><span class="rs"><span class="dot ${cls}"></span>${esc(word)} · ${esc(sub)}</span>
        ${snApplMaints(this._hass, ap).filter((m) => m && m.near).map((m) => `<span class="rm${m.due ? " bad" : ""}">🔧 ${esc(`${m.name} · ${snApplMaintWhen(T, m)}`)}</span>`).join("")}
        ${msg ? `<span class="res ${msg.ok ? "ok" : "err"}">${esc(msg.text)}</span>` : ""}</div>
      ${Number.isFinite(w) ? `<span class="pw rp" title="${esc(T.power_now)}" data-pw>${esc(this._fmtW(w))}</span>` : ""}
      <span class="arr" aria-hidden="true">›</span></div>`;
  }

  /** The drawing of each appliance (kept between rebuilds), else its mdi icon. */
  _mountArt(root, items) {
    this._art = this._art || new Map();
    for (const box of root.querySelectorAll("[data-art]")) {
      const x = items.find((i) => i.ap.id === box.dataset.art);
      if (!x) continue;
      const kind = this._config.illustrations !== false && snApplArtKind(x.ap, this._config);
      if (!kind) { box.innerHTML = `<ha-icon icon="${snEsc(x.ap.icon)}"></ha-icon>`; continue; }
      const key = `${x.ap.id}|${kind}`;
      let svg = this._art.get(key);
      if (!svg) {
        const t = document.createElement("div");
        t.innerHTML = snApplSvg(kind, ++snApplSvgN);
        svg = t.firstElementChild;
        this._art.set(key, svg);
      }
      box.classList.add("ill");
      box.appendChild(svg);
    }
  }

  /** The state of each drawing: s-<status> and its variants, the time left and the progress. */
  _artSync(root, items) {
    const now = Date.now();
    for (const box of root.querySelectorAll(".ill[data-art]")) {
      const x = items.find((i) => i.ap.id === box.dataset.art);
      const svg = box.firstElementChild;
      if (!x || !svg) continue;
      const { ap, s } = x;
      const st = s.status === "running" && s.paused ? "paused" : s.status;
      const cls = [box.classList.contains("ri") ? "ri" : box.classList.contains("pv-art") ? "pv-art" : "art", "ill", `s-${st}`];
      if (s.status === "done" && s.snooze) cls.push("snooze");
      if (s.status === "done" && s.endAt && now - s.endAt > SN_APPL_STALE) cls.push("stale");
      if (s.charging) cls.push("charging");
      if (s.returning) cls.push("returning");
      if (this._config.animations === false) cls.push("still");
      const want = cls.join(" ");
      if (box.className !== want) box.className = want;
      const est = (s.status === "running" || s.paused) && snApplEstimate(this._hass, ap, s.paused ? { ...s, status: "running" } : s, snAppl.cyclesOf(ap), now);
      const left = est ? Math.max(0, Math.round((est.end - now) / 60000)) : null;
      snApplSvgSet(svg, left == null ? "" : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`, est ? est.pct / 100 : NaN);
      svg.setAttribute("aria-label", `${ap.name}: ${this._status(ap, s)[1]}`);
      svg.setAttribute("role", "img");
      svg.removeAttribute("aria-hidden");
    }
  }

  _bind(root, items) {
    // the latest state, not the one of the last rebuild (the body is not rebuilt when nothing shown changed)
    const find = (id) => (this._shown || items).find((i) => i.ap.id === id);
    root.querySelectorAll("[data-open]").forEach((n) => {
      n.onclick = (e) => { e.preventDefault(); this._openPanel(n.dataset.open, n.dataset.tab); };
    });
    root.querySelectorAll("[data-more]").forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        this._menu = this._menu === b.dataset.more ? null : b.dataset.more;
        this._update();
        const first = this.shadowRoot.querySelector(".menu .mi");
        if (first) first.focus();
      };
    });
    root.querySelectorAll("[data-act]").forEach((b) => {
      b.onclick = () => { const x = find(b.dataset.id); if (x) this._act(b.dataset.act, x.ap, x.s); };
    });
    root.querySelectorAll("[data-m]").forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        const x = find(b.dataset.id);
        if (!x) return;
        // switching the plug off: a second tap on the same item
        if (b.dataset.m === "switch_off" && !this._arm(`${x.ap.id}|switch_off`)) return;
        this._menu = null;
        if (b.dataset.m === "details") this._openPanel(x.ap.id);
        else if (b.dataset.m === "settings") snNavigate(snApplSettingsUrl(x.ap));
        else this._act(b.dataset.m, x.ap, x.s);
      };
    });
    const menu = root.querySelector(".menu");
    if (menu) menu.onkeydown = (e) => { if (e.key === "Escape") { this._menu = null; this._update(); } };
  }

  /** The buttons: Autonotify's own notification actions, or vacuum.start. */
  async _act(act, ap, s) {
    const T = this._T();
    this._busy[ap.id] = true;
    this._update();
    let ok = true, text = "";
    try {
      if (act === "resume") {
        await this._hass.callService("vacuum", "start", { entity_id: ap.vacuum });
        text = T.done_resume;
      } else if (act === "switch_on") {
        // Autonotify has no button for it: the plug's own switch
        await this._hass.callService("switch", "turn_on", { entity_id: ap.switch });
        text = T.done_switch_on;
      } else if (act === "switch_off" && (ap.manual || !snIsAdmin(this._hass))) {
        // fire_event is for admins: anyone else switches the plug off with the switch itself
        await this._hass.callService("switch", "turn_off", { entity_id: ap.switch });
        text = T.done_switch;
      } else {
        const prefix = { finished: SN_APPL_ACTIONS.finished, remind: SN_APPL_ACTIONS.remind, switch_off: SN_APPL_ACTIONS.switch_off }[act];
        if (!prefix) return;
        await snWS(this._hass, { type: "fire_event", event_type: "mobile_app_notification_action",
          event_data: { action: prefix + ap.id } });
        text = { finished: T.done_empty, remind: T.done_remind, switch_off: T.done_switch }[act];
        if (act === "finished") snAppl.markFinished(ap.id);
        if (act === "remind") snAppl.markRemind(ap.id);
        snArchiveStore.poke(this._hass);
        setTimeout(() => snAppl.refreshEvents(this._hass, true), 2500);
      }
    } catch (e) {
      ok = false;
      text = `${T.err}: ${(e && (e.message || e.code)) || e}`;
    } finally {
      this._busy[ap.id] = false;
    }
    this._flash(ap.id, ok, text);
  }

  _userActName(a) {
    const st = a.entity && this._hass.states[a.entity];
    return a.name || (st && st.attributes.friendly_name) || a.entity || "?";
  }

  /** Home Assistant's own dialog of an entity - over the card, so the details panel closes first. */
  _moreInfo(entityId) {
    if (this._panel) this._closePanel();
    super._moreInfo(entityId);
  }

  /**
   * A button of `actions:` - a tap_action as in any card (perform-action, toggle, more-info, navigate,
   * url), or by the entity alone: a script runs, a button is pressed, a switch is toggled.
   */
  async _userAct(ap, a) {
    const T = this._T();
    const name = this._userActName(a);
    const dom = (a.entity || "").split(".")[0];
    const ta = a.tap_action || (["script", "scene"].includes(dom) ? { action: "perform-action", perform_action: `${dom}.turn_on` }
      : ["button", "input_button"].includes(dom) ? { action: "perform-action", perform_action: `${dom}.press` }
        : ["switch", "input_boolean", "light", "fan", "automation", "siren"].includes(dom) ? { action: "toggle" } : { action: "more-info" });
    const conf = a.confirmation ?? ta.confirmation;
    if (conf && !window.confirm(conf.text || T.confirm_action.replace("{n}", name))) return;
    const ent = ta.entity || a.entity;
    if (ta.action === "more-info") return ent && this._moreInfo(ent);
    if (ta.action === "navigate") return ta.navigation_path && snNavigate(ta.navigation_path);
    if (ta.action === "url") return ta.url_path && window.open(ta.url_path, "_blank", "noopener");
    let ok = true, text = T.done_action.replace("{n}", name);
    try {
      if (ta.action === "toggle") await this._hass.callService("homeassistant", "toggle", { entity_id: ent });
      else if (ta.action === "perform-action" || ta.action === "call-service") {
        const [d, sv] = String(ta.perform_action || ta.service || "").split(".");
        if (!d || !sv) return;
        const target = ta.target || (!ta.data && !ta.service_data && ent ? { entity_id: ent } : undefined);
        await this._hass.callService(d, sv, ta.data || ta.service_data || {}, target);
      } else return;
    } catch (e) {
      ok = false;
      text = `${T.err}: ${(e && (e.message || e.code)) || e}`;
    }
    this._flash(ap.id, ok, text);
  }

  /** Two taps: true on the second within 4 s, else arms it (the button says "tap again") and false. */
  _arm(key) {
    clearTimeout(this._armT);
    if (this._armed === key) { this._armed = null; return true; }
    this._armed = key;
    this._armT = setTimeout(() => { this._armed = null; this._update(); }, 4000);
    this._update();
    return false;
  }

  /** A button of yours: `confirmation: double` arms it on the first tap (4 s) and runs it on the second. */
  _userTap(ap, i) {
    const a = (ap.actions || [])[i];
    if (!a) return;
    if (a.confirmation !== "double") return this._userAct(ap, a);
    if (!this._arm(`${ap.id}|${i}`)) return;
    return this._userAct(ap, { ...a, confirmation: false });
  }

  /**
   * "Done" on a maintenance: its `done:` - an entity (a counter is reset, a script runs, a button is
   * pressed) or a tap_action - asked first, since the count starts again.
   */
  _maintDone(ap, m) {
    if (!m || !m.done) return;
    const T = this._T();
    const x = snApplMaint(this._hass, m);
    const name = (x && x.name) || m.name || "?";
    const d = typeof m.done === "string" ? { entity: m.done } : { ...m.done };
    if (!d.tap_action && /^counter\./.test(d.entity || "")) d.tap_action = { action: "perform-action", perform_action: "counter.reset", target: { entity_id: d.entity } };
    if (d.confirmation == null) d.confirmation = { text: T.confirm_maint.replace("{n}", name) };
    d.name = d.name || name;
    return this._userAct(ap, d);
  }

  /* ── details panel ─────────────────────────────────────────────────── */

  _openPanel(id, tab) {
    this._panel = id;
    this._panelTab = tab === "stats" ? "stats" : "info";
    this._menu = null;
    this._panelFocus = true;
    const ap = snAppl.appliances(this._hass, this._config).find((a) => a.id === id);
    if (ap) snAppl.loadStats(this._hass, ap, true);
    this._update();
  }

  _closePanel() {
    const id = this._panel;
    this._panel = null;
    this._full = null;
    this._renderPanel();
    const back = id && this.shadowRoot.querySelector(`[data-open="${typeof CSS !== "undefined" && CSS.escape ? CSS.escape(id) : id}"]`);
    if (back && back.focus) back.focus();
  }

  /** `items`: the appliances with the state _update just worked out (1.0.0, not worked out again here). */
  _renderPanel(items) {
    const ov = this.shadowRoot && this.shadowRoot.getElementById("ov");
    if (!ov) return;
    const x = this._panel && items && items.find((i) => i.ap.id === this._panel);
    const ap = x ? x.ap : this._panel && snAppl.appliances(this._hass, this._config).find((a) => a.id === this._panel);
    if (!ap) { if (ov.innerHTML !== "") ov.innerHTML = ""; ov.className = ""; this._panelLast = null; return; }
    const s = x ? x.s : snApplState(this._hass, ap, Date.now(), snAppl.cyclesOf(ap));
    // the power changes every few seconds: redraw only what changed, and keep the scroll and the focus
    const html = snIconify(this._panelHtml(ap, false, s), this._config);
    if (html === this._panelLast && ov.querySelector(".sheet")) return;
    // 1.0.0 (perf): only the power reading changed - its text, not the whole sheet (the drawing keeps moving)
    if (this._panelLast && ov.querySelector(".sheet") && snApplPwPatch(ov, this._panelLast, html)) { this._panelLast = html; return; }
    this._panelLast = html;
    const old = ov.querySelector(".sheet");
    const keep = old && old.scrollTop;
    const oldFs = ov.querySelector(".fsov");
    const keepFs = oldFs && oldFs.scrollTop;
    const act = this.shadowRoot.activeElement;
    const focusSel = act && ov.contains(act) ? (act.id ? "#" + act.id : act.classList.contains("x") ? ".x" : "") : "";
    ov.className = "ov";
    ov.innerHTML = html;
    const sheet = ov.querySelector(".sheet");
    if (keep && sheet) sheet.scrollTop = keep;
    const fs = ov.querySelector(".fsov");
    if (keepFs && fs) fs.scrollTop = keepFs;
    ov.onclick = (e) => { if (e.target === ov) this._closePanel(); };
    ov.onkeydown = (e) => { if (e.key === "Escape") this._closePanel(); };
    const close = ov.querySelector(".x");
    if (close) close.onclick = () => this._closePanel();
    this._bindPanel(ov, ap, () => this._renderPanel(), s);
    if (this._panelFocus && close) { this._panelFocus = false; close.focus(); }
    else if (focusSel) { const f = ov.querySelector(focusSel); if (f) f.focus(); }
  }

  /** What the panel's buttons do, in the dialog or (one device) in the card itself. `s`: the state drawn. */
  _bindPanel(root, ap, redraw, s0) {

    const notifs = root.querySelector("#pNotifs");
    if (notifs) notifs.onclick = () => {
      this._closePanel();
      if (!snGo("archive", { appliance: ap.id })) snNavigate(snApplArchiveUrl());
    };
    const full = root.querySelector("[data-full]");
    if (full) full.onclick = () => {
      this._full = ap.id;
      redraw();
      const back = root.querySelector("[data-full-close]");
      if (back) back.focus();
    };
    root.querySelectorAll("[data-bar]").forEach((b) => {
      b.onclick = () => {
        const i = +b.dataset.bar;
        this._barSel = this._barSel && this._barSel.id === ap.id && this._barSel.i === i ? null : { id: ap.id, i };
        redraw();
        const f = root.querySelector(`[data-bar="${i}"]`);
        if (f) f.focus();
      };
    });
    const fsov = root.querySelector(".fsov");
    if (fsov) {
      const shut = () => { this._full = null; this._barSel = null; redraw(); const f = root.querySelector("[data-full]"); if (f) f.focus(); };
      fsov.querySelector("[data-full-close]").onclick = shut;
      fsov.onkeydown = (e) => { if (e.key === "Escape") { e.stopPropagation(); shut(); } };
    }
    root.querySelectorAll("[data-ptab]").forEach((b) => {
      b.onclick = () => { this._panelTab = b.dataset.ptab; this._full = null; redraw(); const t = root.querySelector(`[data-ptab="${this._panelTab}"]`); if (t) t.focus(); };
    });
    root.querySelectorAll("[data-more]").forEach((b) => { b.onclick = () => this._moreInfo(b.dataset.more); });
    root.querySelectorAll("[data-uact]").forEach((b) => { b.onclick = () => this._userTap(ap, +b.dataset.uact); });
    root.querySelectorAll("[data-retry]").forEach((b) => {
      b.onclick = () => {
        const id = ap.power || ap.vacuum || ap.cycle;
        const e = snAppl.stats.get(id);
        if (e) clearTimeout(e.retryT);
        snAppl.stats.delete(id);
        snAppl.loadStats(this._hass, ap, true);
        this._update();
      };
    });
    const cmds = root.querySelector(".cmds");
    if (cmds) cmds.ontoggle = () => { (this._cmdOpen = this._cmdOpen || {})[ap.id] = cmds.open; };
    root.querySelectorAll("[data-maint]").forEach((b) => { b.onclick = () => this._maintDone(ap, (ap.maint || [])[+b.dataset.maint]); });
    root.querySelectorAll("[data-pact]").forEach((b) => {
      b.onclick = () => {
        if (b.dataset.pact === "switch_off" && !this._arm(`${ap.id}|switch_off`)) return;
        const s = snApplState(this._hass, ap, Date.now(), snAppl.cyclesOf(ap));
        this._act(b.dataset.pact, ap, s);
      };
    });
    const dev = root.querySelector("#pDevice");
    if (dev) dev.onclick = (e) => { e.preventDefault(); snNavigate(`/config/devices/device/${ap.device_id}`); };
    if (root.querySelector(".pv-art")) this._artSync(root, [{ ap, s: s0 || snApplState(this._hass, ap, Date.now(), snAppl.cyclesOf(ap)) }]);
    const set = root.querySelector("#pSettings");
    if (set) set.onclick = () => snNavigate(ap.manual ? `/config/devices/device/${ap.device_id}` : snApplSettingsUrl(ap));
  }

  /** One device (`device:`): its overview and history in the card, no list and no dialog. */
  _renderOne(body, items) {
    const want = String(this._config.device).toLowerCase();
    const x = items.find((i) => i.ap.id === this._config.device || i.ap.name.toLowerCase() === want || i.ap.title.toLowerCase() === want);
    if (!x) {
      body.innerHTML = `<div class="empty">${snEsc(this._T().not_found.replace("{n}", this._config.device))}</div>`;
      this._bodyLast = null;
      return;
    }
    if (this._oneId !== x.ap.id) { this._oneId = x.ap.id; snAppl.loadStats(this._hass, x.ap, true); }
    const html = snIconify(this._panelHtml(x.ap, true, x.s), this._config);
    const card = this.shadowRoot.querySelector("ha-card");
    const band = this._status(x.ap, x.s)[0];
    if (card && card.dataset.st !== band) card.dataset.st = band;
    if (html !== this._bodyLast && !(this._bodyLast && body.querySelector(".one") && snApplPwPatch(body, this._bodyLast, html))) {
      this._bodyLast = html;
      const oldFs = body.querySelector(".fsov");
      const keepFs = oldFs && oldFs.scrollTop;
      body.innerHTML = html;
      const fs = body.querySelector(".fsov");
      if (keepFs && fs) fs.scrollTop = keepFs;
      this._bindPanel(body, x.ap, () => { this._bodyLast = null; this._update(); }, x.s);
    }
    this._bodyLast = html;
    this._artSync(body, [x]);
  }

  _panelHtml(ap, inline, s0) {
    const T = this._T();
    const esc = snEsc;
    const cy = snAppl.cyclesOf(ap);
    const s = s0 || snApplState(this._hass, ap, Date.now(), cy);
    const [cls, word] = this._status(ap, s);
    const w = this._powerNow(ap);
    const kind = this._config.illustrations !== false && snApplArtKind(ap, this._config);
    const art = kind ? `<div class="pv-art ill" data-art="${esc(ap.id)}">${snApplSvg(kind, "pv")}</div>`
      : `<div class="pv-art"><ha-icon icon="${esc(ap.icon)}"></ha-icon></div>`;
    const plugOn = ap.switch && this._st(ap.switch) === "on";
    const A = this._actions(ap, s);
    const quick = [Number.isFinite(w) ? `⚡ ${this._fmtW(w)}` : "", ap.switch ? `${T.plug} ${plugOn ? T.plug_on : T.plug_off}` : "",
      s.battery != null ? `🔋 ${s.battery}%${s.charging ? ` · ${T.st_charging}` : ""}` : "", s.lost ? `⚠ ${T.conn_lost}` : ""].filter(Boolean).join(" · ");
    const admin = A.admin;
    const tab = ["stats", "cons", "sets"].includes(this._panelTab) ? this._panelTab : "info";
    const pri = this._primary(ap, s);
    const chip = (attr, label, main, icon) => `<button class="chip${main ? " main" : ""}${/class="ic"/.test(attr) ? " ic" : ""}" ${attr.replace(' class="ic"', "")}${main && this._busy[ap.id] ? " disabled" : ""}>${
      icon ? `<ha-icon icon="${esc(icon)}"></ha-icon>` : ""}${esc(label)}</button>`;
    // the buttons of your own shown in this state (`when:`), in the row or - many of them - in the menu
    const now0 = s.status === "running" && s.paused ? "paused" : s.status;
    const mine = (ap.actions || []).map((a, i) => ({ a, i })).filter(({ a }) => !a.when || [].concat(a.when).some((w) => w === s.status || w === now0));
    const mode = ap.commands_menu || this._config.commands_menu || "auto";
    const inMenu = mine.length > 0 && (mode === "always" || (mode !== "never" && mine.length > 3));
    const uchip = ({ a, i }) => {
      const armed = this._armed === `${ap.id}|${i}`;
      return chip(`data-uact="${i}"${armed ? " data-armed" : ""}`, armed ? T.tap_again : this._userActName(a), false, armed ? "mdi:gesture-double-tap" : a.icon);
    };
    let menu = "";
    if (inMenu) {
      const groups = [];
      for (const x of mine) {
        const g = x.a.group ? String(x.a.group) : "";
        let G = groups.find((y) => y.g === g);
        if (!G) groups.push(G = { g, xs: [] });
        G.xs.push(x);
      }
      groups.sort((a, b) => (a.g ? 1 : 0) - (b.g ? 1 : 0));
      menu = `<details class="cmds"${this._cmdOpen && this._cmdOpen[ap.id] ? " open" : ""}><summary>${esc(T.commands)} · ${mine.length}</summary>
        <div class="cgrp">${groups.map((G) => `<div>${G.g ? `<div class="gh">${esc(G.g)}</div>` : ""}<div class="gacts">${G.xs.map(uchip).join("")}</div></div>`).join("")}</div></details>`;
    }
    const acts = [
      pri ? chip(`data-pact="${pri.act}"`, pri.label, true) : "",
      A.remind ? chip('data-pact="remind"', T.m_remind) : "",
      A.off ? (A.armed ? chip('data-pact="switch_off" data-armed', T.tap_again, false, "mdi:gesture-double-tap") : chip('data-pact="switch_off"', T.m_switch_off)) : "",
      A.on ? chip('data-pact="switch_on"', T.m_switch_on) : "",
      ...(inMenu ? [] : mine.map(uchip)),
    ].filter(Boolean);
    // the head, the same in every tab: the drawing, the name, the state and what matters now, the round buttons
    const side = [
      inline ? "" : `<button class="x" title="${esc(T.close)}" aria-label="${esc(T.close)}">✕</button>`,
      ap.manual ? "" : chip(`id="pNotifs" class="ic" title="${esc(T.open_notifs)}" aria-label="${esc(T.chip_notifs)}"`, "", false, "mdi:bell-outline"),
      admin && !ap.manual ? chip(`id="pSettings" class="ic" title="${esc(T.settings)}" aria-label="${esc(T.settings)}"`, "", false, "mdi:cog-outline") : "",
      ap.device_id ? chip(`id="pDevice" class="ic" title="${esc(T.open_device)}" aria-label="${esc(T.chip_device)}"`, "", false, "mdi:devices") : "",
    ].filter(Boolean);
    const head = `<div class="ph"><div class="hwrap">${art}</div><div class="pht"><b id="pTitle">${esc(ap.name)}</b>
        <span class="st ${cls}"><span class="dot ${cls}"></span>${esc(word)}</span>${quick ? `<span class="pq" data-pw>${esc(quick)}</span>` : ""}
        ${this._heroHtml(ap, s, cy)}</div>${side.length ? `<div class="pside">${side.join("")}</div>` : ""}</div>`;
    const msg = this._msg[ap.id];
    const now = (acts.length || menu ? `<div class="pchips">${acts.join("")}${menu}</div>` : "") + (msg ? `<div class="res ${msg.ok ? "ok" : "err"}">${esc(msg.text)}</div>` : "");
    const statsName = ap.vacuum ? T.tab_cleans : ap.type === "3d_printer" ? T.tab_prints : T.tab_stats;
    const parts = this._panelInfo(ap, s, cy, art);
    const four = parts.cons && parts.sets;
    const tabList = [["info", T.tab_info], ["stats", four && statsName === T.tab_stats ? T.tab_stats_short : statsName],
      parts.cons ? ["cons", parts.consName] : null, parts.sets ? ["sets", T.settings, four && "mdi:cog-outline"] : null].filter(Boolean);
    const tabs = `<div class="ptabs" role="tablist">${tabList.map(([k, l, icon]) =>
      `<button class="ptab${k === tab ? " on" : ""}${icon ? " pti" : ""}" role="tab" aria-selected="${k === tab}" data-ptab="${k}"${icon ? ` title="${esc(l)}" aria-label="${esc(l)}"` : ""}${
        k === "cons" && parts.due ? ` title="${esc(parts.due.text)}"` : ""}>${
        icon ? `<ha-icon icon="${icon}"></ha-icon>` : esc(l)}${k === "cons" && parts.due ? `<i class="tdot ${parts.due.cls}" aria-label="${esc(parts.due.text)}"></i>` : ""}</button>`).join("")}</div>`;
    let body;
    if (tab === "info") {
      body = parts.info;
    } else if (tab === "cons") {
      body = parts.cons || parts.info;
    } else if (tab === "sets") {
      body = parts.sets || parts.info;
    } else if (!ap.power && (ap.vacuum || ap.cycle)) {
      body = !cy || cy.loading ? `<div class="empty">${esc(T.loading)}</div>`
        : cy.error ? this._readFailed(cy) : this._panelRuns(ap, cy, false);
    } else if (!ap.power) {
      body = `<div class="empty">${esc(ap.kind === "vacuum" ? T.no_power_vac : T.no_power)}</div>`;
    } else if (!cy || cy.loading) {
      body = `<div class="empty">${esc(T.loading)}</div>`;
    } else if (cy.error) {
      body = this._readFailed(cy);
    } else {
      body = this._panelStats(ap, cy, false);
    }
    let full = "";
    if (this._full === ap.id && tab === "stats" && cy && !cy.loading && !cy.error && (ap.power || ap.vacuum || ap.cycle)) {
      const title = `${ap.name} · ${statsName}`;
      full = `<div class="fsov" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="fs">
        <div class="fsh"><button class="x" data-full-close title="${esc(T.back)}" aria-label="${esc(T.back)}">←</button><b>${esc(title)}</b></div>
        ${ap.power ? this._panelStats(ap, cy, true) : this._panelRuns(ap, cy, true)}</div></div>`;
    }
    return `<div class="${inline ? "one" : `sheet st-${cls}`}"${inline ? "" : ' role="dialog" aria-modal="true" aria-labelledby="pTitle"'}>${head}${now}${tabs}${body}${full}</div>`;
  }

  /**
   * The chart of the month, full screen: a bar a cycle, the day under it (once a day), a dashed line for the
   * average, and a tap on a bar says that cycle under the chart.
   */
  _barsHtml(ap, month, val, avg, avgText, cls, tip) {
    const T = this._T();
    const esc = snEsc;
    const max = Math.max(1e-9, avg || 0, ...month.map(val));
    const sel = this._barSel && this._barSel.id === ap.id && month[this._barSel.i] ? this._barSel.i : -1;
    const bars = month.map((c, i) => `<button class="b ${cls(c)}${i === sel ? " on" : ""}" data-bar="${i}" style="height:${Math.max(4, Math.round(val(c) / max * 100))}%"
      title="${esc(tip(c))}" aria-label="${esc(tip(c))}" aria-pressed="${i === sel}"></button>`).join("");
    let prev = null;
    const days = month.map((c) => { const d = new Date(c.start).getDate(); const l = d !== prev ? d : ""; prev = d; return `<span>${l}</span>`; }).join("");
    const line = avg ? `<i class="avgl" style="bottom:${Math.round(avg / max * 100)}%"><span>${esc(T.avg_line.replace("{v}", avgText))}</span></i>` : "";
    return `<div class="bars">${bars}${line}</div><div class="bdays" aria-hidden="true">${days}</div>
      <div class="bsel${sel < 0 ? " hint" : ""}">${esc(sel < 0 ? T.tap_bar : tip(month[sel]))}</div>`;
  }

  /** Under the periods: the button that opens the chart, the days and the last cycles full screen. */
  _seeChart() {
    const T = this._T();
    return `<button class="chip seec" data-full><ha-icon icon="mdi:chart-bar"></ha-icon>${snEsc(T.see_chart)}</button>`;
  }

  /** The history could not be read: why, that it is tried again, and a button to try now. */
  _readFailed(cy) {
    const T = this._T();
    return `<div class="empty">⚠ ${snEsc(T.read_failed.replace("{e}", cy.error))}<br><button class="chip" data-retry>${snEsc(T.retry)}</button></div>`;
  }

  _panelStats(ap, cy, full) {
    const T = this._T();
    const esc = snEsc;
    const tiles = snApplPeriods(cy, Date.now()).map((pd) => {
      let kwh = pd.kwh, n = pd.cycles;
      if (pd.key === "today" && ap.energy_today) { const v = parseFloat(this._st(ap.energy_today)); if (Number.isFinite(v)) kwh = v; }
      if (pd.key === "month" && ap.cycles_month) { const v = parseInt(this._st(ap.cycles_month), 10); if (Number.isFinite(v)) n = v; }
      const cost = this._fmtCost(kwh);
      return `<div class="tile"><span class="tl">${esc(T["p_" + pd.key])}</span><b>${esc(this._fmtKwh(kwh) || "0 kWh")}</b>
        <span class="ts">${esc(`${n} ${n === 1 ? T.cycle1 : T.cycles}`)}${cost ? ` · ${esc(cost)}` : ""}</span></div>`;
    }).join("");
    if (!full) return `<div class="tiles">${tiles}</div>${this._seeChart()}`;
    const types = cy.types;
    const month = this._month(cy);
    // an hourly (coarse) cycle looks longer than it was: by its energy instead
    const kwhSplit = types.split ? (types.short.kwh + types.long.kwh) / 2 : 0;
    const kind = (c) => (c.anomalous ? "anom" : !types.split ? "short"
      : (c.coarse ? (c.kwh || 0) >= kwhSplit : c.end - c.start >= types.split) ? "long" : "short");
    const tip = (c) => [this._fmtTime(c.start), this._fmtDur(c.end - c.start), this._fmtKwh(c.kwh), c.kwh > 0.005 ? this._fmtCost(c.kwh) : "",
      c.anomalous ? T.anomalous : ""].filter(Boolean).join(" · ");
    const usual = month.filter((c) => !c.anomalous && c.kwh != null);
    const avgK = usual.length ? usual.reduce((x, c) => x + c.kwh, 0) / usual.length : 0;
    const bars = this._barsHtml(ap, month, (c) => c.kwh || 0, avgK > 0.005 ? avgK : 0, this._fmtKwh(avgK), kind, tip);
    const leg = [];
    if (types.split) {
      leg.push(`<span><i class="sw short"></i>${esc(T.short)} · ${esc(T.avg.replace("{d}", this._fmtDur(types.short.dur)).replace("{k}", this._fmtKwh(types.short.kwh)))}</span>`);
      leg.push(`<span><i class="sw long"></i>${esc(T.long)} · ${esc(T.avg.replace("{d}", this._fmtDur(types.long.dur)).replace("{k}", this._fmtKwh(types.long.kwh)))}</span>`);
    } else if (types.all) {
      leg.push(`<span><i class="sw short"></i>${esc(T.avg.replace("{d}", this._fmtDur(types.all.dur)).replace("{k}", this._fmtKwh(types.all.kwh)))}</span>`);
    }
    if (month.some((c) => c.anomalous)) leg.push(`<span><i class="sw anom"></i>${esc(T.anomalous)}</span>`);
    const rows = cy.done.slice(-8).reverse().map((c) => `<tr class="${c.anomalous ? "anom" : ""}"><td>${esc(this._fmtTime(c.start))}</td>
        <td>${esc(this._fmtDur(c.end - c.start))}${c.anomalous ? " ⚠" : ""}</td><td>${esc(this._fmtKwh(c.kwh))}</td>${this._price() != null ? `<td>${esc(this._fmtCost(c.kwh))}</td>` : ""}</tr>`).join("");
    return this._fullHtml({ per: T.per_cycle, month, bars, leg, noneM: T.no_cycle_month, days: this._daysHtml(cy, T.col_cycles, "kwh"),
      last: T.last_cycles, rows, cols: `<th>kWh</th>${this._price() != null ? `<th>${esc(T.col_cost)}</th>` : ""}`, none: T.no_cycle,
      foot: cy.coarse ? `<div class="fine">${esc(T.coarse)}</div>` : "" });
  }

  /** 1.0.0: the cycles started this month (the chart of the full screen). */
  _month(cy) {
    const mStart = new Date(); mStart.setDate(1); mStart.setHours(0, 0, 0, 0);
    return cy.done.filter((c) => c.start >= mStart.getTime());
  }

  /** 1.0.0: the full screen of _panelStats and _panelRuns - the chart, the 7 days, the last ones in a table. */
  _fullHtml(o) {
    const T = this._T();
    const esc = snEsc;
    return `<div class="sub">${esc(o.per)}</div>
      ${o.month.length ? `${o.bars}<div class="leg">${o.leg.join("")}</div>` : `<div class="empty">${esc(o.noneM)}</div>`}
      ${o.days}
      <div class="sub">${esc(o.last)}</div>
      ${o.rows ? `<table class="tb"><thead><tr><th>${esc(T.col_start)}</th><th>${esc(T.col_dur)}</th>${o.cols}</tr></thead><tbody>${o.rows}</tbody></table>`
        : `<div class="empty">${esc(o.none)}</div>`}
      ${o.foot}`;
  }

  /** The last 7 days, one row a day (today first): runs, time, and energy and cost, or area, or filament. */
  _daysHtml(cy, runsLabel, what) {
    const T = this._T();
    const esc = snEsc;
    const days = snApplDays(cy, Date.now());
    const max = Math.max(1, ...days.map((d) => what === "kwh" ? d.kwh : d.ms));
    const cost = what === "kwh" && this._price() != null;
    // no filament column on a device that has none (an oven): the bar goes with the time
    const third = !(what === "weight" && !days.some((d) => d.weight != null));
    const val = (d) => what === "kwh" ? this._fmtKwh(d.kwh) || "0 kWh"
      : what === "area" ? (d.area != null ? `${Math.round(d.area)} m²` : "—") : (d.weight != null ? `${d.weight.toLocaleString(this._loc(), { maximumFractionDigits: 1 })} g` : "—");
    const rows = days.map((d) => {
      const pct = Math.round((what === "kwh" ? d.kwh : d.ms) / max * 100);
      return `<tr><td>${esc(new Date(d.t).toLocaleDateString(this._loc(), { weekday: "short", day: "numeric" }))}</td><td>${d.n}</td>
        ${third ? `<td>${esc(d.ms > 0 ? this._fmtDur(d.ms) : "—")}</td><td><span class="dbar"><i style="width:${pct}%"></i></span>${esc(val(d))}</td>`
    : `<td><span class="dbar"><i style="width:${pct}%"></i></span>${esc(d.ms > 0 ? this._fmtDur(d.ms) : "—")}</td>`}
        ${cost ? `<td>${esc(d.kwh > 0.005 ? this._fmtCost(d.kwh) : "—")}</td>` : ""}</tr>`;
    }).join("");
    const head = what === "kwh" ? T.col_energy : what === "area" ? T.col_area : T.col_fil;
    return `<div class="sub">${esc(T.last7)}</div>
      <table class="tb days"><thead><tr><th>${esc(T.col_day)}</th><th>${esc(runsLabel)}</th><th>${esc(T.col_time)}</th>${third ? `<th>${esc(head)}</th>` : ""}${cost ? `<th>${esc(T.col_cost)}</th>` : ""}</tr></thead>
      <tbody>${rows}</tbody></table>`;
  }

  /** The overview: the drawing and the state, the cycle under way or the last one, what the device says, the buttons for now. */
  _panelInfo(ap, s, cy, art) {
    const T = this._T();
    const esc = snEsc;
    const facts = [];
    const sets = [];
    const cons = [];
    const maint = [];
    const btn = (eid, v) => `<button class="fv" data-more="${esc(eid)}" title="${esc(T.open_entity)}">${v}</button>`;
    const dt = (k, icon) => `<dt><ha-icon icon="${esc(icon || "mdi:information-outline")}"></ha-icon>${esc(k)}</dt>`;
    const fact = (k, v, cls, eid, into, icon) => {
      if (v == null || v === "") return;
      (into || facts).push(`${dt(k, icon)}<dd${cls ? ` class="${cls}"` : ""}>${eid ? btn(eid, v) : v}</dd>`);
    };
    const fmt = (st) => esc(this._hass.formatEntityState ? this._hass.formatEntityState(st)
      : `${st.state}${st.attributes.unit_of_measurement ? " " + st.attributes.unit_of_measurement : ""}`);
    // the cycle in four boxes: the one under way, or the last
    let strip = "";
    const now = Date.now();
    const box = (cells) => `<div class="lstrip" style="grid-template-columns:repeat(${cells.length},minmax(0,1fr))">${cells.map(([k, v, v2]) =>
      `<div><span class="k">${esc(k)}</span><b>${esc(v)}</b>${v2 ? `<span class="v2">${esc(v2)}</span>` : ""}</div>`).join("")}</div>`;
    const money = (kwh) => kwh != null && kwh > 0.005 ? this._fmtCost(kwh) : "";
    const avg = cy && cy.types && cy.types.all;
    if (s.status === "running") {
      if (s.since) {
        const kwh = cy && cy.current ? cy.current.kwh : null;
        strip = box([[T.col_start, this._fmtHm(s.since)], [T.col_dur, this._fmtDur(now - s.since), T.so_far],
          kwh != null && kwh > 0.005 ? [T.col_energy, this._fmtKwh(kwh), T.so_far] : null, money(kwh) ? [T.col_cost, money(kwh), T.so_far] : null].filter(Boolean));
      }
    } else {
      const lr = this._lastRun(ap, s);
      if (lr && this._heroLast(ap, s, cy)) {
        // already beside the drawing
      } else if (lr) {
        const day = this._fmtTime(lr.start).replace(this._fmtHm(lr.start), "").trim();
        strip = box([[T.col_start, this._fmtHm(lr.start), `${day ? day + " " : ""}→ ${this._fmtHm(lr.end)}`], [T.col_dur, this._fmtDur(lr.end - lr.start)],
          lr.kwh != null && lr.kwh > 0.005 ? [T.col_energy, this._fmtKwh(lr.kwh)] : null, money(lr.kwh) ? [T.col_cost, money(lr.kwh)] : null].filter(Boolean));
      } else fact(T.last_run, esc(this._summary(ap, s)), "", null, null, "mdi:history");
      // idle, the average is beside the drawing
      if (avg && !["idle", "off"].includes(s.status)) fact(T.avg_run, esc([this._fmtDur(avg.dur), avg.kwh > 0.005 ? this._fmtKwh(avg.kwh) : ""].filter(Boolean).join(" · ")), "", null, null, "mdi:timer-outline");
    }
    const notes = this._notesLine(s);
    if (notes) fact(T.reminders_h, esc(notes), "", null, null, "mdi:bell-outline");
    if (s.errorText && s.status !== "error") fact(T.error_h, esc(s.errorText), "bad", null, null, "mdi:alert-circle-outline");
    for (const e of ap.ents || snApplDeviceEntities(this._hass, ap.device_id)) {
      const st = this._hass.states[e.entity_id];
      if (!st || ["unknown", "unavailable"].includes(st.state)) continue;
      const k = e.translation_key || "";
      if (/^lifespan/.test(k)) {
        const pct = parseFloat(st.state);
        if (Number.isFinite(pct)) cons.push({ id: e.entity_id, full: snApplShortName(st, ap), pct: Math.round(pct) });
      } else if (SN_APPL_INFO_KEYS.includes(k)) fact(SN_APPL_KEY_NAMES[k] ? T[SN_APPL_KEY_NAMES[k]] : snApplShortName(st, ap), fmt(st), "", e.entity_id, null, snApplEntIcon(e.entity_id, st));
    }
    const due = [];
    snApplMaints(this._hass, ap).forEach((m, i) => {
      if (!m) return;
      const of = Number.isFinite(m.done) && m.every > 0 ? `${T.maint_of.replace("{d}", Math.round(m.done)).replace("{e}", Math.round(m.every))} · ` : "";
      const bar = m.pct != null ? `<span class="mbar${m.due ? " bad" : m.near ? " wrn" : ""}"><i style="width:${Math.max(2, Math.round(m.pct))}%"></i></span>` : "";
      const btn = ap.maint[i].done ? `<button class="chip mdone" data-maint="${i}">${esc(T.maint_done)}</button>` : "";
      maint.push(`${dt(m.name, "mdi:wrench-outline")}<dd${m.due ? ' class="bad"' : m.near ? ' class="wrn"' : ""}>${esc(of + snApplMaintWhen(T, m))}${bar}${btn}</dd>`);
      if (m.near) due.push({ t: m.name, w: snApplMaintWhen(T, m), bad: m.due });
    });
    for (const i of ap.info || []) {
      // a value that says nothing ("None" from an oven at rest, unknown) is not a row
      const ids = i.ids.filter((id) => this._hass.states[id] && !["unknown", "unavailable", "none", ""].includes(String(this._hass.states[id].state).toLowerCase()));
      if (!ids.length) continue;
      // what can be changed (a time, a level, a switch) goes under Settings, folded
      const into = ids.some((id) => SN_APPL_SET_DOMAINS.includes(id.split(".")[0])) ? sets : facts;
      into.push(`${dt(i.name || snApplShortName(this._hass.states[ids[0]], ap), snApplEntIcon(ids[0], this._hass.states[ids[0]]))}<dd>${ids.map((id) => btn(id, fmt(this._hass.states[id]))).join(" – ")}</dd>`);
    }
    if (ap.manual) fact(T.source_h, esc(T.manual_src.replace("{w}", this._fmtW(ap.threshold))), "", null, sets, "mdi:hand-back-right-outline");
    // consumables: short names, unless two would read the same
    const short = cons.map((c) => snApplConsName(c.full));
    const grid = cons.map((c, i) => {
      const name = short.filter((n) => n === short[i]).length > 1 ? c.full : short[i];
      const cls = c.pct <= 2 ? " bad" : c.pct < 10 ? " wrn" : "";
      return `<button class="ci${cls}" data-more="${esc(c.id)}" title="${esc(c.full)}"><span class="cn">${esc(name)}</span><b>${c.pct}%</b>
        <span class="cb"><i style="width:${Math.max(2, Math.min(100, c.pct))}%"></i></span></button>`;
    }).join("");
    cons.forEach((c, i) => { if (c.pct < 10) due.push({ t: short.filter((n) => n === short[i]).length > 1 ? c.full : short[i], w: `${c.pct}%`, bad: c.pct <= 2 }); });
    const consName = cons.length ? T.cons_h : T.maint_tab;
    // "Maintenance: in 3 cycles", not "Maintenance: Maintenance in 3 cycles"
    due.forEach((d) => { d.t = d.t.toLowerCase() === consName.toLowerCase() ? d.w : `${d.t} ${d.w}`; });
    // what is worn or due: a dot on its tab, what it is in the dot's tooltip
    const dueTab = due.length ? { cls: due.some((d) => d.bad) ? "bad" : "wrn", text: due.map((d) => d.t).join(" · ") } : null;
    const info = `<div class="pinfo">${strip}
      ${facts.length ? `<dl class="facts two">${facts.join("")}</dl>` : ""}</div>`;
    const consHtml = maint.length || grid ? `<div class="pinfo">${maint.length ? `<dl class="facts">${maint.join("")}</dl>` : ""}
      ${grid ? `<div class="csec">${maint.length ? `<div class="ch">${esc(T.cons_h)}</div>` : ""}<div class="cgrid">${grid}</div></div>` : ""}</div>` : "";
    const setsHtml = sets.length ? `<div class="pinfo"><dl class="facts">${sets.join("")}</dl></div>` : "";
    return { info, cons: consHtml, consName, sets: setsHtml, due: dueTab };
  }

  /** A robot or a device of its own (a 3D printer): cleanings / prints in place of energy - the same tiles, bars and table. */
  _panelRuns(ap, cy, full) {
    const T = this._T();
    const esc = snEsc;
    const w = ap.vacuum ? { one: T.clean1, many: T.cleans, per: T.per_clean, last: T.last_cleans, none_m: T.no_clean_month, none: T.no_clean, note: T.vac_hist }
      : ap.type === "3d_printer" ? { one: T.print1, many: T.prints, per: T.per_print, last: T.last_prints, none_m: T.no_print_month, none: T.no_print, note: T.dev_hist }
        : { one: T.cycle1, many: T.cycles, per: T.per_run, last: T.last_cycles, none_m: T.no_cycle_month, none: T.no_cycle, note: T.dev_hist };
    const m2 = (v) => v == null ? "" : `${Math.round(v).toLocaleString(this._loc())} m²`;
    const g = (v) => v == null ? "" : `${v.toLocaleString(this._loc(), { maximumFractionDigits: v < 10 ? 1 : 0 })} g`;
    const tiles = snApplRunPeriods(cy, Date.now()).map((pd) => {
      const n = pd.cycles;
      const sub = [pd.ms > 0 ? this._fmtDur(pd.ms) : "", m2(pd.area), g(pd.weight), pd.failed ? `${pd.failed} ⚠` : ""].filter(Boolean).join(" · ");
      return `<div class="tile"><span class="tl">${esc(T["p_" + pd.key])}</span><b>${esc(`${n} ${n === 1 ? w.one : w.many}`)}</b>
        <span class="ts">${esc(sub || "—")}</span></div>`;
    }).join("");
    if (!full) return `<div class="tiles">${tiles}</div>${this._seeChart()}`;
    const month = this._month(cy);
    const tipOf = (c) => [this._fmtTime(c.start), this._fmtDur(c.end - c.start), m2(c.area), g(c.weight), c.name || "", c.failed ? T.failed : ""].filter(Boolean).join(" · ");
    const okM = month.filter((c) => !c.failed);
    const avgD = okM.length ? okM.reduce((x, c) => x + (c.end - c.start), 0) / okM.length : 0;
    const bars = this._barsHtml(ap, month, (c) => c.end - c.start, avgD, this._fmtDur(avgD), (c) => c.failed ? "anom" : "short", tipOf);
    const ok = cy.done.filter((c) => !c.failed);
    const avg = (k) => { const v = ok.filter((c) => c[k] != null); return v.length ? v.reduce((x, c) => x + c[k], 0) / v.length : null; };
    const leg = [];
    if (cy.types.all) leg.push(`<span><i class="sw short"></i>${esc([T.avg_clean.replace("{d}", this._fmtDur(cy.types.all.dur)), m2(avg("area")), g(avg("weight"))].filter(Boolean).join(" · "))}</span>`);
    if (month.some((c) => c.failed)) leg.push(`<span><i class="sw anom"></i>${esc(T.failed)}</span>`);
    const area = cy.done.some((c) => c.area != null);
    const fil = cy.done.some((c) => c.weight != null);
    const rows = cy.done.slice(-8).reverse().map((c) => `<tr class="${c.failed ? "anom" : ""}"${c.name ? ` title="${esc(c.name)}"` : ""}><td>${esc(this._fmtTime(c.start))}</td>
        <td>${esc(this._fmtDur(c.end - c.start))}${c.failed ? ` · ${esc(T.failed)}` : ""}</td>${area ? `<td>${esc(m2(c.area))}</td>` : ""}${fil ? `<td>${esc(g(c.weight))}</td>` : ""}</tr>`).join("");
    const days = Math.max(1, Math.round((Date.now() - cy.histFrom) / 86400000));
    return this._fullHtml({ per: w.per, month, bars, leg, noneM: w.none_m,
      days: this._daysHtml(cy, ap.vacuum ? T.tab_cleans : ap.type === "3d_printer" ? T.tab_prints : T.col_cycles, ap.vacuum ? "area" : "weight"),
      last: w.last, rows, cols: `${area ? `<th>${esc(T.col_area)}</th>` : ""}${fil ? `<th>${esc(T.col_fil)}</th>` : ""}`, none: w.none,
      foot: `<div class="fine">${esc(w.note.replace("{n}", days))}</div>` });
  }
}

/* ── Appliances: data shared by every appliances card on the page ───────── */

// Autonotify's notification buttons, each followed by the entry id (const.py ACTION_*)
const SN_APPL_ACTIONS = { finished: "APPLIANCE_FINISHED_", remind: "APPLIANCE_REMIND_", switch_off: "APPLIANCE_SWITCH_OFF_" };
// the one entry that is not an appliance (const.py DISCOVERY_TITLE, English only)
const SN_APPL_DISCOVERY = "Automatic discovery";
// Autonotify's words for a type, from its translations (en, it), longest first
const SN_APPL_WORDS = [
  ["deumidificatore", "dehumidifier"], ["dehumidifier", "dehumidifier"], ["scaldabagno", "boiler"], ["water heater", "boiler"],
  ["boiler", "boiler"],
  ["washer dryer", "washer_dryer"], ["washer-dryer", "washer_dryer"], ["dish washer", "dishwasher"], ["tumble dryer", "dryer"],
  ["washing machine", "washer"], ["lavastoviglie", "dishwasher"], ["piano cottura", "hob"], ["aspirapolvere", "cleaning_robot"],
  ["asciugatrice", "dryer"], ["dishwasher", "dishwasher"], ["lavasciuga", "washer_dryer"], ["microwave", "microwave"],
  ["microonde", "microwave"], ["bollitore", "kettle"], ["extractor", "hood"], ["lavatrice", "washer"], ["cooktop", "hob"],
  ["vacuum", "cleaning_robot"], ["coffee", "coffee_maker"], ["washer", "washer"], ["kettle", "kettle"], ["dryer", "dryer"],
  ["caffè", "coffee_maker"], ["caffe", "coffee_maker"], ["forno", "oven"], ["cappa", "hood"], ["oven", "oven"],
  ["wash", "washer"], ["hood", "hood"], ["hob", "hob"],
];
// what the overview shows of a device, besides battery, error and consumables (by translation key)
// info: entities that are settings rather than readings - folded in the overview
// the program and the phase of a cycle, by translation key
const SN_APPL_PROG_KEYS = ["program", "selected_program", "active_program", "programme", "program_name", "washer_program", "dryer_program"];
const SN_APPL_PHASE_KEYS = ["program_phase", "process_phase", "phase", "program_step", "job_state", "washer_job_state", "dryer_job_state", "current_stage"];
// the colour of the progress bar by phase, from its words in the languages of the card
const SN_APPL_PHASE_COLORS = [
  [/rins|risciac|spül|spuel|rinç|aclar|spoel|płuk/i, "#4fc3f7"],
  [/spin|centrif|schleud|essor|wiro/i, "#9575cd"],
  [/dry|asciug|trock|séch|sech|secad|droog|susz/i, "#fb8c00"],
  [/cool|raffredd|abkühl|refroid|enfri|afkoel/i, "#26c6da"],
  [/heat|riscald|aufheiz|chauff|calent|cook|bake|cottura|roast/i, "#f4511e"],
];
const SN_APPL_HOLD = 15 * 60000; // a short drop of the connection keeps the last state this long
const snApplHeld = new Map();
// past the grace period, this long more with the plug at rest and no cycle in the statistics: a "live" left
// as the newest notification of Autonotify (its end lost, Home Assistant restarted) no longer says it runs
const SN_APPL_LIVE_STALE = 10 * 60000;

/**
 * Whether the newest "live" of Autonotify is a leftover: the plug draws no more than the threshold now, the
 * statistics have no cycle under way and the "live" is older than the grace period and SN_APPL_LIVE_STALE.
 * Unknown power or statistics not read yet: not a leftover, the archive is believed.
 */
function snApplLiveStale(ap, p, cy, ev, now) {
  const w = p ? parseFloat(p.state) : NaN;
  if (!Number.isFinite(w) || w > ap.threshold) return false;
  if (!cy || cy.loading || !cy.bins || cy.current) return false;
  const live = ev && ev.find((e) => e.kind === "live");
  return !!live && now - live.t > (ap.grace || 0) + SN_APPL_LIVE_STALE;
}

/** Whether the plug has drawn no more than the threshold for longer than the grace period (since it last changed). */
function snApplAtRest(ap, p, now) {
  const w = p ? parseFloat(p.state) : NaN;
  const at = p ? Date.parse(p.last_changed) : NaN;
  return Number.isFinite(w) && w <= ap.threshold && Number.isFinite(at) && now - at > (ap.grace || 0);
}
const SN_APPL_SET_DOMAINS = ["input_number", "input_datetime", "input_boolean", "input_select", "input_text", "number", "select",
  "automation", "humidifier", "switch", "time", "datetime", "text", "timer"];
// the device's own entities whose names are long or English only: a short word of ours
const SN_APPL_KEY_NAMES = { station_state: "k_station" };
const SN_APPL_INFO_KEYS = ["station_state", "print_progress", "program_progress", "current_layer", "nozzle_temp", "bed_temp",
  "subtask_name", "door", "remote_control", "active_program", "selected_program"];
// what makes a device an appliance with its own state (Home Connect, Bambu Lab, ...)
const SN_APPL_DEVICE_KEYS = ["operation_state", "print_status", "program_progress", "print_progress"];
// a robot's totals (long-term statistics) and the area of its last cleaning, by translation key
const SN_APPL_VAC_KEYS = { count: ["total_stats_cleanings", "total_cleaning_count", "total_clean_count"],
  time: ["total_stats_time", "total_cleaning_time", "total_clean_time"], area: ["total_stats_area", "total_cleaning_area", "total_clean_area"],
  last_area: ["stats_area", "cleaning_area", "last_clean_area"] };
const SN_APPL_SAME_RUN = 45 * 60000; // a robot back on its dock (mop washing) this long is still on the same cleaning
const SN_APPL_UNNAMED = 40; // the newest archive rows without an appliance's name read in full, for their tag
const SN_APPL_RETRY = 15000; // a failed history read is tried again after this, then less often
// a history read waits this long: Home Assistant busy (a backup at night) answers in minutes, and a read
// abandoned early is still computed there - trying again sooner only adds to its load
const SN_APPL_READ_MS = 120000;
const SN_APPL_VAC_DAYS = 30; // the state history read for the single cleanings / prints / cycles
// the states of a run: a robot's, and a device's (Home Connect operation_state, Bambu Lab print_status)
const SN_APPL_RUN_VAC = ["cleaning", "returning", "paused"];
const SN_APPL_RUN_DEV = ["run", "running", "prepare", "pause", "actionrequired", "init", "slicing"];
const SN_APPL_FAILED = ["failed", "error", "aborting", "aborted"];
// const.py TYPE_ICONS
const SN_APPL_ICONS = {
  dehumidifier: "mdi:air-humidifier", boiler: "mdi:water-boiler", dishwasher: "mdi:dishwasher", washer: "mdi:washing-machine", washer_dryer: "mdi:washing-machine", dryer: "mdi:tumble-dryer",
  oven: "mdi:stove", hob: "mdi:pot-steam", hood: "mdi:fan", coffee_maker: "mdi:coffee-maker", cleaning_robot: "mdi:robot-vacuum",
  air_conditioner: "mdi:air-conditioner", "3d_printer": "mdi:printer-3d", microwave: "mdi:microwave", kettle: "mdi:kettle",
};
// platforms whose power is estimated or derived, never the appliance's own (const.py DERIVED_POWER_PLATFORMS)
const SN_APPL_DERIVED = new Set(["powercalc", "template", "integration", "utility_meter", "group", "min_max", "statistics", "derivative", "filter"]);
// Autonotify's message for a stuck vacuum (const.py STUCK_MESSAGES)
const SN_APPL_STUCK = [/ needs help$/i, / ha bisogno di aiuto$/i];
// a finished cycle not marked as emptied stays "to empty" this long at most
const SN_APPL_DONE_MAX = 24 * 3600000;
const SN_APPL_STALE = 2 * 3600000; // waiting to be emptied for longer: the drawing insists
const SN_APPL_FINE_DAYS = 10;
const SN_APPL_KEY = "supernotify-appliances-stats-v1";
const SN_APPL_STORE = snStore(SN_APPL_KEY, () => ({}), (c) => !!c && typeof c === "object");
// cycle detection on the statistics when Autonotify's own settings are out of reach (override per appliance)
const SN_APPL_DEFAULTS = { threshold: 5, grace_period: 300, min_duration: 300 };

/** Untracked read of a state (snTrackedHass notes `get`, not property descriptors). */
function snApplRaw(hass, id) {
  const d = hass && hass.states && Object.getOwnPropertyDescriptor(hass.states, id);
  return d ? d.value : undefined;
}

/** "Deumidificatore Sala" -> "deumidificatore_sala": the id of a device added by hand. */
function snApplSlug(name) {
  return String(name).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}

function snApplType(name) {
  const low = String(name || "").toLowerCase();
  const hit = SN_APPL_WORDS.find(([w]) => low.includes(w));
  return hit ? hit[1] : null;
}

function snApplEmptiable(ap) {
  return ["washer", "washer_dryer", "dryer", "dishwasher"].includes(ap.type) || (ap.kind === "power" && !ap.type);
}

function snApplSettingsUrl(ap) {
  return `/config/integrations/integration/appliance_autonotify#config_entry=${encodeURIComponent(ap.id)}`;
}

function snApplArchiveUrl() {
  const seg = String((window.location && window.location.pathname) || "").split("/")[1] || "lovelace";
  return `/${seg}/archive`;
}

/** The device named like the entry (name_by_user first), preferring one with `want` entities. */
function snApplDevice(hass, name, want) {
  const low = String(name || "").trim().toLowerCase();
  const devs = Object.values(hass.devices || {}).filter((d) => d && String(d.name_by_user || d.name || "").trim().toLowerCase() === low);
  if (devs.length < 2 || !want) return devs[0] || null;
  return devs.find((d) => Object.values(hass.entities || {}).some((e) => e.device_id === d.id && want(e))) || devs[0];
}

function snApplDeviceEntities(hass, devId) {
  return devId ? Object.values(hass.entities || {}).filter((e) => e && e.device_id === devId) : [];
}

/**
 * One Autonotify entry as an appliance: kind (power | vacuum | device), its entities and settings.
 * `over` is the card's `appliances:` entry for it (by entry id or title).
 */
function snApplResolve(hass, entry, over) {
  const o = over || {};
  const name = o.name || entry.title;
  const ap = { id: entry.entry_id, name, title: entry.title, type: o.type || snApplType(entry.title),
    switch_off: o.switch_off_button, energy_today: o.energy_today, cycles_month: o.cycles_month,
    threshold: +(o.threshold ?? SN_APPL_DEFAULTS.threshold), grace: +(o.grace_period ?? SN_APPL_DEFAULTS.grace_period) * 1000,
    minDur: +(o.min_duration ?? SN_APPL_DEFAULTS.min_duration) * 1000 };
  const ents = Object.values(hass.entities || {});
  const dev = o.device_id ? (hass.devices || {})[o.device_id]
    : snApplDevice(hass, entry.title, (e) => /^vacuum\./.test(e.entity_id) || SN_APPL_DEVICE_KEYS.includes(e.translation_key));
  const onDev = dev ? snApplDeviceEntities(hass, dev.id) : [];
  const vac = o.vacuum || (onDev.find((e) => /^vacuum\./.test(e.entity_id)) || {}).entity_id;
  if (vac) {
    ap.kind = "vacuum";
    ap.vacuum = vac;
    ap.type = ap.type || "cleaning_robot";
    if (o.dock != null) ap.dock = o.dock !== false;
    ap.device_id = dev ? dev.id : (ents.find((e) => e.entity_id === vac) || {}).device_id;
    const vEnts = snApplDeviceEntities(hass, ap.device_id);
    const vk = (keys) => (vEnts.find((e) => keys.includes(e.translation_key)) || {}).entity_id;
    ap.vstats = { count: vk(SN_APPL_VAC_KEYS.count), time: vk(SN_APPL_VAC_KEYS.time), area: vk(SN_APPL_VAC_KEYS.area), last_area: vk(SN_APPL_VAC_KEYS.last_area) };
  } else if (o.power_entity || !onDev.some((e) => SN_APPL_DEVICE_KEYS.includes(e.translation_key))) {
    ap.kind = "power";
    ap.power = o.power_entity || snApplFindPower(hass, entry.title);
    const pe = ap.power && ents.find((e) => e.entity_id === ap.power);
    ap.device_id = pe && pe.device_id;
    const mates = snApplDeviceEntities(hass, ap.device_id);
    ap.switch = o.switch_entity || (mates.find((e) => /^switch\./.test(e.entity_id) && !e.entity_category && !e.hidden) || {}).entity_id;
  } else {
    ap.kind = "device";
    ap.device_id = dev.id;
    const key = (k) => (onDev.find((e) => e.translation_key === k) || {}).entity_id;
    ap.cycle = key("operation_state") || key("print_status");
    ap.progress = key("program_progress") || key("print_progress");
    ap.remaining = key("remaining_time");
    ap.finish = key("program_finish_time") || key("end_time");
    ap.vstats = { time: key("total_usage_hours"), weight: key("print_weight"), name: key("subtask_name") };
    if (!ap.type && onDev.some((e) => e.platform === "bambu_lab")) ap.type = "3d_printer";
  }
  if (o.remaining) ap.remaining = o.remaining;
  // entities shown in the overview: "sensor.x" or { entity, name }
  if (o.info) ap.info = [].concat(o.info).filter(Boolean).map((i) => (typeof i !== "object" ? { ids: [String(i)] }
    : { ids: [].concat(i.entities || i.entity).filter(Boolean).map(String), name: i.name }));
  // buttons of your own: { entity } or { name, icon, tap_action, confirmation }
  if (o.actions) ap.actions = [].concat(o.actions).filter((a) => a && typeof a === "object" && (a.entity || a.tap_action));
  if (o.switch_on_button === false) ap.switch_on = false;
  if (o.commands_menu != null) ap.commands_menu = String(o.commands_menu);
  // maintenance every N cycles: [{ name, count (done since the last one) or left, every, done, warn_before }]
  if (o.maintenance) ap.maint = [].concat(o.maintenance).filter((m) => m && typeof m === "object" && (m.count != null || m.left != null));
  // the cycles from a state (an oven's "Running") instead of the power, unless a power_entity is given too
  if (o.cycle_entity) {
    ap.cycle = o.cycle_entity;
    if (!o.power_entity) {
      ap.kind = "device";
      delete ap.power;
      ap.vstats = ap.vstats || {};
      if (!ap.device_id) ap.device_id = (ents.find((e) => e.entity_id === o.cycle_entity) || {}).device_id;
    }
  }
  if (o.entity) ap.entity = o.entity;
  // the program and its phase: given, or the device's own (Home Connect, SmartThings, Miele...)
  const pEnts = snApplDeviceEntities(hass, ap.device_id);
  const tk = (keys) => (pEnts.find((e) => keys.includes(e.translation_key)) || {}).entity_id;
  ap.program = o.program || tk(SN_APPL_PROG_KEYS);
  ap.phase = o.phase || tk(SN_APPL_PHASE_KEYS);
  if (!ap.power && o.power_entity) ap.power = o.power_entity;
  // 1.0.0 (perf): the device's entities, kept (the list is cached until hass.entities changes)
  ap.ents = pEnts;
  // the vacuum and the device kinds: a power sensor of their own only when given
  ap.icon = o.icon || SN_APPL_ICONS[ap.type] || (ap.kind === "vacuum" ? "mdi:robot-vacuum" : "mdi:power-plug-outline");
  return ap;
}

/**
 * A maintenance now: the cycles done since the last one, every how many, how many are left, and whether
 * it is near (within `warn_before`, a tenth of the period by default) or due. null when nothing is readable.
 */
function snApplMaint(hass, m) {
  const ent = (v) => typeof v === "string" && /^[a-z_]+\.[a-z0-9_]+$/.test(v) ? hass.states[v] : null;
  const num = (v) => { if (v == null) return NaN; const st = ent(v); return st ? parseFloat(st.state) : parseFloat(v); };
  const every = num(m.every);
  let done = num(m.count);
  let left = num(m.left);
  if (!Number.isFinite(left) && Number.isFinite(done) && every > 0) left = every - done;
  if (!Number.isFinite(done) && Number.isFinite(left) && every > 0) done = every - left;
  if (!Number.isFinite(left)) return null;
  left = Math.round(left);
  const warn = m.warn_before != null ? +m.warn_before : Math.max(1, Math.ceil((every > 0 ? every : 10) / 10));
  const src = ent(m.count) || ent(m.left);
  return { name: m.name || (src && src.attributes.friendly_name) || "?", done, every, left, due: left <= 0, near: left <= warn,
    pct: every > 0 && Number.isFinite(done) ? Math.max(0, Math.min(100, done / every * 100)) : null };
}

const snApplMaints = (hass, ap) => (ap.maint || []).map((m) => snApplMaint(hass, m));

function snApplMaintWhen(T, x) {
  return x.due ? T.maint_due : x.left === 1 ? T.maint_next : T.maint_in.replace("{c}", x.left);
}

/** The power sensor a plug of that name reports, never a derived one (Powercalc, template, ...). */
function snApplFindPower(hass, title) {
  const low = String(title || "").toLowerCase();
  if (!low) return undefined;
  let best = null;
  for (const e of Object.values(hass.entities || {})) {
    if (!e || !/^sensor\./.test(e.entity_id) || SN_APPL_DERIVED.has(e.platform)) continue;
    const st = snApplRaw(hass, e.entity_id);
    const a = (st && st.attributes) || {};
    if (a.device_class !== "power") continue;
    const dev = e.device_id && (hass.devices || {})[e.device_id];
    const dname = String((dev && (dev.name_by_user || dev.name)) || "").toLowerCase();
    const fname = String(a.friendly_name || e.entity_id).toLowerCase();
    if (!dname.includes(low) && !fname.includes(low) && !e.entity_id.includes(low.replace(/\s+/g, "_"))) continue;
    let score = (dname.includes(low) ? 4 : 0) + (st && !["unavailable", "unknown"].includes(st.state) ? 3 : 0)
      + (a.state_class === "measurement" ? 1 : 0);
    if (Object.values(hass.entities).some((m) => m.device_id === e.device_id && /^switch\./.test(m.entity_id))) score += 1;
    if (!best || score > best.score) best = { id: e.entity_id, score };
  }
  return best ? best.id : undefined;
}

/**
 * Running / done / error / idle / off, from what Autonotify sent (its events in the archive), the
 * vacuum or device state, and the power for a plug.
 */
function snApplState(hass, ap, now, cy) {
  const ev = snAppl.eventsOf(ap.id);
  const s = { status: "idle" };
  const raw = (id) => hass.states[id];
  // what Autonotify said, newest first
  if (ev && ev.length) {
    const e0 = ev[0];
    if (e0.kind === "stuck") {
      s.status = "error";
      let j = 1;
      while (j < ev.length && ev[j].kind === "live") j++;
      if (j > 1) s.since = ev[j - 1].t;
    }
    else if (e0.kind === "live") {
      s.status = "running";
      let i = 0;
      while (i < ev.length && ev[i].kind === "live") i++;
      if (i < ev.length || !ev.more) s.since = ev[i - 1].t;
    } else if (e0.kind === "end" && !snAppl.finished.has(ap.id + "|" + e0.t)) {
      let i = 0;
      while (i < ev.length && ev[i].kind === "end") i++;
      const firstEnd = ev[i - 1];
      const clear = ev[i] && ev[i].kind === "clear" ? ev[i] : null;
      s.endAt = clear ? clear.t : firstEnd.t;
      s.reminders = i - 1;
      s.lastReminder = e0.t;
      // "Remind me later" pressed on this card, and no reminder since
      s.snooze = snAppl.reminded.has(ap.id + "|" + e0.t);
      if (now - s.endAt < SN_APPL_DONE_MAX) s.status = "done";
    }
    // the last cycle: from its start to the end Autonotify saw
    const clearAt = ev.findIndex((x) => x.kind === "clear");
    if (clearAt >= 0) {
      let j = clearAt + 1;
      while (j < ev.length && ev[j].kind === "live") j++;
      if (j > clearAt + 1) s.last = { start: ev[j - 1].t, end: ev[clearAt].t };
    }
  }
  if (ap.kind === "vacuum") {
    const v = raw(ap.vacuum);
    const vs = v ? v.state : "unavailable";
    if (vs === "cleaning" || vs === "returning" || vs === "paused") { s.status = "running"; s.since = s.since || (v && Date.parse(v.last_changed)); }
    else if (vs === "error") s.status = "error";
    else if (s.status === "running") s.status = "idle";
    if (vs === "paused") s.paused = true;
    if (vs === "returning") s.returning = true;
    const a = (v && v.attributes) || {};
    const ents = ap.ents || snApplDeviceEntities(hass, ap.device_id);
    const errE = ents.find((e) => e.translation_key === "error");
    const errS = errE && raw(errE.entity_id);
    const code = errS ? String(errS.state) : "";
    if (code && !["0", "", "none", "no_error", "noerror", "unknown", "unavailable", "ok"].includes(code.toLowerCase())) {
      s.errorText = snApplErrText(code, errS.attributes || {});
      if (s.status !== "running") s.status = "error";
    }
    const bat = ents.find((e) => /^sensor\./.test(e.entity_id) && (raw(e.entity_id) || {}).attributes && raw(e.entity_id).attributes.device_class === "battery");
    const bv = bat ? parseFloat(raw(bat.entity_id).state) : parseFloat(a.battery_level);
    if (Number.isFinite(bv)) s.battery = Math.round(bv);
    // on its dock and not full yet, or the vacuum says so
    if (vs === "docked" && s.status !== "error" && ((s.battery != null && s.battery < 100) || /charging/i.test(String(a.status || "")))) s.charging = true;
    s.consumables = ents.filter((e) => /^lifespan/.test(e.translation_key || "")).map((e) => {
      const st = raw(e.entity_id);
      const pct = st ? parseFloat(st.state) : NaN;
      return Number.isFinite(pct) && pct < 10 ? { name: snApplConsName(snApplShortName(st, ap)), pct: Math.round(pct) } : null;
    }).filter(Boolean);
  } else if (ap.kind === "device") {
    const c = ap.cycle && raw(ap.cycle);
    const cs = c ? String(c.state).toLowerCase() : "";
    if (["run", "prepare", "running", "pause", "actionrequired"].includes(cs)) { s.status = "running"; s.since = s.since || Date.parse(c.last_changed); }
    else if (["error", "failed", "aborting"].includes(cs)) s.status = "error";
    else if (s.status === "running" && cs) s.status = "idle";
    if (cs === "pause") s.paused = true;
  } else if (ap.power) {
    const p = raw(ap.power);
    const sw = ap.switch && raw(ap.switch);
    if ((!p || p.state === "unavailable") && (!sw || sw.state !== "on")) { if (s.status !== "done") s.status = "off"; }
    else if (sw && sw.state === "off" && s.status !== "done") s.status = "off";
    else if (ap.manual && (!p || ["unavailable", "unknown"].includes(p.state)) && sw && sw.state === "on") {
      // a device of yours whose power cannot be read now (the meter is offline): its plug on says it runs
      s.status = "running"; s.since = Date.parse(sw.last_changed);
    } else if (!ev || !ev.length) {
      // nothing from Autonotify yet: the power alone
      const w = p ? parseFloat(p.state) : NaN;
      if (Number.isFinite(w) && w > ap.threshold) { s.status = "running"; s.since = Date.parse(p.last_changed); }
      // the statistics are 5 minutes late (more after a restart): a plug at rest past the grace period has ended
      else if (ap.manual && cy && cy.current && !snApplAtRest(ap, p, now)) s.status = "running";
    }
    // a "live" left as the newest (its end lost, a restart between the two) on a plug at rest: idle
    if (s.status === "running" && !ap.manual && snApplLiveStale(ap, p, cy, ev, now)) { s.status = "idle"; delete s.since; }
  }
  // a plug's cycle under way, from the statistics, when the archive did not say when it began
  if (s.status === "running" && !s.since && cy && cy.current) s.since = cy.current.start;
  if (ap.entity) {
    const e = raw(ap.entity);
    const es = e ? String(e.state).toLowerCase() : "";
    if (["running", "on", "run", "cleaning"].includes(es)) s.status = "running";
  }
  // a short drop of the plug, the meter or the appliance's Wi-Fi: the last known state, for a while
  const src = ap.kind === "vacuum" ? ap.vacuum : ap.kind === "device" ? ap.cycle : ap.power;
  const se = src && raw(src);
  if (se && ["unavailable", "unknown"].includes(se.state)) {
    const held = snApplHeld.get(ap.id);
    const gone = Date.parse(se.last_changed);
    if (held && ["running", "error"].includes(held.status) && s.status !== "done" && s.status !== held.status
      && Number.isFinite(gone) && now - gone < SN_APPL_HOLD) {
      s.status = held.status;
      s.since = held.since;
      s.lost = true;
    }
  } else if (se) snApplHeld.set(ap.id, { status: s.status, since: s.since });
  return s;
}

function snApplErrText(code, attr) {
  const desc = attr.description || attr.error_description || attr.message || "";
  return `${/^\d+$/.test(code) ? `#${code}` : code}${desc ? ` · ${desc}` : ""}`;
}

/** The progress bar's colour: the phase's, else the appliance's (a dryer dries, an oven heats), else the running blue. */
function snApplPhaseColor(ap, text) {
  for (const [re, c] of SN_APPL_PHASE_COLORS) if (text && re.test(text)) return c;
  return ap.type === "dryer" ? "#fb8c00" : ["oven", "boiler", "kettle", "microwave"].includes(ap.type) ? "#f4511e" : "var(--info-color, var(--primary-color, #039be5))";
}

/** "Filter" from "Filter lifespan" / "Durata del filtro" - the words every consumable has, taken off. */
function snApplConsName(n) {
  const t = String(n || "").replace(/^(durata|durée de vie|durée|duración|vida útil|lebensdauer|levensduur|żywotność)\s+((?:del|della|dello|dei|degli|delle|de la|du|des|de|der|van)\s+|dell'|d')?/i, "")
    .replace(/\s+(lifespan|life ?time|life|lebensdauer|restlaufzeit)$/i, "").trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : String(n || "");
}

/** An icon for a row of the overview: the entity's own, else by its kind. */
function snApplEntIcon(id, st) {
  const a = (st && st.attributes) || {};
  if (a.icon) return a.icon;
  const dc = { temperature: "mdi:thermometer", humidity: "mdi:water-percent", power: "mdi:flash", energy: "mdi:lightning-bolt",
    battery: "mdi:battery", timestamp: "mdi:clock-outline", duration: "mdi:timer-outline", moisture: "mdi:water", door: "mdi:door",
    running: "mdi:play-circle-outline", problem: "mdi:alert-circle-outline", plug: "mdi:power-plug", outlet: "mdi:power-socket-eu" }[a.device_class];
  return dc || { counter: "mdi:counter", input_number: "mdi:tune-variant", number: "mdi:tune-variant", input_datetime: "mdi:clock-outline",
    time: "mdi:clock-outline", automation: "mdi:robot-outline", script: "mdi:script-text-outline", switch: "mdi:toggle-switch-outline",
    input_boolean: "mdi:toggle-switch-outline", select: "mdi:format-list-bulleted", input_select: "mdi:format-list-bulleted",
    humidifier: "mdi:air-humidifier", binary_sensor: "mdi:checkbox-marked-circle-outline", image: "mdi:image-outline",
    camera: "mdi:cctv", button: "mdi:gesture-tap-button", vacuum: "mdi:robot-vacuum" }[String(id).split(".")[0]] || "mdi:information-outline";
}

/** "Filter" from "Bruno Filter lifespan" / "Bruno durata filtro". */
function snApplShortName(st, ap) {
  const fn = String((st && st.attributes && st.attributes.friendly_name) || "");
  return fn.replace(new RegExp("^" + ap.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*", "i"), "").trim() || fn;
}

/**
 * The end of the cycle under way: the appliance's own remaining time or finish time, else the average
 * of the cycles like it (short or long, by how long it has run). null when there is nothing to go on.
 */
function snApplEstimate(hass, ap, s, cy, now) {
  if (s.status !== "running") return null;
  const since = s.since || now;
  const fin = ap.finish && hass.states[ap.finish];
  const ft = fin ? Date.parse(fin.state) : NaN;
  if (Number.isFinite(ft) && ft > now) return { end: ft, pct: (now - since) / Math.max(1, ft - since) * 100 };
  const rem = ap.remaining && hass.states[ap.remaining];
  if (rem) {
    const raw = String(rem.state);
    const unit = String((rem.attributes || {}).unit_of_measurement || "min");
    let ms = NaN;
    if (/^\d+:\d{2}(:\d{2})?$/.test(raw)) { const [h, m, sec] = raw.split(":").map(Number); ms = ((h * 60 + m) * 60 + (sec || 0)) * 1000; }
    // a timestamp ("2026-11-04T10:25:00+00:00") before parseFloat, which would read it as 2026 minutes
    else if (/^\d{4}-\d{2}-\d{2}[T ]/.test(raw) && Number.isFinite(Date.parse(raw))) ms = Date.parse(raw) - now;
    else if (Number.isFinite(parseFloat(raw))) ms = parseFloat(raw) * (unit === "h" ? 3600000 : unit === "s" ? 1000 : 60000);
    else if (Number.isFinite(Date.parse(raw))) ms = Date.parse(raw) - now;
    if (Number.isFinite(ms) && ms >= 0) return { end: now + ms, pct: (now - since) / Math.max(1, now + ms - since) * 100 };
  }
  const prog = ap.progress && parseFloat((hass.states[ap.progress] || {}).state);
  if (Number.isFinite(prog) && prog > 0 && prog < 100) {
    const total = (now - since) / (prog / 100);
    return { end: since + total, pct: prog };
  }
  const t = cy && cy.types;
  if (!t || !(t.all || t.short)) return null;
  const el = now - since;
  let avg = t.all ? t.all.dur : null;
  if (t.split) avg = el < t.short.dur * 1.1 ? t.short.dur : t.long.dur;
  if (!avg) return null;
  const end = Math.max(since + avg, now + 60000);
  return { end, pct: el / Math.max(1, end - since) * 100, guess: true };
}

/** Bins -> cycles: above the threshold, gaps shorter than the grace period joined, too short dropped. */
function snApplCycles(bins, thr, grace, minDur) {
  const out = [];
  let cur = null;
  for (const b of bins) {
    const on = (b.max != null ? b.max : b.mean) > thr;
    if (!on) continue;
    const wh = (b.mean || 0) * b.dt / 3600000;
    if (cur && b.t - cur.end <= Math.max(grace, b.dt)) {
      cur.end = b.t + b.dt; cur.wh += wh; cur.coarse = cur.coarse || b.dt >= 3600000;
    } else {
      if (cur) out.push(cur);
      cur = { start: b.t, end: b.t + b.dt, wh, coarse: b.dt >= 3600000 };
    }
  }
  if (cur) out.push(cur);
  return out.filter((c) => c.end - c.start >= minDur).map((c) => ({ start: c.start, end: c.end, kwh: c.wh / 1000, coarse: c.coarse }));
}

/** Short and long cycles: split at the widest gap between durations, when the two groups differ enough. */
function snApplTypes(cycles) {
  const fine = cycles.filter((c) => !c.coarse && !c.anomalous);
  const use = fine.length >= 2 ? fine : cycles.filter((c) => !c.anomalous);
  if (!use.length) return {};
  const avg = (a) => ({ dur: a.reduce((x, c) => x + (c.end - c.start), 0) / a.length, kwh: a.reduce((x, c) => x + (c.kwh || 0), 0) / a.length });
  const out = { all: avg(use) };
  const d = use.map((c) => c.end - c.start).sort((a, b) => a - b);
  let best = 0, at = -1;
  for (let i = 1; i < d.length - 2; i++) {
    const r = d[i + 1] / Math.max(1, d[i]);
    if (r > best) { best = r; at = i; }
  }
  if (d.length >= 4 && best >= 1.5) {
    out.split = (d[at] + d[at + 1]) / 2;
    out.short = avg(use.filter((c) => c.end - c.start < out.split));
    out.long = avg(use.filter((c) => c.end - c.start >= out.split));
  }
  return out;
}

/** 1.0.0: midnight today, Monday of this week, the 1st of this month and of this year (local time). */
function snApplPeriodStarts(now) {
  const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
  const w0 = new Date(d0); w0.setDate(w0.getDate() - ((w0.getDay() + 6) % 7));
  const m0 = new Date(d0); m0.setDate(1);
  const y0 = new Date(d0); y0.setMonth(0, 1);
  return { d0, w0, m0, y0 };
}

/** Today, this week, month and year: kWh (the power integrated) and cycles started. */
function snApplPeriods(cy, now) {
  const { d0, w0, m0, y0 } = snApplPeriodStarts(now);
  return [["today", d0], ["week", w0], ["month", m0], ["year", y0]].map(([key, from]) => {
    const f = from.getTime();
    const kwh = cy.bins.filter((b) => b.t >= f).reduce((x, b) => x + (b.mean || 0) * b.dt / 3600000, 0) / 1000;
    const cycles = cy.done.filter((c) => c.start >= f).length + (cy.current && cy.current.start >= f ? 1 : 0);
    return { key, kwh, cycles };
  });
}

// ── Appliance drawings (appliances 0.1.3) ──
// Our own small SVGs, driven by our state: the wrapper (.art) carries s-<status>
// (running / paused / done / error / idle / off), plus "snooze" (reminder already set) and
// "stale" (waiting to be emptied for a while) on done, and "still" when animations are off.
// snApplSvgSet() writes what changes while running: the time left and the progress.
// Product-style colours (white body, chrome, dark glass), the same in light and dark themes;
// prefers-reduced-motion stops every movement.
const SN_APPL_SVG_KIND = {
  washer: "washer", washer_dryer: "washer", dryer: "dryer", dishwasher: "dishwasher", cleaning_robot: "robot",
  "3d_printer": "printer", oven: "oven", boiler: "boiler", water_heater: "boiler", dehumidifier: "dehumidifier",
};

// the display texts, one per state (CSS shows the right one)
const snApplLcd = (x, y) => ["run:ON", "pause:PAU", "done:END", "error:Err", "idle:– –"].map((t) => {
  const [s, txt] = t.split(":");
  return `<text class="lcd l-${s}" x="${x}" y="${y}">${txt}</text>`;
}).join("");

// the corner badge: an arrow out of a tray when the cycle is done (to empty), a "!" when the appliance needs help
const snApplBadge = (x, y, done = true) => `${done ? "" : "<!--"}<g class="badge b-done" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="10"/><path d="M${x - 5.6} ${y + 2.2}v3h11.2v-3M${x} ${y + .8}v-7.6M${x - 3.4} ${y - 3.4}l3.4-3.4 3.4 3.4"/></g>${done ? "" : "-->"}
  <g class="badge b-error" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="10"/><rect x="${x - 1.4}" y="${y - 6}" width="2.8" height="7.4" rx="1.4"/><circle cx="${x}" cy="${y + 4.4}" r="1.6"/></g>
  <g class="badge b-snooze" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="10"/><circle cx="${x}" cy="${y}" r="5.6"/><path d="M${x} ${y - 3.2}v3.2l2.2 1.6"/></g>
  <g class="badge b-pause" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="10"/><rect x="${x - 3.6}" y="${y - 4.2}" width="2.6" height="8.4" rx="1"/><rect x="${x + 1}" y="${y - 4.2}" width="2.6" height="8.4" rx="1"/></g>`;

/** What changes while it runs: the time left on the display ("ON" when unknown) and the progress (0-1). */
function snApplSvgSet(svg, lcd, progress) {
  const t = svg.querySelector(".l-run");
  if (t) t.textContent = lcd || "ON";
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : null;
  svg.classList.toggle("has-p", p != null);
  for (const el of svg.querySelectorAll(".prog")) el.setAttribute("stroke-dasharray", `${p == null ? 0 : (p * 100).toFixed(1)} 100`);
  const obj = svg.querySelector(".obj");
  if (obj) obj.style.transform = p == null ? "" : `scaleY(${Math.max(p, .04)})`;
}

function snApplSvg(kind, uid) {
  const u = `sna${uid}`;
  const shadow = (cy, rx) => `<ellipse cx="48" cy="${cy}" rx="${rx}" ry="3.6" fill="url(#${u}s)"/>`;
  const defs = `<radialGradient id="${u}s"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe3e8"/></linearGradient>
    <linearGradient id="${u}e" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".09"/><stop offset=".14" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
    <linearGradient id="${u}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".5" stop-color="#a7afb8"/><stop offset="1" stop-color="#eef1f4"/></linearGradient>`;
  if (kind === "washer" || kind === "dryer") {
    const washer = kind === "washer";
    const panel = washer
      ? `<rect x="22" y="13" width="13" height="7" rx="1.5" fill="#fff" stroke="#cfd4da" stroke-width=".7"/><path d="M25 16.5h7" stroke="#c3c9cf" stroke-width="1.2" stroke-linecap="round"/>
         <rect x="39" y="13" width="18" height="7" rx="1.4" fill="#111a24"/>${snApplLcd(48, 18.2)}
         <circle cx="67" cy="16.5" r="4.6" fill="url(#${u}c)" stroke="#aeb5bd" stroke-width=".6"/><path d="M67 16.5l-2.4-2.4" stroke="#6b737c" stroke-width="1" stroke-linecap="round"/>`
      : `<rect x="22" y="13" width="16" height="7" rx="1.4" fill="#111a24"/>${snApplLcd(30, 18.2)}
         <circle cx="48" cy="16.5" r="4.8" fill="url(#${u}c)" stroke="#aeb5bd" stroke-width=".6"/><path d="M48 16.5v-3.4" stroke="#6b737c" stroke-width="1" stroke-linecap="round"/>
         <g class="keys"><circle cx="60" cy="16.5" r="1.6"/><circle cx="65" cy="16.5" r="1.6"/><circle cx="70" cy="16.5" r="1.6"/></g>`;
    const glass = washer
      ? `<radialGradient id="${u}g" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#6a7a8b"/><stop offset="1" stop-color="#1b2530"/></radialGradient>`
      : `<radialGradient id="${u}g" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#c9d0d7"/><stop offset="1" stop-color="#7d8792"/></radialGradient>`;
    const water = washer ? `<path class="wt" d="M27 63q3.5-2.6 7 0t7 0t7 0t7 0t7 0t7 0t7 0t7 0V80H27Z"/>` : "";
    const holes = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<circle cx="48" cy="44.5" r=".9" transform="rotate(${a} 48 57)"/>`).join("");
    const heat = washer ? "" : `<g class="heat"><path d="M36 9q-2.6-2.6 0-4.8t0-4.8"/><path d="M48 9q-2.6-2.6 0-4.8t0-4.8"/><path d="M60 9q-2.6-2.6 0-4.8t0-4.8"/></g>`;
    const grille = washer ? `<rect x="22" y="80" width="10" height="4" rx="1" fill="#e9ecef" stroke="#d3d8dd" stroke-width=".5"/>`
      : `<path d="M38 81h20M38 83.6h20" stroke="#c7cdd3" stroke-width="1.2" stroke-linecap="round"/>`;
    return `<svg class="sna" viewBox="0 0 96 96" aria-hidden="true">
      <defs>${defs}${glass}<clipPath id="${u}k"><circle cx="48" cy="57" r="14.6"/></clipPath></defs>
      ${shadow(89, 30)}${heat}<g class="body">
      <rect x="22" y="85" width="6" height="3.5" rx="1" fill="#59616a"/><rect x="68" y="85" width="6" height="3.5" rx="1" fill="#59616a"/>
      <rect x="18" y="10" width="60" height="76" rx="6" fill="url(#${u}b)" stroke="#c6ccd2" stroke-width=".7"/>
      <path d="M18 24V16a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6v8Z" fill="#eef1f4"/><path d="M18 24H78" stroke="#d2d7dc" stroke-width=".8"/>
      <rect x="18" y="10" width="60" height="76" rx="6" fill="url(#${u}e)"/>${panel}
      <circle class="halo" cx="48" cy="57" r="22.4"/><circle class="track" cx="48" cy="57" r="22.4"/>
      <circle class="prog" cx="48" cy="57" r="22.4" pathLength="100" transform="rotate(-90 48 57)"/>
      <circle cx="48" cy="57" r="20.6" fill="url(#${u}c)" stroke="#9aa2ab" stroke-width=".6"/>
      <circle cx="48" cy="57" r="16.6" fill="#d9dee3"/><circle cx="48" cy="57" r="14.6" fill="url(#${u}g)"/>
      <g clip-path="url(#${u}k)">${water}
        <g class="drum holes">${holes}</g>
        <g class="drum clothes"><ellipse cx="48" cy="47" rx="5.6" ry="3" fill="#e5484d"/><ellipse cx="48" cy="47" rx="5" ry="2.8" fill="#3b82f6" transform="rotate(95 48 57)"/>
          <ellipse cx="48" cy="47" rx="4.6" ry="2.6" fill="#f5c542" transform="rotate(190 48 57)"/><ellipse cx="48" cy="47" rx="4.8" ry="2.7" fill="#22c55e" transform="rotate(280 48 57)"/></g>
        <g class="pile"><ellipse cx="40" cy="69" rx="6" ry="3.6" fill="#e5484d"/><ellipse cx="52" cy="70" rx="6.5" ry="3.4" fill="#3b82f6"/><ellipse cx="46" cy="66.5" rx="5" ry="2.8" fill="#f5c542"/><ellipse cx="57" cy="66" rx="3.8" ry="2.4" fill="#22c55e"/></g>
      </g>
      <path d="M38.5 49a12.5 12.5 0 0 1 8-5.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
      <ellipse cx="54" cy="64" rx="2.4" ry="1.2" fill="#fff" opacity=".18" transform="rotate(-35 54 64)"/>
      <rect x="68" y="52" width="2.6" height="10" rx="1.3" fill="#b7bec5"/>${grille}</g>${snApplBadge(77, 13)}</svg>`;
  }
  if (kind === "dishwasher") {
    const plates = [31, 37.5, 44, 50.5, 57].map((x) => `<ellipse cx="${x}" cy="62" rx="2.3" ry="8.5" fill="url(#${u}p)" stroke="#c9d0d7" stroke-width=".5"/>`).join("");
    const cups = [29, 39, 49].map((x) => `<rect x="${x}" y="37" width="7" height="8.5" rx="1.6" fill="url(#${u}p)" stroke="#c9d0d7" stroke-width=".5"/>`).join("");
    return `<svg class="sna" viewBox="0 0 96 96" aria-hidden="true">
      <defs>${defs}
        <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3c9d0"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#bfc6cd"/></linearGradient>
        <linearGradient id="${u}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36404c"/><stop offset="1" stop-color="#151b22"/></linearGradient>
        <linearGradient id="${u}p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe4e9"/></linearGradient>
        <radialGradient id="${u}f"><stop offset="0" stop-color="#ff9a1f" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a1f" stop-opacity="0"/></radialGradient>
        <clipPath id="${u}k"><rect x="24" y="29" width="48" height="46" rx="3"/></clipPath></defs>
      ${shadow(89, 30)}<ellipse class="floor" cx="48" cy="90" rx="16" ry="2.6" fill="url(#${u}f)"/><g class="body">
      <rect x="18" y="10" width="60" height="77" rx="4" fill="url(#${u}m)" stroke="#aeb6be" stroke-width=".7"/>
      <path d="M18 20v-6a4 4 0 0 1 4-4h52a4 4 0 0 1 4 4v6Z" fill="#1d252e"/>
      <g class="dots"><circle cx="24" cy="15" r="1.3"/><circle cx="28.5" cy="15" r="1.3"/><circle cx="33" cy="15" r="1.3"/><circle cx="37.5" cy="15" r="1.3"/></g>
      <rect x="54" y="12" width="17" height="6" rx="1.2" fill="#0b1118"/>${snApplLcd(62.5, 16.6)}
      <rect x="32" y="22.4" width="32" height="3" rx="1.5" fill="url(#${u}c)" stroke="#9aa2ab" stroke-width=".5"/>
      <rect x="23" y="28" width="50" height="48" rx="3.6" fill="#9ea6af"/><rect x="24" y="29" width="48" height="46" rx="3" fill="url(#${u}i)"/>
      <g clip-path="url(#${u}k)">
        <path d="M25 46.5H71M25 71.5H71" stroke="#8a949e" stroke-width="1"/>${cups}<rect x="59" y="38" width="8" height="7.5" rx="1.6" fill="#e5484d"/>
        ${plates}<rect x="62" y="58" width="5" height="13" rx="1" fill="#f5c542"/>
        <g class="drops"><path d="M30 24v3.4"/><path d="M42 20v3.4"/><path d="M54 26v3.4"/><path d="M66 22v3.4"/><path d="M36 16v3.4"/><path d="M60 14v3.4"/></g>
        <path d="M26 31l14 0-10 42h-4Z" fill="#fff" opacity=".05"/>
      </g>
      <g class="spark"><path d="M36 53l1.1 2.7 2.7 1.1-2.7 1.1-1.1 2.7-1.1-2.7-2.7-1.1 2.7-1.1z"/><path d="M57 33l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z"/></g>
      <rect x="18" y="80" width="60" height="7" rx="1" fill="#000" opacity=".06"/>
      <path class="track" d="M26 83.4H70"/><path class="prog" d="M26 83.4H70" pathLength="100"/></g>${snApplBadge(77, 13)}</svg>`;
  }
  if (kind === "robot" || kind === "robot_dock") {
    const rdefs = `<defs>${defs}
        <linearGradient id="${u}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6dbe0"/></linearGradient>
        <linearGradient id="${u}d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c323a"/><stop offset=".5" stop-color="#4a525c"/><stop offset="1" stop-color="#22272e"/></linearGradient></defs>`;
    const robot = `      ${shadow(72, 40)}
      <g class="dust"><circle cx="20" cy="76" r="1.2"/><circle cx="30" cy="80" r="1"/><circle cx="68" cy="79" r="1.3"/><circle cx="78" cy="75" r="1"/></g>
      <g class="body rb">
      <g transform="translate(19 64) scale(1 .38)"><g class="brush"><circle r="1.8" fill="#3a4049"/><path d="M0 0l-9-4M0 0l7-7M0 0l2.6 9.6"/></g></g>
      <g transform="translate(77 64) scale(1 .38)"><g class="brush"><circle r="1.8" fill="#3a4049"/><path d="M0 0l-9-4M0 0l7-7M0 0l2.6 9.6"/></g></g>
      <path d="M10 50v8a38 14 0 0 0 76 0v-8Z" fill="url(#${u}d)"/>
      <path d="M10 54.5a38 14 0 0 0 76 0" fill="none" stroke="#c9ced4" stroke-width="1.3" opacity=".7"/>
      <ellipse cx="48" cy="50" rx="38" ry="14" fill="url(#${u}t)" stroke="#b9c0c7" stroke-width=".6"/>
      <ellipse class="led" cx="48" cy="50.5" rx="28" ry="9.6"/>
      <path d="M38 43.5v-3.4a10 3.4 0 0 1 20 0v3.4a10 3.4 0 0 1-20 0Z" fill="#23282f"/>
      <ellipse cx="48" cy="40.1" rx="10" ry="3.4" fill="#3b424b"/><ellipse class="eye" cx="44" cy="43.2" rx="1.6" ry=".9"/>
      <ellipse cx="42" cy="56" rx="1.5" ry=".8" fill="#c3c9cf"/><ellipse cx="54" cy="56" rx="1.5" ry=".8" fill="#c3c9cf"/>
      <path d="M22 46a30 9 0 0 1 22-6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></g>`;
    // nothing to empty when a robot is done: it goes back to its dock, so no "done" badge
    if (kind === "robot") return `<svg class="sna" viewBox="6 28 84 56" aria-hidden="true">${rdefs}${robot}${snApplBadge(79, 39, false)}</svg>`;
    return `<svg class="sna dockv" viewBox="0 16 96 70" aria-hidden="true">${rdefs}
      <ellipse cx="48" cy="62" rx="22" ry="4.6" fill="#2b3138"/>
      <rect x="33" y="22" width="30" height="40" rx="6" fill="url(#${u}t)" stroke="#b3bac2" stroke-width=".7"/>
      <rect x="37" y="26" width="22" height="24" rx="4" fill="#e4e8ec"/>
      <circle class="dock-led" cx="48" cy="30" r="2"/><path class="bolt" d="M49.4 34.5l-4.4 6.6h3.2l-1.2 5.4 4.4-6.6h-3.2z"/>
      <rect x="41" y="56" width="4" height="2.4" rx=".6" fill="#c8a35a"/><rect x="51" y="56" width="4" height="2.4" rx=".6" fill="#c8a35a"/>
      <g class="pos"><g transform="translate(48 57) scale(.8) translate(-48 -44)">${robot}</g></g>
      ${snApplBadge(84, 26, false)}</svg>`;
  }
  if (kind === "oven") {
    const knob = (x) => `<circle cx="${x}" cy="17" r="4.2" fill="url(#${u}c)" stroke="#8d959e" stroke-width=".5"/><path d="M${x} 17v-3.2" stroke="#4b535c" stroke-width="1" stroke-linecap="round"/>`;
    return `<svg class="sna" viewBox="0 0 96 96" aria-hidden="true">
      <defs>${defs}
        <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3c9d0"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#bfc6cd"/></linearGradient>
        <linearGradient id="${u}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3843"/><stop offset="1" stop-color="#11161c"/></linearGradient>
        <radialGradient id="${u}w" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".95"/><stop offset=".6" stop-color="#ff8a2a" stop-opacity=".55"/><stop offset="1" stop-color="#7a2e0a" stop-opacity=".2"/></radialGradient>
        <clipPath id="${u}k"><rect x="25" y="38" width="46" height="35" rx="3"/></clipPath></defs>
      ${shadow(89, 31)}<g class="body">
      <rect x="17" y="10" width="62" height="77" rx="4" fill="url(#${u}m)" stroke="#aeb6be" stroke-width=".7"/>
      <path d="M17 24v-10a4 4 0 0 1 4-4h54a4 4 0 0 1 4 4v10Z" fill="#1d252e"/>
      ${knob(26)}${knob(70)}<rect x="37" y="13.5" width="22" height="7" rx="1.2" fill="#0b1118"/>${snApplLcd(48, 18.6)}
      <rect x="20" y="27" width="56" height="57" rx="3" fill="#262d35"/>
      <rect x="26" y="30" width="44" height="3.2" rx="1.6" fill="url(#${u}c)" stroke="#8d959e" stroke-width=".5"/>
      <rect x="24" y="37" width="48" height="37" rx="3.6" fill="#3a434d"/><rect x="25" y="38" width="46" height="35" rx="3" fill="url(#${u}i)"/>
      <g clip-path="url(#${u}k)">
        <rect class="glow" x="25" y="38" width="46" height="35" fill="url(#${u}w)"/>
        <path class="elem" d="M28 42l3.5 2.4 3.5-2.4 3.5 2.4 3.5-2.4 3.5 2.4 3.5-2.4 3.5 2.4 3.5-2.4 3.5 2.4 3.5-2.4 3.5 2.4"/>
        <path d="M26 66H70" stroke="#8a949e" stroke-width="1"/>
        <ellipse cx="48" cy="64.6" rx="14" ry="2.4" fill="#9aa3ad"/>
        <path d="M37 64v-6.5q11-5.5 22 0V64Z" fill="#d39548"/><path d="M37 57.5q11-5.5 22 0" fill="none" stroke="#a5672a" stroke-width="1.2"/>
        <g class="heat"><path d="M41 52q-2.2-2.2 0-4.2t0-4.2"/><path d="M48 51q-2.2-2.2 0-4.2t0-4.2"/><path d="M55 52q-2.2-2.2 0-4.2t0-4.2"/></g>
        <path d="M27 40l12 0-9 31h-3Z" fill="#fff" opacity=".05"/>
      </g>
      <path class="track" d="M28 79.4H68"/><path class="prog" d="M28 79.4H68" pathLength="100"/></g>
      ${snApplBadge(77, 13)}</svg>`;
  }
  if (kind === "dehumidifier") {
    const slats = [15, 18.5, 22].map((y) => `<rect class="slat" x="31" y="${y}" width="34" height="1.8" rx=".9"/>`).join("");
    return `<svg class="sna" viewBox="0 0 96 96" aria-hidden="true">
      <defs>${defs}
        <linearGradient id="${u}q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#3b9be0"/></linearGradient>
        <clipPath id="${u}k"><rect x="37" y="60" width="22" height="16" rx="2.5"/></clipPath></defs>
      ${shadow(90, 26)}
      <g class="air"><path d="M36 9q3-2.4 0-4.4t0-4.4"/><path d="M48 8q3-2.4 0-4.4t0-4.4"/><path d="M60 9q3-2.4 0-4.4t0-4.4"/></g>
      <g class="body">
      <rect x="28" y="86" width="7" height="3" rx="1.2" fill="#59616a"/><rect x="61" y="86" width="7" height="3" rx="1.2" fill="#59616a"/>
      <rect x="24" y="10" width="48" height="77" rx="9" fill="url(#${u}b)" stroke="#c6ccd2" stroke-width=".7"/>
      <rect x="24" y="10" width="48" height="77" rx="9" fill="url(#${u}e)"/>
      <rect x="29" y="13" width="38" height="12" rx="3" fill="#dfe3e8"/>${slats}
      <rect x="31" y="30" width="34" height="15" rx="3" fill="#1d252e"/>
      <rect x="34" y="33" width="15" height="6" rx="1.2" fill="#0b1118"/>${snApplLcd(41.5, 37.6)}
      <circle class="hled" cx="55" cy="36" r="1.6"/><circle cx="60" cy="36" r="1.6" fill="#3b4652"/>
      <path d="M34 42h28" stroke="#3b4652" stroke-width="1" stroke-linecap="round"/>
      <rect x="28" y="51" width="40" height="31" rx="5" fill="#eef1f4" stroke="#cfd5db" stroke-width=".7"/>
      <path d="M40 54.5h16" stroke="#b9c0c7" stroke-width="2" stroke-linecap="round"/>
      <rect x="36" y="59" width="24" height="18" rx="3" fill="#cfd6dd"/>
      <g clip-path="url(#${u}k)"><rect x="37" y="60" width="22" height="16" fill="#e8eef3"/>
        <path class="tank" d="M37 70q2.75-1.6 5.5 0t5.5 0t5.5 0t5.5 0t5.5 0V77H37Z" fill="url(#${u}q)"/>
        <g class="drops"><path d="M44 58v3"/><path d="M52 56v3"/><path d="M48 54v3"/></g></g>
      <path d="M31 16a8 8 0 0 1 4-3" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>
      ${snApplBadge(72, 14, false)}</svg>`;
  }
  if (kind === "boiler") {
    return `<svg class="sna" viewBox="0 0 96 96" aria-hidden="true">
      <defs>${defs}
        <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#ff6a2b"/></linearGradient>
        <linearGradient id="${u}q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#3b9be0"/></linearGradient>
        <clipPath id="${u}k"><rect x="44" y="17" width="8" height="22" rx="4"/></clipPath></defs>
      ${shadow(91, 22)}
      <g class="heat"><path d="M38 9q-2.4-2.4 0-4.4t0-4.4"/><path d="M48 8q-2.4-2.4 0-4.4t0-4.4"/><path d="M58 9q-2.4-2.4 0-4.4t0-4.4"/></g>
      <g class="body">
      <path class="pipe cold" d="M41 80v9"/><path class="pipe hot" d="M55 80v9"/>
      <rect x="38.5" y="84" width="5" height="3" rx="1" fill="#8d959e"/><rect x="52.5" y="84" width="5" height="3" rx="1" fill="#8d959e"/>
      <rect x="25" y="10" width="46" height="72" rx="21" fill="url(#${u}b)" stroke="#c6ccd2" stroke-width=".7"/>
      <rect x="25" y="10" width="46" height="72" rx="21" fill="url(#${u}e)"/>
      <path d="M27 24h42M27 68h42" stroke="#dfe3e8" stroke-width="1"/>
      <rect x="43" y="16" width="10" height="24" rx="5" fill="#d9dee3" stroke="#bfc6cd" stroke-width=".6"/>
      <g clip-path="url(#${u}k)">
        <rect class="bw-cold" x="44" y="17" width="8" height="22" fill="url(#${u}q)"/>
        <rect class="bw-hot" x="44" y="17" width="8" height="22" fill="url(#${u}w)"/>
        <g class="bub"><circle cx="46.5" cy="38" r="1"/><circle cx="49.5" cy="38" r=".8"/><circle cx="48" cy="38" r=".7"/></g>
      </g>
      <rect x="34" y="45" width="28" height="18" rx="4" fill="#1d252e"/>
      <rect x="37" y="48" width="22" height="7" rx="1.2" fill="#0b1118"/>${snApplLcd(48, 53.2)}
      <circle class="hled" cx="40" cy="59" r="1.6"/><circle cx="48" cy="59" r="1.6" fill="#3b4652"/><circle cx="56" cy="59" r="1.6" fill="#3b4652"/>
      <path d="M33 20a19 19 0 0 1 8-6.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>
      ${snApplBadge(72, 14, false)}</svg>`;
  }
  if (kind === "printer") {
    const layers = [50, 54, 58, 62, 66].map((y) => `<path d="M36 ${y}h24"/>`).join("");
    return `<svg class="sna" viewBox="0 0 96 96" aria-hidden="true">
      <defs>${defs}
        <linearGradient id="${u}d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#262b31"/><stop offset=".5" stop-color="#434b55"/><stop offset="1" stop-color="#22272d"/></linearGradient>
        <linearGradient id="${u}o" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fb923c"/><stop offset=".55" stop-color="#f97316"/><stop offset="1" stop-color="#c2560c"/></linearGradient>
        <clipPath id="${u}k"><path d="M38 70h20l-1.6-6q3.4-6 0-12l1.6-6H38l1.6 6q-3.4 6 0 12z"/></clipPath></defs>
      ${shadow(89, 32)}<g class="body">
      <rect x="20" y="86" width="6" height="2.6" rx="1" fill="#3a4048"/><rect x="70" y="86" width="6" height="2.6" rx="1" fill="#3a4048"/>
      <circle cx="30" cy="8.5" r="6.5" fill="url(#${u}o)" stroke="#a84a0a" stroke-width=".6"/><circle cx="30" cy="8.5" r="2.2" fill="#2b3138"/>
      <path d="M35 12.5C42 18 46.5 25 47.4 31" fill="none" stroke="#f97316" stroke-width=".9"/>
      <rect x="19" y="15" width="5" height="63" rx="1.2" fill="url(#${u}d)"/><rect x="72" y="15" width="5" height="63" rx="1.2" fill="url(#${u}d)"/>
      <rect x="17" y="13" width="62" height="5" rx="1.6" fill="url(#${u}d)"/>
      <rect x="22" y="35.5" width="52" height="2.6" rx="1.3" fill="url(#${u}c)" stroke="#8d959e" stroke-width=".4"/>
      <rect x="30" y="74" width="36" height="2.4" rx=".8" fill="#2b3138"/>
      <rect x="24" y="70" width="48" height="4" rx="1" fill="#c8a35a" stroke="#94742f" stroke-width=".5"/>
      <g class="obj" style="transform-origin:48px 70px"><path d="M38 70h20l-1.6-6q3.4-6 0-12l1.6-6H38l1.6 6q-3.4 6 0 12z" fill="url(#${u}o)"/>
        <g clip-path="url(#${u}k)" stroke="#fff" stroke-width=".5" opacity=".28">${layers}</g></g>
      <g class="head"><rect x="42" y="30" width="12" height="11" rx="2" fill="url(#${u}d)"/><rect x="43.6" y="32" width="8.8" height="2.6" rx="1" fill="#f97316"/>
        <path d="M46 41h4l-1.2 3.6h-1.6z" fill="#c8a35a"/><circle class="hot" cx="48" cy="45.2" r="1.3"/></g>
      <rect x="16" y="76" width="64" height="10.5" rx="2.6" fill="url(#${u}d)"/>
      <rect x="21" y="78.6" width="17" height="5.6" rx="1" fill="#0b1118"/>${snApplLcd(29.5, 82.8)}
      <circle cx="43" cy="81.4" r="2" fill="url(#${u}c)"/>
      <path class="track" d="M49 81.4H74"/><path class="prog" d="M49 81.4H74" pathLength="100"/></g>
      ${snApplBadge(77, 13)}</svg>`;
  }
  return "";
}

const SN_APPL_SVG_CSS = `
  .sna { width: 100%; height: auto; display: block; overflow: visible;
    --sa: #8a939c; --run: #22d3ee; --done: #ff9a1f; --err: #ef4444; --ring: #22c55e; }
  .s-running .sna { --sa: var(--run); }
  .s-done .sna { --sa: var(--done); }
  .s-error .sna { --sa: var(--err); }
  .s-paused .sna { --sa: #cbd5e1; }
  .s-off .sna { opacity: .55; filter: saturate(.4); }
  .sna * { transform-box: view-box; }
  .sna .lcd { font: 700 4.6px/1 ui-monospace, "DejaVu Sans Mono", Menlo, monospace; text-anchor: middle; fill: var(--sa); display: none; letter-spacing: .3px; }
  .s-idle .sna .l-idle, .s-running .sna .l-run, .s-paused .sna .l-pause, .s-done .sna .l-done, .s-error .sna .l-error { display: inline; }
  .sna .keys circle { fill: #d9dee3; stroke: #b9c0c7; stroke-width: .4; }
  .s-running .sna .keys circle:first-child, .s-done .sna .keys circle:first-child, .s-error .sna .keys circle:first-child { fill: var(--sa); stroke: none; }
  .sna .dots circle { fill: #3b4652; }
  .sna .track, .sna .prog { fill: none; stroke-width: 3; stroke-linecap: round; opacity: 0; }
  .sna .track { stroke: #000; }
  .sna .prog { stroke: var(--run); }
  .s-running .sna.has-p .prog, .s-paused .sna.has-p .prog { opacity: 1; }
  .s-running .sna.has-p .track, .s-paused .sna.has-p .track { opacity: .1; }
  .s-paused .sna .prog { stroke: #94a3b8; }
  .s-paused .sna .clothes { opacity: 1; }
  .s-paused .sna .wt { opacity: .45; }
  .s-paused .sna .led { stroke: #94a3b8; }
  .s-paused .sna .lcd { animation: sna-glow 2s ease-in-out infinite; }
  .sna .hot { fill: #4b5563; }
  .sna .slat { fill: #c3c9cf; }
  .s-running .sna .slat { fill: #9fc7e6; }
  .sna .air path { fill: none; stroke: #7fc4f2; stroke-width: 1.8; stroke-linecap: round; opacity: 0; }
  .s-running .sna .air path { animation: sna-heat 1.8s ease-in-out infinite; }
  .s-running .sna .air path:nth-child(2) { animation-delay: -.6s; }
  .s-running .sna .air path:nth-child(3) { animation-delay: -1.2s; }
  .s-running .sna .tank { animation: sna-wave 2.4s linear infinite; }
  .sna .pipe { fill: none; stroke-width: 4.5; stroke-linecap: round; }
  .sna .pipe.cold { stroke: #4a9fe0; } .sna .pipe.hot { stroke: #c9876d; }
  .s-running .sna .pipe.hot { stroke: #ff5a1f; animation: sna-glow 1.6s ease-in-out infinite; }
  .sna .bw-hot { opacity: 0; } .sna .bub circle { fill: #fff; opacity: 0; }
  .s-running .sna .bw-hot { animation: sna-warm 6s ease-in-out infinite alternate; }
  .s-paused .sna .bw-hot, .s-done .sna .bw-hot { opacity: .8; }
  .s-running .sna .bub circle { animation: sna-rise 1.8s ease-in infinite; }
  .s-running .sna .bub circle:nth-child(2) { animation-delay: -.6s; }
  .s-running .sna .bub circle:nth-child(3) { animation-delay: -1.2s; }
  .sna .hled { fill: #3b4652; }
  .s-running .sna .hled { fill: #ff5a1f; animation: sna-glow 1.2s ease-in-out infinite; }
  .s-error .sna .hled { fill: var(--err); }
  .sna .glow { opacity: 0; }
  .sna .elem { fill: none; stroke: #5b636d; stroke-width: 1.4; stroke-linejoin: round; }
  .s-running .sna .glow { opacity: 1; animation: sna-glow 3s ease-in-out infinite; }
  .s-running .sna .elem { stroke: #ff5a1f; }
  .s-paused .sna .glow, .s-done .sna .glow { opacity: .35; }
  .sna .dock-led { fill: #9aa3ad; } .sna .bolt { fill: #22c55e; opacity: 0; }
  .charging .sna .dock-led { fill: #22c55e; animation: sna-glow 2.4s ease-in-out infinite; }
  .charging .sna .bolt { opacity: 1; animation: sna-glow 2.4s ease-in-out infinite; }
  .s-running .sna .dock-led, .s-error .sna .dock-led, .s-paused .sna .dock-led { fill: #5f6873; }
  .sna .pos { transition: transform .8s ease-in-out; }
  .s-running .sna .pos, .s-paused .sna .pos, .s-error .sna .pos { transform: translate(-22px, 6px); }
  .s-running.returning .sna .pos { transform: none; animation: sna-home 3.4s ease-in-out infinite; }
  .s-running.returning .sna .led { stroke: var(--ring); stroke-dasharray: none; animation: sna-blink 1.2s steps(1) infinite; }
  .s-running.returning .sna .rb { animation: none; }
  .s-running .sna .hot { fill: #ff7a1a; animation: sna-glow .6s ease-in-out infinite; }
  .s-running .sna .head { animation: sna-print 2.4s ease-in-out infinite alternate; }
  .s-running .sna:not(.has-p) .obj { animation: sna-grow 9s linear infinite; }
  .sna .obj { opacity: 0; }
  .s-running .sna .obj, .s-paused .sna .obj, .s-done .sna .obj, .s-error .sna .obj { opacity: 1; }
  .s-done .sna .obj, .s-error .sna:not(.has-p) .obj { transform: none !important; }
  .sna .halo { fill: none; stroke: var(--sa); stroke-width: 2; opacity: 0; }
  .sna .clothes, .sna .wt, .sna .heat, .sna .drops, .sna .spark, .sna .floor, .sna .dust { opacity: 0; }
  .sna .pile { opacity: 0; }
  .s-done .sna .pile, .s-error .sna .pile { opacity: .95; }
  .sna .holes circle { fill: #fff; opacity: .22; }
  .sna .wt { fill: #5ab8f0; opacity: 0; }
  .sna .heat path { fill: none; stroke: #ff8a3d; stroke-width: 1.8; stroke-linecap: round; }
  .sna .drops path { stroke: #7fd8ff; stroke-width: 1.6; stroke-linecap: round; }
  .sna .spark path { fill: #ffd27a; }
  .sna .dust circle { fill: #9a8c7c; }
  .sna .brush path { stroke: #4a515a; stroke-width: 1.8; stroke-linecap: round; }
  .sna .led { fill: none; stroke: #b8c0c8; stroke-width: 2.2; }
  .s-running .sna .led { stroke: var(--ring); stroke-dasharray: 22 8; animation: sna-dash 2.4s linear infinite; }
  .s-done .sna .led, .s-error .sna .led { stroke: var(--sa); }
  .sna .eye { fill: #59616a; }
  .s-running .sna .eye { fill: var(--run); }
  .s-running .sna .clothes, .s-running .sna .heat, .s-running .sna .drops, .s-running .sna .dust { opacity: 1; }
  .s-running .sna .wt { opacity: .45; animation: sna-wave 1.2s linear infinite; }
  .s-running .sna .drum { transform-origin: 48px 57px; animation: sna-spin 1.6s linear infinite; }
  .s-running .sna .heat path { animation: sna-heat 1.6s ease-in-out infinite; }
  .s-running .sna .heat path:nth-child(2) { animation-delay: -.5s; }
  .s-running .sna .heat path:nth-child(3) { animation-delay: -1s; }
  .s-running .sna .dots circle { fill: var(--run); animation: sna-blink 1.6s steps(1) infinite; }
  .s-running .sna .dots circle:nth-child(2) { animation-delay: .4s; }
  .s-running .sna .dots circle:nth-child(3) { animation-delay: .8s; }
  .s-running .sna .dots circle:nth-child(4) { animation-delay: 1.2s; }
  .s-running .sna .drops path { animation: sna-drop 1s linear infinite; }
  .s-running .sna .drops path:nth-child(2n) { animation-delay: -.35s; }
  .s-running .sna .drops path:nth-child(3n) { animation-delay: -.7s; }
  .s-running .sna .floor { opacity: .35; fill: var(--run); }
  .s-running .sna .brush { animation: sna-spin .45s linear infinite; }
  .s-running .sna .rb { transform-origin: 48px 56px; animation: sna-roam 3.2s ease-in-out infinite; }
  .s-running .sna g.body:has(.halo) { animation: sna-hum .22s linear infinite; }
  .s-running .sna .dust circle { animation: sna-suck 3s ease-in infinite; }
  .s-running .sna .dust circle:nth-child(2) { animation-delay: -.8s; }
  .s-running .sna .dust circle:nth-child(3) { animation-delay: -1.6s; }
  .s-running .sna .dust circle:nth-child(4) { animation-delay: -2.3s; }
  .s-done .sna .halo, .s-error .sna .halo { opacity: 1; }
  .s-done .sna .spark, .s-done .sna .floor { opacity: 1; }
  .s-done .sna .halo, .s-done .sna .floor, .s-done .sna .lcd, .s-done .sna .led { animation: sna-glow 2.4s ease-in-out infinite; }
  .s-done .sna .spark path { transform-box: fill-box; transform-origin: center; animation: sna-glint 2.4s ease-in-out infinite; }
  .s-done .sna .spark path:nth-child(2) { animation-delay: -1.2s; }
  .s-error .sna .rb { transform-origin: 48px 56px; }
  .s-error .sna .body { animation: sna-shake 2.6s ease-in-out infinite; }
  .s-error .sna .lcd, .s-error .sna .halo, .s-error .sna .led { animation: sna-blink 1s steps(1) infinite; }
  .sna .badge { display: none; }
  .sna .badge circle:first-child { stroke: #fff; stroke-width: 2.2; }
  .sna .b-done circle { fill: var(--done); } .sna .b-done path { fill: none; stroke: #fff; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
  .sna .b-error circle { fill: var(--err); } .sna .b-error rect, .sna .b-error circle + rect + circle { fill: #fff; }
  .sna .b-snooze circle:first-child { fill: #64748b; }
  .sna .b-snooze circle + circle, .sna .b-snooze path { fill: none; stroke: #fff; stroke-width: 2; stroke-linecap: round; }
  .sna .b-pause circle { fill: #64748b; } .sna .b-pause rect { fill: #fff; }
  .s-done.snooze .sna .b-done { display: none !important; }
  .s-done.snooze .sna .b-snooze, .s-paused .sna .b-pause { display: inline; filter: drop-shadow(0 1px 1.5px rgba(0,0,0,.35)); }
  .s-done.snooze .sna .halo, .s-done.snooze .sna .floor, .s-done.snooze .sna .lcd, .s-done.snooze .sna .led { animation: none; opacity: .7; }
  .s-done.stale .sna .b-done { animation: sna-pop-big .9s ease-in-out infinite; }
  .s-done.stale .sna .halo, .s-done.stale .sna .lcd, .s-done.stale .sna .led, .s-done.stale .sna .floor { animation: sna-blink .9s steps(1) infinite; }
  .s-done .sna .b-done, .s-error .sna .b-error { display: inline; filter: drop-shadow(0 1px 1.5px rgba(0,0,0,.35)); }
  .s-done .sna .b-done { animation: sna-pop 2.4s ease-in-out infinite; }
  .s-error .sna .b-error { animation: sna-pop 1s ease-in-out infinite; }
  .s-done .sna .halo, .s-error .sna .halo { stroke-width: 3.2; }
  @keyframes sna-home { from { transform: translate(-22px, 6px); } 80%, to { transform: translate(0, 0); } }
  @keyframes sna-warm { from { opacity: .6; } to { opacity: 1; } }
  @keyframes sna-rise { 0% { opacity: .9; transform: translateY(0); } 100% { opacity: 0; transform: translateY(-20px); } }
  @keyframes sna-pop-big { 0%, 100% { transform: scale(1.05); } 50% { transform: scale(1.3); } }
  @keyframes sna-print { from { transform: translateX(-12px); } to { transform: translateX(12px); } }
  @keyframes sna-grow { from { transform: scaleY(.05); } 90%, to { transform: scaleY(1); } }
  @keyframes sna-pop { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.14); } }
  @keyframes sna-spin { to { transform: rotate(360deg); } }
  @keyframes sna-dash { to { stroke-dashoffset: -60; } }
  @keyframes sna-wave { to { transform: translateX(-14px); } }
  @keyframes sna-heat { 0%, 100% { opacity: .2; transform: translateY(1px); } 50% { opacity: 1; transform: translateY(-2px); } }
  @keyframes sna-blink { 50% { opacity: .25; } }
  @keyframes sna-drop { from { transform: translateY(0); opacity: 1; } 80% { opacity: 1; } to { transform: translateY(36px); opacity: 0; } }
  @keyframes sna-roam { 0%, 100% { transform: translate(0, 0); } 30% { transform: translate(-3px, -1.5px); } 70% { transform: translate(3px, -.5px); } }
  @keyframes sna-hum { 50% { transform: translateX(.45px); } }
  @keyframes sna-suck { 0% { opacity: 1; transform: translateY(0); } 60%, 100% { opacity: 0; transform: translateY(-10px); } }
  @keyframes sna-glow { 0%, 100% { opacity: 1; } 50% { opacity: .4; } }
  @keyframes sna-glint { 0%, 100% { transform: scale(.4); opacity: .3; } 50% { transform: scale(1.15); opacity: 1; } }
  @keyframes sna-shake { 0%, 70%, 100% { transform: translateX(0); } 74%, 82%, 90% { transform: translateX(-2px); } 78%, 86%, 94% { transform: translateX(2px); } }
  .still .sna *, .still .sna { animation: none !important; }
  @media (prefers-reduced-motion: reduce) { .sna, .sna * { animation: none !important; } }
`;

let snApplSvgN = 0; // unique ids (gradients, clips) across the drawings of the page

/** Which drawing: by type, a robot with or without its dock; null without one. */
function snApplArtKind(ap, config) {
  const k = SN_APPL_SVG_KIND[ap.type] || (ap.kind === "vacuum" ? "robot" : null);
  if (k === "robot") return (ap.dock ?? (config && config.robot_dock !== false)) ? "robot_dock" : "robot";
  return k;
}

/** Statistics rows -> bins { t, dt, mean, max }. */
function snApplBins(rows, dt) {
  return (rows || []).map((r) => ({ t: typeof r.start === "number" ? r.start : Date.parse(r.start), dt,
    mean: r.mean != null ? +r.mean : null, max: r.max != null ? +r.max : null })).filter((b) => Number.isFinite(b.t));
}

/**
 * 1.0.0: no new statistics / history read for this entry: one on its way (two cards, a refresh: `inflight`),
 * a recent one (10 min, after an error SN_APPL_RETRY), or - forced - one less than a minute old.
 */
function snApplGuard(have, force) {
  if (have && (have.loading || have.inflight || (!force && Date.now() - have.at < (have.error ? SN_APPL_RETRY : 600000)))) return true;
  return !!(have && force && !have.error && Date.now() - have.at < 60000);
}

/** 1.0.0: a read that failed (a timeout while the phone wakes up): what was shown stays, `retry` runs again soon. */
function snApplFail(entry, e, retry) {
  const fails = (entry.fails || 0) + 1;
  if (entry.at && !entry.error) Object.assign(entry, { loading: false, fails, at: Date.now() - 600000 + SN_APPL_RETRY });
  else Object.assign(entry, { loading: false, fails, error: (e && e.message) || String(e), at: Date.now() });
  clearTimeout(entry.retryT);
  entry.retryT = setTimeout(retry, Math.min(600000, SN_APPL_RETRY * 2 ** (fails - 1)));
}

const snAppl = {
  entries: null,   // usable Autonotify entries
  flows: 0,        // appliances found and waiting to be set up (admins)
  at: 0,
  busy: false,
  rows: [],        // archive summaries of the last two days that look like Autonotify's
  rowsAt: 0,
  rowsBusy: false,
  docs: new Map(), // id -> classified event of a full document
  events: new Map(), // entry_id -> [{ t, kind }] newest first
  finished: new Set(), // "entry|t" marked emptied from a card, until the archive says so
  reminded: new Set(), // "entry|t" "Remind me later" pressed on a card, until the next reminder
  stats: new Map(), // power entity -> { bins, done, current, types, loading, error, at }
  _list: null, _listKey: null,
  _lists: new Map(), // 1.0.0 (perf): config key -> { list, key } - two cards with different configs no longer evict each other

  ensure(hass) {
    if (!hass || !hass.callWS) return;
    if (!this.busy && Date.now() - this.at > 300000) {
      this.busy = true;
      const admin = snIsAdmin(hass);
      Promise.all([
        snAppliances.read(hass), // the names of snAppliances too
        admin ? snWS(hass, { type: "config_entries/flow/progress" }).catch(() => []) : Promise.resolve([]),
      ]).then(([entries, flows]) => {
        this.entries = snApplUsable(entries);
        this.flows = (flows || []).filter((f) => f && f.handler === "appliance_autonotify").length;
        this._list = null;
        this._lists.clear();
      }).finally(() => {
        this.busy = false;
        this.at = Date.now();
        this.refreshEvents(hass, true);
        snApplFire();
      });
    } else if (this.entries) this.refreshEvents(hass);
  },

  /** The appliances for this card's config (cached until entries, registry or config change). */
  appliances(hass, config) {
    if (!this.entries) return [];
    const over = (config && config.appliances) || {};
    const hide = new Set(((config && config.hide) || []).map(String));
    const manual = ((config && config.devices) || []).filter((d) => d && d.name);
    const ck = JSON.stringify(over) + "|" + [...hide].join(",") + "|" + JSON.stringify(manual);
    const key = [this.entries, hass.entities, hass.devices];
    if (this._listKey === null) this._lists.clear(); // `_listKey = null` forgets every list (as before: the one list)
    const hit = this._lists.get(ck);
    if (hit && key.every((k, i) => k === hit.key[i])) { this._list = hit.list; this._listKey = hit.key; return hit.list; }
    this._list = this.entries.filter((e) => !hide.has(e.entry_id) && !hide.has(e.title))
      .map((e) => snApplResolve(hass, e, over[e.entry_id] || over[e.title]))
      .concat(manual.map((d) => Object.assign(snApplResolve(hass, { entry_id: `manual_${snApplSlug(d.name)}`, title: d.name }, d), { manual: true })));
    this._listKey = key;
    this._lists.set(ck, { list: this._list, key });
    for (const ap of this._list) if (ap.power || ap.vacuum || ap.cycle) this.loadStats(hass, ap);
    return this._list;
  },

  eventsOf(id) {
    return this.events.get(id) || null;
  },

  markRemind(id) {
    const ev = this.events.get(id);
    if (ev && ev[0]) this.reminded.add(id + "|" + ev[0].t);
    snApplFire();
  },

  markFinished(id) {
    const ev = this.events.get(id);
    if (ev && ev[0]) this.finished.add(id + "|" + ev[0].t);
    snApplFire();
  },

  /**
   * Read the last two days of summaries (then only the newest), and in full what decides each state.
   * 1.0.0 (perf): read again only when sensor.supernotify_notifications changed or a live event came
   * (snArchiveStore.pokes) - not every 30 s - and at the latest every 10 minutes.
   */
  refreshEvents(hass, force) {
    if (!this.entries || !this.entries.length || this.rowsBusy) return;
    const svc = hass.services && hass.services.supernotify && hass.services.supernotify.enquire_archive;
    if (!svc || !snAccess(hass).archive) return;
    const cnt = snApplRaw(hass, "sensor.supernotify_notifications");
    const stamp = `${cnt ? cnt.last_updated : ""}|${snArchiveStore.pokes}`;
    if (!force && this.rowsAt && (stamp === this.rowsStamp ? Date.now() - this.rowsAt < 600000 : Date.now() - this.rowsAt < 2000)) return;
    this.rowsStamp = stamp;
    this.rowsBusy = true;
    const before = this._evSig();
    const from = this.rowsAt ? new Date(this.rowsAt - 600000) : new Date(Date.now() - 48 * 3600000);
    snWS(hass, { type: "call_service", domain: "supernotify", service: "enquire_archive",
      service_data: { verbosity: "summary", after: from.toISOString(), limit: 500 }, return_response: true })
      .then((r) => {
        const got = ((r && r.response && r.response.notifications) || []).filter(snIsObj);
        // all of them: a title of Autonotify's can be anything ("🧺 Bucato pronto"), its tag says whose it is
        const seen = new Set(got.map((n) => n.id));
        const cut = Date.now() - 48 * 3600000;
        this.rows = got.concat(this.rows.filter((n) => !seen.has(n.id))).filter((n) => Date.parse(n.created) >= cut)
          .sort(snByCreatedDesc);
        this.rowsAt = Date.now();
        return this._classify(hass);
      })
      .catch(() => { this.rowsAt = Date.now(); })
      .finally(() => { this.rowsBusy = false; if (this._evSig() !== before) snApplFire(); });
  },

  /** 1.0.0 (perf): what the cards draw from the archive - the events of each appliance. */
  _evSig() {
    let sig = "";
    for (const [id, ev] of this.events) sig += `${id}:${ev.more ? 1 : 0}:${ev.map((e) => `${e.kind}@${e.t}`).join(",")};`;
    return sig;
  },

  /** Per appliance, read in full the newest rows until its state is known (at most 16). */
  async _classify(hass) {
    // the newest rows no appliance's name is in: read once (kept), their tag says the appliance
    const names = this.entries.map((e) => e.title.toLowerCase());
    // 1.0.0 (perf): the classified documents of the two days read only - older ones are never looked at again
    const keep = new Set(this.rows.map((r) => r.id));
    for (const id of this.docs.keys()) if (!keep.has(id)) this.docs.delete(id);
    // 1.0.0 (perf): read without touching the archive card's store (its list is not rebuilt for them)
    for (const n of this.rows.filter((r) => !snApplRowEntry(r, this.entries, names)).slice(0, SN_APPL_UNNAMED)) {
      if (this.docs.has(n.id)) continue;
      const doc = await snArchiveStore.doc(hass, n.id, true).catch(() => null);
      if (doc) this.docs.set(n.id, snApplClassify(doc, null));
    }
    for (const e of this.entries) {
      const name = e.title.toLowerCase();
      const rows = this.rows.filter((n) => snApplRowEntry(n, [e], [name]) || (this.docs.get(n.id) || {}).entry === e.entry_id);
      const ev = [];
      let read = 0;
      for (const n of rows.slice(0, 16)) {
        read++;
        let c = this.docs.get(n.id);
        if (!c) {
          const doc = await snArchiveStore.doc(hass, n.id, true).catch(() => null);
          if (!doc) continue;
          c = snApplClassify(doc, e.entry_id);
          this.docs.set(n.id, c);
        }
        if (!c || c.entry !== e.entry_id) continue;
        if (c.kind === "other") continue;
        ev.push(c);
        // enough once past the start of the last cycle (the live run before its clear)
        const ci = ev.findIndex((x) => x.kind === "clear");
        if (ci >= 0 && ev.length > ci + 1 && c.kind !== "live") break;
      }
      // a run of live updates longer than what was read: its start is not known from here
      ev.more = rows.length > read;
      this.events.set(e.entry_id, ev);
    }
  },

  /** The cycles and energy of an appliance with a power sensor, from the recorder's statistics; a robot's cleanings. */
  cyclesOf(ap) {
    const id = ap.power || ap.vacuum || ap.cycle;
    return id ? this.stats.get(id) || null : null;
  },

  loadStats(hass, ap, force) {
    if (!ap.power && (ap.vacuum || ap.cycle)) return this.loadRuns(hass, ap, force);
    const id = ap.power;
    if (!id || !hass.callWS) return;
    const have = this.stats.get(id);
    if (snApplGuard(have, force)) return;
    const entry = have || { bins: [], done: [], types: {}, loading: true, at: 0 };
    entry.loading = !have || !have.bins.length;
    entry.inflight = true;
    this.stats.set(id, entry);
    const now = Date.now();
    const fineFrom = new Date(now - SN_APPL_FINE_DAYS * 86400000); fineFrom.setMinutes(0, 0, 0);
    const { w0, y0 } = snApplPeriodStarts(now);
    const from = new Date(Math.min(y0.getTime(), w0.getTime()));
    // the hourly part before the fine window is kept in this browser and never read again
    const cache = SN_APPL_STORE.load();
    const mine = cache && cache[id] && cache[id].from === from.getTime() ? cache[id] : null;
    const hourFrom = mine ? new Date(mine.upto) : from;
    // 1.0.0 (perf): the 5-minute rows already read are kept - only the last hour is read again (a late
    // statistic is corrected), the whole window on the first reading or after an error
    const fine0 = entry.fine && !entry.error ? entry.fine.filter((b) => b.t >= fineFrom.getTime()) : null;
    const last = fine0 && fine0.length ? fine0[fine0.length - 1].t : null;
    const fineRead = last != null ? new Date(Math.max(fineFrom.getTime(), last - 3600000)) : fineFrom;
    const reads = [snWS(hass, { type: "recorder/statistics_during_period", start_time: fineRead.toISOString(),
      end_time: new Date(now).toISOString(), statistic_ids: [id], period: "5minute", types: ["mean", "max"] }, SN_APPL_READ_MS)];
    if (hourFrom < fineFrom) {
      reads.push(snWS(hass, { type: "recorder/statistics_during_period", start_time: hourFrom.toISOString(),
        end_time: fineFrom.toISOString(), statistic_ids: [id], period: "hour", types: ["mean", "max"] }, SN_APPL_READ_MS));
    }
    Promise.all(reads).then(([fine, hour]) => {
      const hb = (mine ? mine.rows : []).concat(snApplBins(hour && hour[id], 3600000).map((b) => [b.t, b.mean, b.max]))
        .filter((r) => r[0] < fineFrom.getTime());
      {
        // 1.0.0: read the blob again right before writing - the other appliances load in the
        // same tick and each one wrote back the copy it read at the start (the last one won)
        const c = SN_APPL_STORE.load();
        const r1 = (v) => (typeof v === "number" ? Math.round(v * 10) / 10 : v);
        c[id] = { from: from.getTime(), upto: fineFrom.getTime(), rows: hb.map(([t, mean, max]) => [t, r1(mean), r1(max)]) };
        SN_APPL_STORE.save(c);
      }
      const got = snApplBins(fine && fine[id], 300000);
      const fineAll = (fine0 || []).filter((b) => b.t < fineRead.getTime()).concat(got);
      fineAll.sort((a, b) => a.t - b.t);
      entry.fine = fineAll;
      const bins = hb.map(([t, mean, max]) => ({ t, dt: 3600000, mean, max })).concat(fineAll);
      bins.sort((a, b) => a.t - b.t);
      const all = snApplCycles(bins, ap.threshold, ap.grace, ap.minDur);
      // the cycle still going: its last bin is in the last grace period
      const lastBin = bins.length ? bins[bins.length - 1] : null;
      const open = all.length && lastBin && all[all.length - 1].end >= lastBin.t + lastBin.dt - 1 && now - all[all.length - 1].end < Math.max(ap.grace, 600000)
        ? all.pop() : null;
      const durs = all.map((c) => c.end - c.start).sort((a, b) => a - b);
      const med = durs.length ? durs[Math.floor(durs.length / 2)] : 0;
      all.forEach((c) => { if (durs.length >= 3 && c.end - c.start > 3 * med) c.anomalous = true; });
      Object.assign(entry, { bins, done: all, current: open, types: snApplTypes(all), coarse: all.some((c) => c.coarse),
        loading: false, error: null, fails: 0, at: Date.now() });
    }).catch((e) => snApplFail(entry, e, () => this.loadStats(hass, ap))).finally(() => { entry.inflight = false; snApplFire(); });
  },

  /**
   * A robot or a device with a state of its own: the periods from its totals (cleanings, hours, m²:
   * the daily change of their long-term statistics), each run from its state history.
   */
  loadRuns(hass, ap, force) {
    const id = ap.vacuum || ap.cycle;
    if (!id || !hass.callWS) return;
    const have = this.stats.get(id);
    if (snApplGuard(have, force)) return;
    const entry = have || { done: [], types: {}, loading: true, at: 0 };
    entry.loading = !have;
    entry.inflight = true;
    this.stats.set(id, entry);
    const now = Date.now();
    const { w0, y0 } = snApplPeriodStarts(now);
    const from = new Date(Math.min(y0.getTime(), w0.getTime()));
    const vs = ap.vstats || {};
    const totals = [vs.count, vs.time, vs.area].filter(Boolean);
    const ids = [id, vs.last_area, vs.weight, vs.name].filter(Boolean);
    const cut = now - SN_APPL_VAC_DAYS * 86400000;
    // 1.0.0 (perf): the 30 days of history already read are kept - only from an hour before the last
    // reading on; the whole window the first time, after an error or when the entities changed
    const h0 = entry.hist && !entry.error && entry.histIds === ids.join(",") ? entry.hist : null;
    const histRead = h0 ? Math.max(cut, entry.histAt - 3600000) : cut;
    const reads = [snWS(hass, { type: "history/history_during_period", start_time: new Date(histRead).toISOString(),
      end_time: new Date(now).toISOString(), entity_ids: ids, minimal_response: true,
      no_attributes: true, significant_changes_only: false }, SN_APPL_READ_MS),
    totals.length ? snWS(hass, { type: "recorder/statistics_during_period", start_time: from.toISOString(), end_time: new Date(now).toISOString(),
      statistic_ids: totals, period: "day", types: ["change"] }, SN_APPL_READ_MS) : Promise.resolve(null)];
    Promise.all(reads).then(([hist, stats]) => {
      const merged = {};
      for (const k of ids) {
        const got = (hist && hist[k] || []).map((x) => ({ t: (x.lu != null ? x.lu : x.lc) * 1000, s: x.s })).filter((x) => Number.isFinite(x.t));
        // the history read again replaces what was read from that time on; what fell out of the 30 days
        // goes, its last state kept as the state at the start of the window (as a full reading has it)
        let old = h0 ? (h0[k] || []).filter((x) => x.t < histRead) : [];
        const before = old.filter((x) => x.t < cut);
        old = old.filter((x) => x.t >= cut);
        if (before.length && !(old.length && old[0].t === cut)) old.unshift({ t: cut, s: before[before.length - 1].s });
        merged[k] = old.concat(got);
      }
      entry.hist = merged;
      entry.histIds = ids.join(",");
      entry.histAt = now;
      const pts = (k) => (k && merged[k]) || [];
      const { done, current } = snApplRunCycles(pts(id), { area: pts(vs.last_area), weight: pts(vs.weight), name: pts(vs.name) },
        ap.vacuum ? SN_APPL_RUN_VAC : SN_APPL_RUN_DEV);
      const first = pts(id)[0];
      // a counter that went back (robot replaced, reset) counts nothing
      const rows = (k) => ((stats && k && stats[k]) || []).map((r) => ({ t: typeof r.start === "number" ? r.start : Date.parse(r.start), v: Math.max(0, +r.change || 0) }));
      const tot = stats ? { count: rows(vs.count), time: rows(vs.time), area: rows(vs.area) } : null;
      Object.assign(entry, { done, current, types: snApplTypes(done.filter((c) => !c.failed)), totals: tot, histFrom: first ? first.t : now,
        loading: false, error: null, fails: 0, at: Date.now() });
    }).catch((e) => snApplFail(entry, e, () => this.loadStats(hass, ap))).finally(() => { entry.inflight = false; snApplFire(); });
  },
};

/**
 * A state history -> runs { start, end, area, weight, name, failed }: gaps under 10 minutes joined,
 * under a minute dropped; area and filament the highest value seen, the name the last one. A robot back
 * on its dock to wash its mop is still on the same cleaning: with the area of the cleaning under way, two
 * runs up to 45 minutes apart are one unless that area went back to zero between them (a new cleaning).
 */
function snApplRunCycles(pts, extra, runStates) {
  const RUN = new Set(runStates);
  const raw = [];
  let cur = null;
  for (const x of pts) {
    const st = String(x.s).toLowerCase();
    if (RUN.has(st)) { if (!cur) cur = { start: x.t }; }
    else if (cur) { cur.end = x.t; cur.failed = SN_APPL_FAILED.includes(st); raw.push(cur); cur = null; }
  }
  const areas = (extra.area || []).map((x) => ({ t: x.t, v: parseFloat(x.s) })).filter((x) => Number.isFinite(x.v));
  // the area of the cleaning under way went back between a run and the next: the robot began another
  const restarted = (a, b) => {
    const v = areas.filter((x) => x.t > a.start && x.t <= b.start + 60000);
    return v.some((x, i) => i > 0 && x.v < v[i - 1].v);
  };
  const same = (a, b) => b.start - a.end < 600000 || (areas.length > 0 && b.start - a.end < SN_APPL_SAME_RUN && !restarted(a, b));
  const out = [];
  for (const c of raw) {
    const prev = out[out.length - 1];
    if (prev && same(prev, c)) { prev.end = c.end; prev.failed = c.failed; }
    else out.push({ ...c });
  }
  if (cur && out.length && same(out[out.length - 1], cur)) cur.start = out.pop().start;
  const within = (list, c) => (list || []).filter((x) => x.t >= c.start - 60000 && x.t <= c.end + 600000);
  const top = (list, c) => { const v = within(list, c).map((x) => parseFloat(x.s)).filter(Number.isFinite); return v.length ? Math.max(...v) : null; };
  const done = out.filter((c) => c.end - c.start >= 60000).map((c) => {
    const names = within(extra.name, c).map((x) => x.s).filter((v) => v && !["unknown", "unavailable", ""].includes(v));
    return { start: c.start, end: c.end, failed: !!c.failed, area: top(extra.area, c), weight: top(extra.weight, c), name: names.length ? names[names.length - 1] : null };
  });
  return { done, current: cur ? { start: cur.start } : null };
}

/** Today, week, month and year: runs, time, m² and filament - from the totals, else from the runs read. */
function snApplRunPeriods(cy, now) {
  const { d0, w0, m0, y0 } = snApplPeriodStarts(now);
  const t = cy.totals;
  const sum = (rows, f) => rows && rows.length ? rows.filter((r) => r.t >= f).reduce((x, r) => x + r.v, 0) : null;
  return [["today", d0], ["week", w0], ["month", m0], ["year", y0]].map(([key, from]) => {
    const f = from.getTime();
    const mine = cy.done.filter((c) => c.start >= f);
    const whole = f >= cy.histFrom; // the history read covers the whole period
    let n = t ? sum(t.count, f) : null;
    const h = t ? sum(t.time, f) : null;
    let area = t ? sum(t.area, f) : null;
    if (n == null) n = mine.length + (cy.current && cy.current.start >= f ? 1 : 0);
    // a counter that is only updated now and then can lag behind the runs read
    const ms = Math.max(h != null ? h * 3600000 : 0, mine.reduce((x, c) => x + (c.end - c.start), 0));
    if (area == null && whole && mine.some((c) => c.area != null)) area = mine.reduce((x, c) => x + (c.area || 0), 0);
    const weight = whole && mine.some((c) => c.weight != null) ? mine.reduce((x, c) => x + (c.weight || 0), 0) : null;
    return { key, cycles: Math.round(n), ms, area, weight, failed: mine.filter((c) => c.failed).length };
  });
}

/** The last 7 days (today first): runs started, time running, kWh from the power bins, area / filament of the runs. */
function snApplDays(cy, now) {
  const out = [];
  const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
  for (let i = 0; i < 7; i++) {
    const a = new Date(d0); a.setDate(a.getDate() - i);
    const b = new Date(a); b.setDate(b.getDate() + 1);
    const from = a.getTime(), to = b.getTime();
    const runs = cy.done.concat(cy.current ? [{ ...cy.current, end: cy.current.end || now }] : []).filter((c) => c.start >= from && c.start < to);
    const kwh = (cy.bins || []).filter((x) => x.t >= from && x.t < to).reduce((x, y) => x + (y.mean || 0) * y.dt / 3600000, 0) / 1000;
    const sum = (k) => runs.some((c) => c[k] != null) ? runs.reduce((x, c) => x + (c[k] || 0), 0) : null;
    out.push({ t: from, n: runs.length, ms: runs.reduce((x, c) => x + (c.end - c.start), 0), kwh, area: sum("area"), weight: sum("weight") });
  }
  return out;
}

/** The entries that are appliances: not the discovery one, not ignored or disabled. */
function snApplUsable(entries) {
  return (entries || []).filter((e) => e && e.entry_id && (!e.domain || e.domain === "appliance_autonotify")
    && e.source !== "ignore" && !e.disabled_by && e.title !== SN_APPL_DISCOVERY);
}

/** Does this archive summary come from that entry's appliance (its name is the title it sends with)? */
function snApplRowEntry(n, entries, names) {
  // "🧺 Lavatrice", "🤖 Bruno ha finito": the emoji and words a template puts around the name do not hide it
  const title = String(n.title || "").toLowerCase().replace(/^[^\p{L}\p{N}]+/u, "").trim();
  const msg = String(n.message || "").toLowerCase();
  return names.some((nm) => title === nm || title.startsWith(nm + " ") || (!title && msg.startsWith(nm + " ")));
}

/** What a full document says: live (start/progress), clear (end of cycle), end, emptied, stuck. */
function snApplClassify(doc, entryId) {
  const x = doc.extra_data || {};
  const t = Date.parse(doc.created);
  const entry = snArchiveAppliance(doc);
  if (!entry) {
    if (SN_APPL_STUCK.some((re) => re.test(String(doc.message || "")))) return { entry: entryId, t, kind: "stuck" };
    return { entry: entryId, t, kind: "other" };
  }
  const clear = !!x.mobile_push_clear_notification;
  let kind;
  if (/_end$/i.test(x.mobile_push_notification_tag)) kind = clear ? "emptied" : "end";
  else kind = clear ? "clear" : x.live_update ? "live" : "other";
  return { entry, t, kind };
}

/**
 * 1.0.0 (perf): `prev` and `next` are the HTML of a part of the appliances card. When they differ only in
 * the text of the [data-pw] spans (the power, the plug, the battery: they change every few seconds) those
 * spans get their new text and true is returned; otherwise nothing is touched and false (rebuild it all).
 */
const SN_APPL_PW_RE = /(<span [^>]*data-pw[^>]*>)([\s\S]*?)(<\/span>)/g;
function snApplPwPatch(root, prev, next) {
  const strip = (h) => h.replace(SN_APPL_PW_RE, "$1$3");
  if (strip(prev) !== strip(next)) return false;
  const texts = [...next.matchAll(SN_APPL_PW_RE)].map((m) => m[2]);
  const els = root.querySelectorAll("[data-pw]");
  if (els.length !== texts.length) return false;
  els.forEach((el, i) => { if (el.innerHTML !== texts[i]) el.innerHTML = texts[i]; });
  return true;
}

function snApplFire() {
  window.dispatchEvent(new CustomEvent("supernotify-appliances"));
}

function snApplCss(p) {
  return `
  :host { display: block; container-type: inline-size; }
  ha-card { padding: 14px; background: ${p.card}; color: ${p.ink}; }
  .hdr { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .ttl { flex: 1; font-size: 16px; }
  .newb { font-size: 12.5px; font-weight: 700; color: ${p.brandD}; text-decoration: none; border: 1.5px solid ${p.line};
    border-radius: 999px; padding: 6px 12px; min-height: 32px; display: inline-flex; align-items: center; }
  .empty { color: ${p.muted}; font-size: 13px; padding: 10px 0; }
  .ap { display: flex; gap: 14px; border: 1.5px solid ${p.line}; border-radius: 14px; padding: 12px; margin-bottom: 10px; transition: border-color .4s; }
  .ap.st-run { border-top: 4px solid var(--info-color, var(--primary-color, #039be5)); }
  .ap.st-done { border-top: 4px solid ${p.warn}; } .ap.st-err { border-top: 4px solid ${p.crit}; }
  .sheet.st-run { box-shadow: inset 0 4px 0 var(--info-color, var(--primary-color, #039be5)), 0 12px 40px rgba(0,0,0,.3); }
  .sheet.st-done { box-shadow: inset 0 4px 0 ${p.warn}, 0 12px 40px rgba(0,0,0,.3); }
  .sheet.st-err { box-shadow: inset 0 4px 0 ${p.crit}, 0 12px 40px rgba(0,0,0,.3); }
  ha-card[data-st="run"] { border-top: 4px solid var(--info-color, var(--primary-color, #039be5)); }
  ha-card[data-st="done"] { border-top: 4px solid ${p.warn}; } ha-card[data-st="err"] { border-top: 4px solid ${p.crit}; }
  .ph { display: grid; grid-template-columns: 176px minmax(0, 1fr) auto; gap: 14px; align-items: start; margin: 0 0 14px; }
  .hwrap { position: relative; width: 176px; height: 176px; }
  .pside { display: flex; flex-direction: column; gap: 10px; align-items: center; }
  .pside .chip.ic { width: 40px; height: 40px; min-height: 40px; padding: 0; border-radius: 50%; }
  .pside .x { min-width: 40px; min-height: 40px; font-size: 16px; }
  .pht .htx { margin-top: 10px; }
  .tdot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-left: 6px; vertical-align: 2px; background: ${p.warn}; }
  .tdot.bad { background: ${p.crit}; }
  .seec { margin-top: 12px; }
  .fsov { position: fixed; inset: 0; z-index: 10; background: ${p.panel}; color: ${p.ink}; overflow: auto; }
  .fs { max-width: 860px; margin: 0 auto; padding: 0 18px calc(24px + env(safe-area-inset-bottom, 0px)); box-sizing: border-box; }
  .fsh { position: sticky; top: 0; z-index: 1; background: ${p.panel}; display: flex; align-items: center; gap: 12px; padding: 12px 0 8px; }
  .fsh b { font-size: 18px; }
  .fs .bars { height: 180px; }
  .fs .bars .b { max-width: 28px; }
  .hbar { display: block; height: 8px; border-radius: 999px; background: ${p.soft}; overflow: hidden; margin: 8px 0 4px; }
  .hbar i { display: block; height: 100%; border-radius: 999px; transition: width .8s; }
  .htx .herr { color: ${p.crit}; font-weight: 700; font-size: 15px; }
  .hwrap .pv-art { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
  .hwrap .pv-art ha-icon { --mdc-icon-size: 80px; color: ${p.brandD}; }
  .htx { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .htx .lbl { font-size: 13px; color: ${p.muted}; }
  .htx .big { font-size: 34px; font-weight: 800; letter-spacing: -.5px; line-height: 1.1; font-variant-numeric: tabular-nums; }
  .htx .guess { font-size: 12px; color: ${p.muted}; font-style: italic; }
  .htx .hpp { margin-top: 6px; font-size: 13.5px; font-weight: 600; }
  .lstrip { display: grid; border: 1px solid ${p.line}; border-radius: 12px; margin: 0 0 12px; }
  .lstrip > div { padding: 8px 10px; display: flex; flex-direction: column; gap: 1px; min-width: 0; }
  .lstrip > div + div { border-left: 1px solid ${p.line}; }
  .lstrip .k { font-size: 10.5px; text-transform: uppercase; letter-spacing: .05em; color: ${p.muted}; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .lstrip b { font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .lstrip .v2 { font-size: 11.5px; color: ${p.muted}; white-space: nowrap; }
  .facts.two { grid-template-columns: max-content minmax(0, 1fr) max-content minmax(0, 1fr); gap: 8px 12px; }
  .facts.two dd { overflow-wrap: anywhere; }
  .facts dt ha-icon { --mdc-icon-size: 16px; color: ${p.muted}; margin-right: 6px; vertical-align: -3px; }
  .csec { margin-top: 14px; }
  .csec .ch { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .05em; color: ${p.muted}; margin-bottom: 8px; }
  .cgrid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 16px; }
  .ci { font: inherit; text-align: left; background: none; border: 0; padding: 0; color: inherit; cursor: pointer; display: grid;
    grid-template-columns: minmax(0, 1fr) auto; gap: 3px 6px; align-items: baseline; min-width: 0; }
  .ci .cn { font-size: 13px; color: ${p.muted}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ci b { font-size: 13px; font-variant-numeric: tabular-nums; }
  .ci .cb { grid-column: 1 / 3; height: 4px; border-radius: 999px; background: ${p.soft}; overflow: hidden; }
  .ci .cb i { display: block; height: 100%; border-radius: 999px; background: var(--info-color, var(--primary-color, #039be5)); }
  .ci.wrn b { color: ${p.warn}; } .ci.wrn .cb i { background: ${p.warn}; }
  .ci.bad b { color: ${p.crit}; } .ci.bad .cb i { background: ${p.crit}; }
  @media (max-width: 420px) { .ptab { padding: 10px 10px; font-size: 13.5px; } }
  @container (max-width: 460px) { .ph { grid-template-columns: 132px minmax(0, 1fr) auto; gap: 10px; } .hwrap { width: 132px; height: 132px; }
    .htx .big { font-size: 26px; } .pht b { font-size: 17px; } }
  .ap.flash { border-color: var(--primary-color, #03a9f4); box-shadow: 0 0 0 2px rgba(var(--rgb-primary-color, 3,169,244), .25); }
  .art { flex: 0 0 96px; min-height: 96px; display: flex; align-items: center; justify-content: center; cursor: pointer;
    border-radius: 12px; background: ${p.soft}; overflow: hidden; }
  .art.ill { background: none; padding: 4px; box-sizing: border-box; overflow: visible; }
  .art.ill > * { width: 100%; display: block; }
  ${SN_APPL_SVG_CSS}
  .offs .sna, .offs .sna * { animation-play-state: paused !important; }
  .art ha-icon { --mdc-icon-size: 56px; color: ${p.brandD}; }
  .main { flex: 1; min-width: 0; }
  .l1 { display: flex; align-items: center; gap: 4px 8px; flex-wrap: wrap; position: relative; padding-right: 40px; min-height: 28px; }
  .nm { font-size: 16px; }
  .st { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 650; color: ${p.muted}; }
  .dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; background: var(--disabled-text-color, #9e9e9e); flex: none; }
  .dot.run { background: var(--info-color, var(--primary-color, #039be5)); }
  .dot.done { background: var(--warning-color, #ff9800); }
  .dot.err { background: var(--error-color, #db4437); }
  .st.run { color: var(--info-color, var(--primary-color, #039be5)); } .st.done { color: ${p.warn}; } .st.err { color: ${p.crit}; }
  .more { position: absolute; right: -10px; top: -10px; border: 0; background: none; color: ${p.muted}; font-size: 22px; line-height: 1; cursor: pointer;
    min-width: 44px; min-height: 44px; border-radius: 10px; }
  .menu { position: absolute; right: 0; top: 44px; z-index: 5; background: ${p.panel}; border: 1.5px solid ${p.line};
    border-radius: 12px; box-shadow: 0 6px 22px rgba(0,0,0,.18); padding: 4px; display: flex; flex-direction: column; min-width: 200px; }
  .mi { text-align: left; border: 0; background: none; color: ${p.ink}; font: inherit; font-size: 14px; padding: 10px 12px;
    min-height: 44px; border-radius: 8px; cursor: pointer; }
  .mi:hover, .mi:focus-visible { background: ${p.soft}; }
  .eta { display: flex; align-items: baseline; gap: 8px; margin-top: 6px; }
  .eta .lbl { font-size: 13px; color: ${p.muted}; }
  .eta .big { font-size: 30px; font-weight: 800; letter-spacing: -.5px; }
  .bar { height: 8px; border-radius: 999px; background: ${p.soft}; overflow: hidden; margin: 6px 0 2px; }
  .bar i { display: block; height: 100%; background: var(--info-color, var(--primary-color, #039be5)); border-radius: 999px; }
  .left { font-size: 12.5px; color: ${p.muted}; }
  .sum { font-size: 13.5px; margin-top: 6px; }
  .note { font-size: 12.5px; color: ${p.muted}; margin-top: 4px; }
  .note.bad { color: ${p.crit}; font-weight: 650; } .note.wrn { color: ${p.warn}; }
  .rm { font-size: 12px; color: ${p.warn}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .rm.bad { color: ${p.crit}; font-weight: 650; }
  .mbar { display: block; height: 4px; max-width: 220px; border-radius: 999px; background: ${p.soft}; overflow: hidden; margin-top: 5px; }
  .mbar i { display: block; height: 100%; border-radius: 999px; background: var(--info-color, var(--primary-color, #039be5)); }
  .mbar.wrn i { background: ${p.warn}; } .mbar.bad i { background: ${p.crit}; }
  .facts dd .mdone { margin-top: 8px; }
  .acts { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-top: 10px; }
  .pb { font: inherit; font-size: 14px; font-weight: 750; border: 0; border-radius: 999px; padding: 0 20px; min-height: 44px;
    background: var(--primary-color, ${p.brand}); color: var(--text-primary-color, #fff); cursor: pointer; }
  .pb:disabled { opacity: .6; }
  .lnk { font-size: 13px; font-weight: 700; color: ${p.brandD}; text-decoration: none; min-height: 44px; display: inline-flex; align-items: center; }
  .res { font-size: 12.5px; margin-top: 6px; } .res.ok { color: ${p.ok}; } .res.err { color: ${p.crit}; }
  .sec { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; font-weight: 800; color: ${p.muted}; margin: 14px 0 6px; }
  .rows { border: 1.5px solid ${p.line}; border-radius: 14px; overflow: hidden; }
  .opens { display: grid; gap: 10px; }
  .opens .ap { margin-bottom: 0; }
  /* a computer: what asks for something side by side, bigger drawings, the idle ones in columns */
  @container (min-width: 820px) {
    .opens { grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap: 12px; }
    .ap { padding: 16px; gap: 16px; }
    .art { flex-basis: 128px; min-height: 128px; }
    .rows { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); }
    .rows .row { border-top: 0; box-shadow: inset -1px -1px 0 ${p.line}; }
    .ri { width: 52px; }
  }
  .row { display: flex; align-items: center; gap: 12px; padding: 8px 12px; min-height: 56px; cursor: pointer; box-sizing: border-box; }
  .row + .row { border-top: 1px solid ${p.line}; }
  .row:hover { background: ${p.soft}; }
  .ri { --mdc-icon-size: 28px; color: ${p.brandD}; flex: none; width: 44px; display: flex; justify-content: center; }
  .ri.ill { padding: 0; }
  .rb { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .rs { font-size: 12.5px; color: ${p.muted}; display: inline-flex; align-items: center; gap: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .arr { font-size: 22px; color: ${p.muted}; }
  .pw { font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 700; }
  .rp { flex: none; font-size: 12.5px; color: ${p.muted}; }
  .ov { position: fixed; inset: 0; z-index: 9; background: rgba(0,0,0,.45); display: flex; align-items: center; justify-content: center; padding: 16px; }
  .sheet { background: ${p.panel}; color: ${p.ink}; border-radius: 18px; width: min(720px, 100%); max-height: calc(100vh - 32px);
    overflow: auto; padding: 16px 18px 18px; box-sizing: border-box; box-shadow: 0 12px 40px rgba(0,0,0,.3); }
  .ph .pht { padding-top: 2px; min-width: 0; }
  .pq { font-size: 12.5px; color: ${p.muted}; }
  .pchips { display: flex; flex-wrap: wrap; gap: 6px; margin: 2px 0 12px; }
  .cmds { margin: 0; }
  .cmds[open] { flex-basis: 100%; }
  .cmds > summary { list-style: none; cursor: pointer; font-size: 13px; font-weight: 700; color: ${p.brandD}; border: 1.5px solid ${p.line};
    background: ${p.soft}; border-radius: 999px; padding: 4px 12px; min-height: 34px; box-sizing: border-box; display: inline-flex; align-items: center; gap: 6px; }
  .cmds > summary::before { content: "⋯"; font-size: 16px; line-height: 1; }
  .cmds > summary::-webkit-details-marker { display: none; }
  .cmds > summary::after { content: "▾"; } .cmds[open] > summary::after { content: "▴"; }
  .cgrp { border: 1.5px solid ${p.line}; border-radius: 12px; padding: 10px 12px 12px; margin-top: 8px; display: grid; gap: 10px; }
  .cgrp .gh { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .05em; color: ${p.muted}; margin-bottom: 5px; }
  .gacts { display: flex; flex-wrap: wrap; gap: 6px; }
  .chip[data-armed] { background: ${p.crit}; border-color: ${p.crit}; color: #fff; }
  .chip { font: inherit; font-size: 13px; font-weight: 700; border: 1.5px solid ${p.line}; background: ${p.soft}; color: ${p.brandD};
    border-radius: 999px; padding: 4px 12px; min-height: 34px; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
  .chip ha-icon { --mdc-icon-size: 16px; }
  .chip.main { background: var(--primary-color, ${p.brand}); border-color: var(--primary-color, ${p.brand}); color: #fff; }
  .chip:disabled { opacity: .6; cursor: default; }
  .chip { white-space: nowrap; flex: none; max-width: 100%; }
  .chip.ic { padding: 4px 8px; min-width: 34px; justify-content: center; }
  .chip.ic ha-icon { --mdc-icon-size: 18px; }
  .fv { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; text-align: left; cursor: pointer; }
  .fv:hover { color: ${p.brandD}; text-decoration: underline; }
  .facts .fv::after { content: "›"; color: ${p.muted}; margin-left: 6px; font-weight: 700; }
  .one .ph { margin-bottom: 8px; }
  .ptabs { display: flex; gap: 2px; border-bottom: 1.5px solid ${p.line}; margin: 0 0 14px; overflow-x: auto; scrollbar-width: none; }
  .ptabs::-webkit-scrollbar { display: none; }
  .ptab { flex: none; white-space: nowrap; }
  .ptab.pti ha-icon { --mdc-icon-size: 20px; }
  .ptab { font: inherit; font-size: 14px; font-weight: 700; border: 0; background: none; color: ${p.muted}; padding: 10px 14px;
    min-height: 44px; cursor: pointer; border-bottom: 3px solid transparent; margin-bottom: -1.5px; }
  .ptab.on { color: ${p.brandD}; border-bottom-color: var(--primary-color, ${p.brand}); }
  .pinfo { display: block; }
  .pv-art.ill > * { width: 100%; }
  .facts { display: grid; grid-template-columns: max-content 1fr; gap: 8px 14px; margin: 0; font-size: 14px; }
  .facts dt { color: ${p.muted}; font-weight: 700; font-size: 12.5px; padding-top: 1px; }
  .facts dd { margin: 0; min-width: 0; } .facts dd.bad { color: ${p.crit}; font-weight: 700; } .facts dd.wrn { color: ${p.warn}; font-weight: 700; }
  .days td:nth-child(4) { white-space: nowrap; }
  .dbar { display: inline-block; width: 46px; height: 6px; border-radius: 3px; background: ${p.soft}; margin-right: 8px; vertical-align: middle; overflow: hidden; }
  .dbar i { display: block; height: 100%; background: var(--primary-color, ${p.brand}); border-radius: 3px; }
  .pht { flex: 1; display: flex; flex-direction: column; gap: 2px; } .pht b { font-size: 18px; }
  .x { border: 0; background: ${p.soft}; color: ${p.ink}; font-size: 18px; min-width: 44px; min-height: 44px; border-radius: 50%; cursor: pointer; }
  .tiles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .tile { border: 1.5px solid ${p.line}; border-radius: 12px; padding: 8px 10px; display: flex; flex-direction: column; gap: 2px; }
  .tl { font-size: 11.5px; color: ${p.muted}; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; }
  .tile b { font-size: 17px; } .ts { font-size: 12px; color: ${p.muted}; }
  .sub { font-size: 12px; font-weight: 800; color: ${p.muted}; text-transform: uppercase; letter-spacing: .05em; margin: 16px 0 6px; }
  .bars { position: relative; display: flex; align-items: flex-end; gap: 3px; height: 110px; border-bottom: 1px solid ${p.line}; }
  .bars .b { flex: 1 1 0; max-width: 22px; border-radius: 4px 4px 0 0; min-height: 4px; border: 0; padding: 0; cursor: pointer; font: inherit; }
  .bars .b.on { outline: 2px solid ${p.ink}; outline-offset: 1px; }
  .avgl { position: absolute; left: 0; right: 0; border-top: 1.5px dashed ${p.muted}; pointer-events: none; }
  .avgl span { position: absolute; right: 0; bottom: 2px; font-size: 11px; font-style: normal; color: ${p.muted}; background: ${p.panel}; padding: 0 4px; border-radius: 4px; }
  .bdays { display: flex; gap: 3px; font-size: 10.5px; color: ${p.muted}; margin-top: 3px; }
  .bdays span { flex: 1 1 0; max-width: 22px; text-align: center; white-space: nowrap; overflow: visible; }
  .fs .bdays span { max-width: 28px; }
  .bsel { font-size: 13px; font-weight: 700; margin: 8px 0 2px; min-height: 18px; } .bsel.hint { font-weight: 400; color: ${p.muted}; font-size: 12px; }
  .b.short, .sw.short { background: var(--primary-color, ${p.brand}); }
  .b.long, .sw.long { background: var(--accent-color, #7e57c2); }
  .b.anom, .sw.anom { background: var(--warning-color, #ff9800); }
  .leg { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 12.5px; color: ${p.muted}; margin-top: 6px; }
  .leg span { display: inline-flex; align-items: center; gap: 6px; }
  .sw { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
  .tb { width: 100%; border-collapse: collapse; font-size: 13px; }
  .tb th { text-align: left; font-size: 11.5px; color: ${p.muted}; font-weight: 700; padding: 4px 6px; border-bottom: 1px solid ${p.line}; }
  .tb td { padding: 6px; border-bottom: 1px solid ${p.line}; } .tb tr.anom td { color: ${p.warn}; }
  .fine { font-size: 11.5px; color: ${p.muted}; margin-top: 6px; }
  @container (max-width: 520px) {
    .ap { gap: 10px; padding: 10px; }
    .art { flex-basis: 56px; min-height: 56px; align-self: flex-start; }
    .art ha-icon { --mdc-icon-size: 34px; }
    .art.ill { flex-basis: 72px; padding: 2px; }
    .facts { grid-template-columns: minmax(78px, 34%) 1fr; gap: 6px 10px; font-size: 13.5px; }
    .eta .big { font-size: 26px; }
  }
  @media (max-width: 600px) {
    .ov { align-items: flex-end; padding: 0; }
    .sheet { width: 100%; border-radius: 18px 18px 0 0; max-height: 90vh; padding-bottom: calc(18px + env(safe-area-inset-bottom, 0px)); }
    .tiles { gap: 6px; } .tile { padding: 7px 8px; } .tile b { font-size: 15px; white-space: nowrap; } .ts { font-size: 11px; }
    .facts { grid-template-columns: minmax(78px, 34%) 1fr; gap: 6px 10px; font-size: 13.5px; }
    .ptab { padding: 8px 10px; min-height: 40px; }
    .pchips { margin-bottom: 8px; }
  }
  @container (max-width: 360px) { .ph { grid-template-columns: 104px minmax(0, 1fr) auto; } .hwrap { width: 104px; height: 104px; } }
  @container (max-width: 360px) { .facts.two { grid-template-columns: max-content minmax(0, 1fr); } }
  @container (max-width: 340px) { .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); } }`;
}

const SN_APPL_STRINGS = {
  en: {
    title: "Appliances", loading: "reading…", none: "No appliances: set one up in Appliance Autonotify (Settings → Devices & services).",
    st_run: "Running", st_cleaning: "Cleaning", st_done: "Finished · to empty", st_done_other: "Finished", st_err: "Needs help",
    st_paused: "Paused", st_returning: "Going back to its dock", st_charging: "Charging", st_docked_w: "On its dock",
    st_idle: "Idle", st_off: "Off", stopped: "Idle", yesterday: "yesterday", u_min: "min", u_h: "h",
    start: "Started", so_far: "so far", no_cycle: "No cycle yet", last_cycle: "Last cycle {d}",
    ended_at: "Finished at {t}", reminders: "+{n} reminders until {t}", reminder1: "+1 reminder at {t}",
    end_est: "Estimated end", left: "{d} left", almost: "about to finish", est_from_avg: "estimate from similar cycles",
    running_for: "Running for {d}",
    btn_empty: "Emptied", btn_seen: "Done", btn_resume: "Resume cleaning",
    m_switch_off: "Switch off the plug", m_remind: "Remind me later", details: "Details", settings: "Settings", more: "More",
    details_link: "Details, energy and cycles",
    done_empty: "Done: the reminders stop.", done_remind: "It will remind you later.", done_switch: "Plug switched off.", done_switch_on: "Plug switched on.", done_action: "Done: {n}.",
    m_switch_on: "Switch on the plug", confirm_action: "Run «{n}»?", open_entity: "Open to change it",
    done_resume: "Cleaning resumed.", err: "Error",
    new_dev: "{n} new devices", new_dev1: "1 new device",
    battery: "Battery", consumable: "{n} at {p}%",
    maint_in: "in {c} cycles", maint_next: "at the next cycle", maint_due: "due now", maint_of: "{d} of {e}", maint_done: "Done",
    confirm_maint: "Mark «{n}» as done? The count starts again.",
    conn_lost: "connection lost: last known state", cons_h: "Consumables",
    commands: "Commands", tap_again: "Tap again to confirm",
    read_failed: "The history could not be read ({e}); trying again shortly.", retry: "Try again", see_chart: "See chart", back: "Back", avg_line: "average {v}", tap_bar: "Tap a bar to see that cycle", k_station: "Dock", off_since: "Off for",
    empty_since: "To empty for", done_since: "Finished for", avg_cycle: "Average cycle", maint_tab: "Maintenance", tab_stats_short: "Energy",
    close: "Close", power_now: "now", p_today: "Today", p_week: "Week", p_month: "Month", p_year: "Year",
    cycles: "cycles", cycle1: "cycle", per_cycle: "Energy per cycle this month", short: "Short", long: "Long", anomalous: "Unusual",
    avg: "avg {d}, {k}", last_cycles: "Latest cycles", col_start: "Start", col_dur: "Duration", col_cost: "Cost",
    no_cycle_month: "No cycle this month yet", coarse: "Cycles older than 10 days are counted by the hour.",
    open_notifs: "Appliance notifications", no_power: "No power sensor found for this appliance: set `power_entity` in `appliances:`.",
    no_power_vac: "A robot vacuum has no power sensor: energy and cycles are not counted.",
    cleans: "cleanings", clean1: "cleaning", per_clean: "Each cleaning this month", avg_clean: "average {d}", col_area: "Area",
    last_cleans: "Last cleanings", no_clean_month: "No cleaning this month yet", no_clean: "No cleaning yet",
    vac_hist: "The totals come from the robot's own counters; each cleaning from Home Assistant's history (last {n} days).",
    not_found: "No appliance or device called «{n}».", chip_notifs: "Notifications", chip_device: "Device",
    last7: "Last 7 days", col_day: "Day", col_cycles: "Cycles", col_time: "Time", col_energy: "Energy",
    source_h: "Source", manual_src: "added by hand: running above {w}",
    tab_info: "Overview", tab_stats: "Energy and cycles", tab_cleans: "Cleanings", tab_prints: "Prints", last_run: "Last cycle",
    avg_run: "Average", reminders_h: "Notifications", plug: "Plug", plug_on: "on", plug_off: "off",
    error_h: "Error", open_device: "The device in Home Assistant",
    prints: "prints", print1: "print", per_print: "Each print this month", last_prints: "Last prints", no_print_month: "No print this month yet",
    no_print: "No print yet", col_fil: "Filament", failed: "failed", per_run: "Each cycle this month",
    dev_hist: "Each one comes from Home Assistant's history (last {n} days); the hours from the appliance's own counter when it has one.",
  },
  it: {
    title: "Elettrodomestici", loading: "lettura…", none: "Nessun elettrodomestico: aggiungine uno in Appliance Autonotify (Impostazioni → Dispositivi e servizi).",
    st_run: "In funzione", st_cleaning: "Pulisce", st_done: "Finito · da svuotare", st_done_other: "Finito", st_err: "Ha bisogno di aiuto",
    st_paused: "In pausa", st_returning: "Torna alla base", st_charging: "In carica", st_docked_w: "Sulla base",
    st_idle: "Fermo", st_off: "Spento", stopped: "Fermi", yesterday: "ieri", u_min: "min", u_h: "h",
    start: "Inizio", so_far: "finora", no_cycle: "Nessun ciclo ancora", last_cycle: "Ultimo ciclo {d}",
    ended_at: "Fine ciclo alle {t}", reminders: "+{n} promemoria fino alle {t}", reminder1: "+1 promemoria alle {t}",
    end_est: "Fine prevista", left: "mancano {d}", almost: "sta per finire", est_from_avg: "stima dai cicli simili",
    running_for: "In funzione da {d}",
    btn_empty: "Svuotata", btn_seen: "Fatto", btn_resume: "Riprendi pulizia",
    m_switch_off: "Spegni presa", m_remind: "Ricordamelo dopo", details: "Dettagli", settings: "Impostazioni", more: "Altro",
    details_link: "Dettagli, consumi e cicli",
    done_empty: "Fatto: i promemoria si fermano.", done_remind: "Te lo ricorderà più tardi.", done_switch: "Presa spenta.", done_switch_on: "Presa accesa.", done_action: "Fatto: {n}.",
    m_switch_on: "Accendi presa", confirm_action: "Eseguire «{n}»?", open_entity: "Apri per modificarlo",
    done_resume: "Pulizia ripresa.", err: "Errore",
    new_dev: "{n} nuovi dispositivi", new_dev1: "1 nuovo dispositivo",
    battery: "Batteria", consumable: "{n} al {p}%",
    maint_in: "tra {c} cicli", maint_next: "al prossimo ciclo", maint_due: "da fare", maint_of: "{d} su {e}", maint_done: "Fatto",
    confirm_maint: "Segnare «{n}» come fatto? Il conteggio riparte.",
    conn_lost: "connessione persa: ultimo stato noto", cons_h: "Consumabili",
    commands: "Comandi", tap_again: "Tocca di nuovo per confermare",
    read_failed: "Non sono riuscito a leggere lo storico ({e}); riprovo tra poco.", retry: "Riprova", see_chart: "Vedi grafico", back: "Indietro", avg_line: "media {v}", tap_bar: "Tocca una barra per vedere quel ciclo", k_station: "Base", off_since: "Spento da",
    empty_since: "Da svuotare da", done_since: "Finito da", avg_cycle: "Ciclo medio", maint_tab: "Manutenzione", tab_stats_short: "Consumi",
    close: "Chiudi", power_now: "ora", p_today: "Oggi", p_week: "Settimana", p_month: "Mese", p_year: "Anno",
    cycles: "cicli", cycle1: "ciclo", per_cycle: "Consumo per ciclo nel mese", short: "Corti", long: "Lunghi", anomalous: "Anomali",
    avg: "media {d}, {k}", last_cycles: "Ultimi cicli", col_start: "Inizio", col_dur: "Durata", col_cost: "Costo",
    no_cycle_month: "Ancora nessun ciclo questo mese", coarse: "I cicli di oltre 10 giorni fa sono contati a ore.",
    open_notifs: "Notifiche dell'elettrodomestico", no_power: "Nessun sensore di potenza trovato: indicalo con `power_entity` in `appliances:`.",
    no_power_vac: "Un robot aspirapolvere non ha un sensore di potenza: consumi e cicli non si contano.",
    cleans: "pulizie", clean1: "pulizia", per_clean: "Ogni pulizia del mese", avg_clean: "media {d}", col_area: "Area",
    last_cleans: "Ultime pulizie", no_clean_month: "Ancora nessuna pulizia questo mese", no_clean: "Ancora nessuna pulizia",
    vac_hist: "I totali vengono dai contatori del robot; le singole pulizie dalla cronologia di Home Assistant (ultimi {n} giorni).",
    not_found: "Nessun elettrodomestico o dispositivo di nome «{n}».", chip_notifs: "Notifiche", chip_device: "Dispositivo",
    last7: "Ultimi 7 giorni", col_day: "Giorno", col_cycles: "Cicli", col_time: "Tempo", col_energy: "Consumo",
    source_h: "Origine", manual_src: "aggiunto a mano: in funzione sopra {w}",
    tab_info: "Panoramica", tab_stats: "Consumi e cicli", tab_cleans: "Pulizie", tab_prints: "Stampe", last_run: "Ultimo ciclo",
    avg_run: "Media", reminders_h: "Notifiche", plug: "Presa", plug_on: "accesa", plug_off: "spenta",
    error_h: "Errore", open_device: "Il dispositivo in Home Assistant",
    prints: "stampe", print1: "stampa", per_print: "Ogni stampa del mese", last_prints: "Ultime stampe", no_print_month: "Ancora nessuna stampa questo mese",
    no_print: "Ancora nessuna stampa", col_fil: "Filamento", failed: "fallita", per_run: "Ogni ciclo del mese",
    dev_hist: "Ognuna viene dalla cronologia di Home Assistant (ultimi {n} giorni); le ore dal contatore dell'elettrodomestico, quando ce l'ha.",
  },
};

customElements.define("supernotify-appliances-card", SupernotifyAppliancesCard);
// 0.2.0: the new name - the same card, the old name kept for the dashboards that have it
customElements.define("supernotify-devices-card", class extends SupernotifyAppliancesCard {});
window.customCards.push({
  type: "supernotify-devices-card",
  name: "SuperNotify devices",
  // 0.92.0 (perf): no live preview in the card picker - it read config entries, the archive and the
  // recorder statistics of every appliance, one after another, each time the picker opened
  preview: false,
  documentationURL: "https://github.com/lollox80/supernotify-cards/blob/main/docs/cards/appliances.md",
  description: "The appliances Appliance Autonotify watches: running, finished or stuck first, with the Finished / Remind / Switch off buttons of its notifications, and a details panel with energy and cycles.",
});

/**
 * 0.73.0: the other languages SuperNotify itself is translated into. Merged over English at load,
 * so a string a language does not have yet shows in English. Keys: the language part of
 * hass.language (zh-Hans -> zh, pt-BR -> pt).
 */
const SN_I18N_EXTRA = {"de":{"SN_STRINGS":{"presence":"Anwesenheit","time_band":"Zeitfenster","quiet":"Ruhe","act_scen":"Aktive Szenarien","on":"an","off":"aus","active":"aktiv","dnd":"Nicht stören","tap_silence":"tippen zum Stummschalten","snooze":"Pause","min":"Min.","pause_nc":"Nicht-Kritisches pausieren","snoozed":"Pausiert","until":"bis","tap_clear":"tippen zum Aufheben","announce":"Durchsage","intercom":"Gegensprechen","announce_ph":"Auf allen Lautsprechern durchsagen…","send":"Senden","announced":"Durchgesagt","cleared":"Pausen aufgehoben","snoozed_for":"Nicht-kritische Benachrichtigungen pausiert für","sent":"Gesendet","yesterday":"gestern","deliveries":"Kanäle","last_notif":"Letzte Benachrichtigung","transports":"Transporte","delivered":"zugestellt","failed":"fehlgeschlagen","channels":"Kanäle","none":"keine","no_transports":"keine Transport-Entitäten gefunden","tr_used":"genutzt von","tr_unused":"kein Kanal nutzt ihn","start":"Start","volume":"Lautstärke","now":"jetzt","crosses":"über Mitternacht","no_voice":"keine Sprache","mute_hint":"Ein Zeitfenster mit <b>0%</b> sendet <b>keine Sprachdurchsage</b> (Alexa und TTS aus, Push und Dashboard werden trotzdem zugestellt). Kritische und hohe Priorität werden immer gesprochen.","enabled":"aktiv","grp_auto":"Starten von selbst","grp_named":"Nur wenn im Aufruf genannt","grp_scen":"Nur mit einem Szenario","grp_fallback":"Reserve, wenn die anderen scheitern","ch_title":"Kanäle","ch_count":"{on} von {tot} an","off_manual":"ausgeschaltet","paused_by":"gerade pausiert durch","on_by":"gerade an durch","fixed_targets":"feste Ziele","no_deliveries":"keine Zustellungs-Entitäten gefunden","home":"zu Hause","away":"unterwegs","devices":"Geräte","devices_1":"Gerät","rc_test":"Test senden","rc_test_confirm":"Zum Senden erneut tippen","rc_test_sent":"Test gesendet","rc_test_title":"SuperNotify-Test","rc_test_msg":"Testnachricht vom Dashboard,","overrides":"Zustellungs-Übersteuerungen","overrides_1":"Zustellungs-Übersteuerung","no_contact":"keine Kontaktpunkte","no_recipients":"keine Empfänger-Entitäten gefunden","details":"Details","h_update":"Update verfügbar:","h_restart":"Home Assistant neu starten, um das Update abzuschließen","h_uptodate":"aktuell","h_transport_err":"Transporte mit Fehlern","h_channels_off":"Kanäle aus","h_all_good":"Alles in Ordnung","h_failures":"Fehler","h_failures_1":"Fehler","h_transport_err_1":"Transport mit Fehlern","h_channels_off_1":"Kanal aus","channels_1":"Kanal","band_early_morning":"Früher Morgen","band_morning":"Morgen","band_afternoon":"Nachmittag","band_evening":"Abend","band_night":"Nacht","band_late_night":"Späte Nacht","h_look_1":"1 Sache zum Ansehen","h_look_n":"{n} Sachen zum Ansehen","h_rest_ok":"alles andere funktioniert","h_ch_on":"{on} von {tot} Kanälen an","h_open":"Öffnen","ln_delivered":"zugestellt","ln_failed":"fehlgeschlagen","ln_why":"Warum","tgt_loading":"Auswahl wird geladen…","bands_empty_t":"Noch keine Zeitfenster","bands_empty":"Füge ein Zeitfenster pro Tagesabschnitt hinzu: ein input_datetime für den Beginn und ein input_number für die Sprachlautstärke.","active_now":"gerade aktiv","disabled":"deaktiviert","other":"Sonstige","manual":"manuell","apply_now":"jetzt anwenden","applied":"Angewendet","apply_off":"tippen, um es nicht mehr anzuwenden","enabled_lbl":"aktiviert","reset_overrides":"Übersteuerungen zurücksetzen","reset_done":"Übersteuerungen zurückgesetzt","transport_off":"Transport aus","last_notified":"zuletzt benachrichtigt","never_notified":"nie benachrichtigt","media":"Medien","no_scenarios":"keine Szenario-Entitäten gefunden","sim_pick":"🎬 Szenarien — zum Simulieren tippen","sim_fire":"📤 Kanäle","sim_hint":"Echte Daten der Engine (enquire-Dienste). Die Filterung nach Priorität passiert in der Engine und wird hier nicht simuliert. Deaktiviert gewinnt gegen aktiviert, wie beim Zusammenführen zur Laufzeit.","sim_none":"keine Zustellung würde ausgelöst","sim_go":"Würde gesendet","sim_stop":"Würde nicht gesendet","sim_r_default":"startet von selbst","sim_r_on":"eingeschaltet durch","sim_r_off":"ausgeschaltet durch","sim_r_named":"nur wenn im Aufruf genannt","sim_r_scen":"nur mit einem Szenario, das ihn einschaltet","sim_r_fallback":"Reserve, wenn die anderen scheitern","sim_r_switched":"ausgeschaltet","title":"Titel","message":"Nachricht","priority":"Priorität","channels_lbl":"Kanäle — keiner gewählt = normales Routing","camera_lbl":"Kamera-Schnappschuss","preview":"Vorschau","no_title":"(kein Titel)","no_message":"(keine Nachricht)","default_prio":"Standard (mittel)","comp_hint":"Gewählte Kanäle werden mit delivery_selection: fixed gesendet (nur diese lösen aus). Kritisch ist wirklich kritisch — Sirenen inklusive.","critical_confirm":"Eine KRITISCHE Benachrichtigung senden? Sirenen und maximale Lautstärke inklusive.","sent_toast":"Gesendet","write_or_pick":"Schreib eine Nachricht oder wähle eine Kamera oder einen Kanal","send_err":"Nicht gesendet","dry_btn":"Testen ohne Senden","dry_title":"Wenn du es jetzt sendest","dry_err":"Testlauf fehlgeschlagen","dry_nobody":"kein Empfänger, nur direkte Ziele","dry_none":"Kein Kanal ausgewählt","dry_scen":"Aktive Szenarien","dry_raw":"Rohe Antwort","dry_prio":"Priorität","dry_would_n":"Kanäle würden senden","dry_nothing":"Es würde nichts gesendet","dry_dupe":"Duplikat einer kürzlichen Benachrichtigung: sie würde verworfen","dry_no_dupe":"Duplikatprüfung nicht simuliert, damit das echte Senden direkt danach nicht blockiert wird.","dry_home":"Zu Hause","dry_empty":"SuperNotify hat nicht geantwortet: ist es 2.12 oder neuer?","prio_minimum":"Minimal","prio_low":"Niedrig","prio_medium":"Mittel","prio_high":"Hoch","prio_critical":"Kritisch","target_lbl":"Ziel — Personen, Geräte, Bereiche, Etagen, Labels","custom_target_lbl":"Eigene Ziele (E-Mail, Telegram-IDs, …) — durch Komma getrennt","adv_title":"Erweiterte Optionen","adv_spoken":"Gesprochene Nachricht (Alexa, TTS)","adv_spoken_ph":"was die Lautsprecher sagen, falls anders als der Text","adv_apply":"Diese Szenarien anwenden","adv_require":"Nur senden, wenn diese Szenarien aktiv sind","adv_constrain":"Nur diese Szenarien berücksichtigen","adv_snapshot":"Bild von einer URL","adv_debug":"Debug: vollständige Auswahl-Ablaufverfolgung aufzeichnen (in der Warum-Karte angezeigt)","custom_target_ph":"z. B. user@example.com, 123456789","native_target_tag":"🎯 nativer Bereich/Etage/Label","target_warn":"⚠️ Bereiche, Etagen und Labels werden nur von notify_entity, alexa_devices, html5, ntfy, kodi, media_player, tts und chime aufgelöst. Mit jedem anderen Kanal — oder dem Standard-Routing, wenn oben kein Kanal gewählt ist — kann die Benachrichtigung unbemerkt ohne Ziel bleiben. Wähle einen kompatiblen Kanal oder füge direkt eine Person bzw. ein Gerät hinzu.","aut_search":"Automationen suchen…","aut_all":"Alle","aut_none":"Keine Treffer","aut_err":"Automationsliste nicht gefunden — richte den in der Doku der Karte beschriebenen Sensor ein (tools/genera_vista_automazioni.py)","aut_updated":"Liste aktualisiert","aut_count":"Automationen","aut_count_1":"Automation","never":"nie","ago_now":"jetzt","ago_min":"Min. her","ago_h":"Std. her","ago_d":"T. her","aut_disabled_only":"Nur deaktivierte","grp_active":"aktiv","repeat":"Wiederholen","skipped_n":"übersprungen","left":"übrig","missed_n":"verpasst","snz_all":"alles","snz_nc":"nicht kritisch","snz_prio":"Priorität","snz_transport":"Transport","snz_for":"für","snz_choose":"wähle was und wie lange","snz_title":"Benachrichtigungen pausieren","snz_what":"Was","snz_nc_l":"Nicht kritisch","snz_all_l":"Alles","snz_ch":"Ein Kanal","snz_pr":"Eine Priorität","snz_who":"Für wen","snz_everyone":"Alle","snz_me":"Nur ich","snz_len":"Wie lange","snz_forever":"Bis ich fortsetze","snz_go":"Pausieren","snz_close":"Schließen","rs_hand":"von Hand","rs_voice":"per Sprache","rs_assist":"vom Assistenten","snz_voice_info":"Deine Pausen laufen über die Sprachbefehle von SuperNotify: sie gelten nur für dich.","snz_voice_off":"Die Sprachbefehle von SuperNotify sind aus: schalte sie in den Integrationsoptionen ein.","snz_resume_mine":"Meine fortsetzen","go_open":"Anzeigen","dl_probe":"Diesen Kanal testen","probe_msg":"Kanaltest vom Dashboard","sc_why":"Warum","sc_yes":"Gilt jetzt","sc_no":"Gilt jetzt nicht","sc_manual_why":"Manuelles Szenario: von Hand angewendet","sc_no_cond":"Keine Bedingungen","sc_off_sw":"Ausgeschaltet","sc_not_eval":"nicht geprüft","sc_now":"jetzt","sc_diff_btn_on":"Was sich ändert, wenn es gilt","sc_diff_btn_off":"Was sich ohne es ändert","sc_diff_on":"Wenn es gälte, für eine mittlere Benachrichtigung jetzt:","sc_diff_off":"Ohne es, für eine mittlere Benachrichtigung jetzt:","sc_diff_add":"würde zusätzlich senden","sc_diff_rem":"würde nicht mehr senden","sc_diff_none":"kein Unterschied","c_state":"{e} ist {s}","c_template":"Template-Bedingung","c_time":"Zeit","c_after":"nach","c_before":"vor","c_numeric":"{e}","c_above":"über","c_below":"unter","c_and":"alle davon","c_or":"mindestens eine davon","c_not":"keine davon","c_or_join":" oder ","sim_hint_dry":"Die Antwort von SuperNotify selbst (Testlauf, nichts wird gesendet): eine Benachrichtigung jetzt, mit der Priorität und nur den oben gewählten Szenarien.","sim_msg":"Simulator-Test","sim_prio":"Priorität","sa_snooze":"{what} pausiert für {len}.","sa_silence":"{what} bis auf Weiteres stummgeschaltet.","sa_resume":"{what} wieder an.","sa_resume_one":"Pause beendet: {x}.","sa_resume_all":"Benachrichtigungen wieder an.","sa_w_nc":"Nicht-kritische Benachrichtigungen","sa_w_all":"Alle Benachrichtigungen","sa_w_ch":"Kanal {x}","sa_w_pr":"Benachrichtigungen mit Priorität {x}","sa_w_mine":"Deine Benachrichtigungen","sa_for":"für {x}","sa_min":"{n} Minuten","sa_hour":"eine Stunde","sa_hours":"{n} Stunden","occ_title":"Wer ist zu Hause","occ_home_l":"Zu Hause","occ_ALL_HOME":"Alle zu Hause","occ_ALL_AWAY":"Alle unterwegs","occ_LONE_HOME":"Nur eine Person zu Hause","occ_MULTI_HOME":"Einige zu Hause","occ_UNDEFINED_OCCUPANTS":"Niemand erfasst","h_repairs":"SuperNotify-Reparaturen","h_repairs_1":"SuperNotify-Reparatur","det_more":"Alle Attribute","det_yes":"ja","det_no":"nein","det_action":"Aktion","det_target":"Feste Ziele","det_target_req":"Braucht ein Ziel","det_target_use":"Ziele nutzen","det_inclusion":"Verwendet, wenn","det_prio":"Prioritäten","det_occ":"Wer zu Hause sein muss","det_transport":"Transport","det_data":"Daten","det_debug":"Debug","det_err_last":"Letzter Fehler","det_err_in":"In","det_err_n":"Fehler seit Start","det_select":"Auswahl","adv_html":"Text für E-Mail (HTML)","adv_clip":"Videoclip von einer URL","adv_actions":"Schaltflächen in der Benachrichtigung","adv_act_id":"Aktions-ID","adv_act_title":"Schaltflächentext","adv_act_add":"+ Schaltfläche","adv_groups":"Schaltflächengruppen (Komma)","adv_dc":"Kanaleinstellungen für diese Benachrichtigung","adv_dc_ph":"schlüssel: wert, einer pro Zeile","adv_dc_add":"+ Kanal","snz_active":"Gerade pausiert","snz_resume":"Fortsetzen","snz_resume_all":"Alles fortsetzen","snz_until_resumed":"bis zur Fortsetzung","snz_done":"Pausiert","snz_resumed":"Fortgesetzt","no_notif":"noch keine Benachrichtigung","st_title":"Nutzung","st_days_short":"T","st_total":"Benachrichtigungen","st_avg":"pro Tag","st_today":"Heute","st_vs_avg":"ggü. Durchschnitt","st_peak_hour":"Spitzenstunde","st_top_channel":"Top-Kanal","st_errors":"Kanalfehler","st_of_sends":"der Kanal-Sendungen","st_daily":"Pro Tag","st_hourly":"Nach Tageszeit","st_weekday":"Nach Wochentag","st_channels":"Kanäle — meistgenutzt","st_priority":"Priorität","st_period":"Tagesabschnitt","st_insights":"Erkenntnisse","st_no_data":"Noch kein Verlauf — Daten erscheinen nach den ersten Benachrichtigungen.","st_loading":"wird geladen…","st_installed":"installiert","st_latest":"neueste","st_uptodate":"aktuell","st_update":"Update verfügbar","st_restart":"Neustart erforderlich","st_logged":"erfasst","st_from_archive":"aus dem SuperNotify-Archiv","st_archive_err":"Archiv teilweise gelesen","st_wd":["Mo","Di","Mi","Do","Fr","Sa","So"],"st_i_share":"{p}% aller Kanal-Sendungen laufen über {c}.","st_i_peak":"Die meisten Benachrichtigungen kommen um {h}:00 ({n} in {d} Tagen).","st_i_night":"{p}% der Benachrichtigungen kommen zwischen 23:00 und 07:00 — erwäge ein Nicht-stören-Szenario, falls das unerwünscht ist.","st_i_night_ok":"Nur {p}% der Benachrichtigungen kommen nachts (23–07): die Ruhezeiten funktionieren.","st_i_weekend":"Am Wochenende gibt es {p}% {dir} Benachrichtigungen als an Werktagen.","st_i_errors":"{n} Kanalfehler in {d} Tagen, vor allem bei {c}.","st_i_noerr":"Keine Kanalfehler in den letzten {d} Tagen.","st_i_prio":"{p}% der Benachrichtigungen haben Priorität {prio}.","st_i_trend":"Letzte 7 Tage: {n}/Tag, {dir} {p}% ggü. den 7 davor.","st_more":"mehr","st_less":"weniger","st_up":"plus","st_down":"minus","snz_go_all":"Alles stummschalten, auch Kritisches","snz_go_forever":"Pausieren, bis ich fortsetze","snz_confirm":"Zum Bestätigen erneut tippen","snz_warn_all":"Auch Alarme und kritische Meldungen erreichen niemanden.","snz_warn_all_me":"Auch Alarme und kritische Meldungen erreichen dich nicht.","snz_warn_forever":"Diese Pause endet nicht von selbst: setze sie fort, wenn du fertig bist.","alert_all":"Alles stummgeschaltet, auch kritische Meldungen","alert_forever":"Benachrichtigungen ohne Ende pausiert","sn_down":"SuperNotify antwortet nicht: Pausen und letzte Benachrichtigung sind vielleicht nicht aktuell.","sn_retry":"Erneut versuchen","err_generic":"Das hat nicht geklappt.","err_perm":"Dieser Benutzer darf das nicht: frag einen Administrator.","err_missing":"SuperNotify ist nicht verfügbar: prüfe, ob es installiert und geladen ist.","err_timeout":"Home Assistant hat nicht geantwortet: prüfe die Verbindung und versuch es noch einmal.","err_announce":"Durchsage auf {x} fehlgeschlagen.","err_toggle":"{x} konnte nicht geändert werden.","st_notif":"Benachrichtigungen","st_normal":"normal","st_unreach":"kommen möglicherweise nicht an","hd_ok":"Benachrichtigungen kommen an","hd_down":"Benachrichtigungen kommen möglicherweise nicht an","hd_down_why":"Das Benachrichtigungssystem antwortet nicht","hd_all":"Alles ist stummgeschaltet","hd_all_sub":"Auch kritische Warnungen","hd_paused":"Benachrichtigungen sind pausiert","hd_paused_sub":"Kritische Warnungen kommen trotzdem an","hd_dnd":"Nicht stören ist an","hd_quiet":"Benachrichtigungen sind leise","st_all":"alle stumm","st_quiet":"ruhig","st_paused":"pausiert","st_part_1":"normal · 1 Pause","st_part":"normal · {n} Pausen","st_dnd":"nicht stören","adm_only":"nur für Administratoren","adm_archive":"SuperNotify zeigt sein Archiv nur Administratoren: frag einen, was wann und warum gesendet wurde.","adm_tools":"Archiv- und Bilderbereinigung, Konfiguration und letzte Benachrichtigung: nur für Administratoren.","adm_stats":"Kanäle, Fehler, Priorität und Tagesabschnitt kommen aus dem Archiv: nur für Administratoren.","adm_fail":"fehlgeschlagene Kanäle: nur für Administratoren","st_from_counters":"aus dem Zähler von SuperNotify","vau_title":"Karten als Benutzer ansehen","vau_hint":"Nur in diesem Browser: für andere ändert sich nichts.","vau_on":"Als Benutzer ansehen","vau_off":"Zurück zum Administrator","vau_chip":"Du siehst die Karten als Benutzer"},"SN_ARCH_STRINGS":{"search":"Titel oder Nachricht suchen…","f_all":"Alle","f_today":"Heute","f_whisper":"Geflüstert","wh":"geflüstert","said":"Alexa sagte","said_by":"{ch} sagte","none":"keine passende Benachrichtigung","loading":"Archiv wird gelesen…","recent":"neueste Benachrichtigungen","read_at":"gelesen um","today":"Heute","yesterday":"Gestern","failed":"fehlgeschlagen","missed":"verpasst","reasons":{"doppione":"Duplikat","nessun target":"kein Ziel","errore":"Fehler","condizione":"Bedingung","scenario":"Szenario","presenza":"Anwesenheit","priorita":"Priorität","spento":"aus","pausa":"pausiert","transport spento":"Transport aus","nessuna azione":"keine Aktion","dati non validi":"ungültige Daten","sconosciuto":"unbekannt"},"f_appliance":"Haushaltsgeräte","ap_scope":"unter den letzten {n} vollständig gelesenen – ältere werden nicht erkannt"},"SN_WHY_STRINGS":{"pick":"Wähle eine Benachrichtigung, um zu sehen, warum sie dorthin ging, wo sie hinging.","loading":"wird geladen…","none":"keine Benachrichtigung","gone":"diese Benachrichtigung ist nicht mehr im Archiv","priority":"Priorität","dupe":"Duplikat","outcomes":{"success":"zugestellt","partial_delivery":"teilweise zugestellt","dupe":"Duplikat","failed":"fehlgeschlagen","error":"fehlgeschlagen","fallback_delivery":"über den Fallback-Kanal zugestellt","no_delivery":"nicht zugestellt"},"step_call":"Aufruf","step_scen":"Szenarien","step_people":"Personen","step_ch":"Kanäle","call_auto":"kein Kanal genannt: normales Routing","call_named":"im Aufruf genannt:","call_debug":"mit Debug","nobody":"niemand zu Hause","ch_sent":"gesendet","ch_problems":"zum Ansehen","ch_skipped":"übersprungen","pb_failed":"fehlgeschlagen","pb_missed":"angefordert, aber nicht gesendet","grp_skipped":"per Regel übersprungen: normal","grp_not":"nicht beteiligt","trace_title":"Vollständige Auswahl-Ablaufverfolgung","fix":{"NO_TARGET":"Kein Empfänger hat eine Adresse für diesen Kanal: füge einem Empfänger eine hinzu, gib dem Kanal feste Ziele oder lass ihn bei diesem Aufruf weg.","ERROR":"Die Integration hinter diesem Kanal hat mit einem Fehler geantwortet: sieh in ihrem eigenen Logeintrag nach.","NO_ACTION":"Der Kanal hat keine Aktion zum Aufrufen: setze `action:` in der Zustellung.","INVALID_ACTION_DATA":"Die an die Aktion übergebenen Daten wurden abgelehnt: prüfe `data:` im Aufruf oder in der Zustellung."},"no_scenarios":"kein Szenario aktiv","applied":"vom Aufruf erzwungen","required":"vom Aufruf verlangt","constrain":"vom Aufruf beschränkt auf","home":"zu Hause","away":"unterwegs","no_channels":"kein Kanal wurde ausgewählt","st_ok":"zugestellt","st_err":"fehlgeschlagen","st_skip":"übersprungen","calls":"Aufrufe","calls_1":"Aufruf","target_required":"Ziel erforderlich:","started_by":"ausgewählt durch","scen_would_off":"ausgeschaltet durch (überstimmt)","src_default":"immer an (Standard)","src_scen":"Szenario","src_call":"den Aufruf selbst","src_recipient":"Empfänger","r_off_by":"ausgeschaltet durch","call_targets":"Ziele im Aufruf","cats":{"entity_id":"Entitäten","mobile_app_id":"Geräte","person_id":"Personen","email":"E-Mail","phone":"Telefon","device_id":"Geräte"},"r_call_off":"vom Aufruf ausgeschlossen","r_scen_off":"von einem aktiven Szenario ausgeschaltet","r_disabled":"ausgeschaltet","r_transport_off":"sein Transport ist aus","r_only_scen":"startet nur, wenn ein Szenario ihn einschaltet","r_only_fallback":"nur ein Fallback","r_only_explicit":"startet nur, wenn namentlich angefordert","r_priority":"nicht für diese Priorität","r_unknown":"ohne Ablaufverfolgung nicht rekonstruierbar","from_config":"Gründe für nicht gestartete Kanäle werden aus der Konfiguration rekonstruiert, wie sie JETZT ist, nicht wie sie damals war.","from_trace":"Die Gründe stammen aus der Auswahl-Ablaufverfolgung, die mit der Benachrichtigung archiviert wurde.","st_time":"Dauer","st_slow":"langsamster","st_rate":"der Kanäle erfolgreich","ua_title":"Ziele, die kein Kanal übernommen hat","ua_hint":"Sie waren im Aufruf, aber kein ausgewählter Kanal akzeptiert diese Art von Ziel.","un_title":"Namen, die nicht existieren","sent_by":"Gesendet von","sent_auto":"Automation","sent_script":"Skript","sent_person":"","sent_unknown":"Absender unbekannt (keine Automation oder Person im Kontext)","no_trace":"Die vollständige Auswahl-Ablaufverfolgung wird nur aufgezeichnet, wenn der notify-Aufruf debug: true hat, und archiviert, wenn die Archiv-Diagnose sie einschließt.","reasons":{"NO_TARGET":"kein nutzbares Ziel","DUPE":"Duplikat einer kürzlichen Benachrichtigung","PRIORITY":"nicht für diese Priorität","SNOOZE":"pausiert","SNOOZED":"pausiert","DELIVERY_CONDITION":"Zustellungsbedingung falsch","OCCUPANCY":"Anwesenheitsregel","ERROR":"Fehler","DELIVERY_DISABLED":"ausgeschaltet","SCENARIO":"Szenario","TRANSPORT_DISABLED":"sein Transport ist aus","NO_SCENARIO":"ein erforderliches Szenario ist nicht aktiv","NO_ACTION":"keine Aktion zum Aufrufen","INVALID_ACTION_DATA":"ungültige Aktionsdaten","UNKNOWN":"unbekannter Grund"}},"SN_TOOLS_STRINGS":{"maint":"Wartung","enq":"SuperNotify fragen","refresh":"Alle Entitäten neu veröffentlichen","refresh_btn":"Aktualisieren","resume_btn":"Fortsetzen","refreshed":"Entitäten neu veröffentlicht.","resume_all":"Alle Pausen fortsetzen","cleared_n":"Pausen fortgesetzt","purge_arch":"Archiv bereinigen","purge_media":"Bilder bereinigen","older":"älter als","days":"Tage","purge_btn":"Bereinigen","confirm":"Zum Bestätigen erneut tippen","purged":"gelöscht","remaining":"übrig","reset":"Manuelle Änderungen rückgängig machen","reset_btn":"Zurücksetzen","reset_none":"Nichts zurückzusetzen: alles ist wie konfiguriert.","reset_done":"Zurück zur Konfiguration:","k_all":"alles","k_scenario":"Szenarien","k_delivery":"Kanäle","k_recipient":"Personen","k_transport":"Transporte","q_config":"Konfiguration","q_scen":"Szenarien","q_active":"Aktive Szenarien","q_by_scen":"Kanäle nach Szenario","q_implicit":"Standardkanäle","q_recipients":"Empfänger","q_occupancy":"Wer ist zu Hause","q_snoozes":"Pausen","q_last":"Letzte Benachrichtigung","copy":"JSON kopieren","copied":"Kopiert","close":"Schließen","empty":"(leer)","err":"SuperNotify hat mit einem Fehler geantwortet:","settings":"Integrationseinstellungen","running":"läuft…","more":"mehr"},"SN_FORM_LABELS":{"_common":"Aussehen und Text","style":"Farben","icons":"Symbole","show_version":"Kartenversion anzeigen","intro":"Einleitungstext oben","title":"Titel","dnd_entity":"Nicht-stören-Schalter","quiet_entity":"Berechneter Ruhezustand (optional)","presence_entity":"Person für die Statusleiste","archive_days":"Archivbereinigung: älter als (Tage)","media_days":"Bilderbereinigung: älter als (Tage)","occupancy":"Wer ist zu Hause (von SuperNotify)","repairs":"SuperNotify-Reparaturen in der Zustandsliste","snooze_announce":"Pausen laut ansagen (Durchsage-Kanal)","snooze_via":"Pausen laufen über","o_event":"das Push-Schaltflächen-Ereignis (Admin)","o_voice":"die Sprachbefehle","snooze_minutes":"Pausendauer (Minuten)","snooze_panel":"Pause-Kachel öffnet das Pausen-Panel","announce_delivery":"Kanal für Durchsagen","last_notification":"Letzte Benachrichtigung anzeigen","last_channels":"Ein Chip pro Kanal der letzten Benachrichtigung","repeat_entity":"Schaltfläche „Letzte wiederholen“ (optional)","tile_layout":"Kacheln","tile_columns":"Kachelspalten (leer = automatisch)","update_entity":"SuperNotify-Update-Entität","cards_update_entity":"Karten-Update-Entität","health":"Zustand oben","poll_seconds":"Aktualisieren alle (Sekunden)","group":"Nach Startart der Kanäle gruppieren","hide_defaults":"Automatische DEFAULT_-Kanäle ausblenden","limit":"Benachrichtigungen in der Liste","expand":"Eingeklappte Teile öffnen","max_height":"Maximale Höhe (CSS, z. B. 70vh)","trigger_entity":"Aktualisieren, wenn sich dies ändert","dry_run":"„Testen ohne Senden“ anzeigen","dry_run_dupe_check":"Auch die Duplikatprüfung simulieren","days":"Standardmäßig angezeigte Tage","manifest_entity":"Sensor mit der Automationsliste","o_supernotify":"SuperNotify","o_theme":"Home Assistant-Design","o_mdi":"Home Assistant-Symbole","o_emoji":"Emoji","o_row":"Symbol links","o_stacked":"Hoch, Symbol oben","o_auto":"Automatisch"},"SN_NATIVE_STR":{"all_good":"Alles in Ordnung","paused":"Pausiert","resume":"Fortsetzen","test":"Test senden","sure":"Zum Senden erneut tippen","sent":"Gesendet","last":"Zuletzt","none":"Noch keine Benachrichtigung","ago":"her","h":"Std.","err":"Transporte mit Fehlern","off":"Kanäle aus"},"SN_STRATEGY_TITLES":{"home":"Start","archive":"Archiv","send":"Senden","setup":"Einrichtung","stats":"Statistik","tools":"Werkzeuge","title":"SuperNotify","appliances":"Haushaltsgeräte"},"SN_APPL_STRINGS":{"title":"Haushaltsgeräte","loading":"wird gelesen…","none":"Keine Geräte: richte eines in Appliance Autonotify ein (Einstellungen → Geräte & Dienste).","st_run":"Läuft","st_cleaning":"Reinigt","st_done":"Fertig · ausräumen","st_done_other":"Fertig","st_err":"Braucht Hilfe","m_switch_on":"Steckdose einschalten","done_switch_on":"Steckdose eingeschaltet.","done_action":"Erledigt: {n}.","confirm_action":"«{n}» ausführen?","open_entity":"Zum Ändern öffnen","chip_notifs":"Benachrichtigungen","chip_device":"Gerät","not_found":"Kein Gerät mit dem Namen «{n}».","last7":"Letzte 7 Tage","col_day":"Tag","col_cycles":"Zyklen","col_time":"Zeit","col_energy":"Verbrauch","source_h":"Quelle","manual_src":"von Hand hinzugefügt: läuft über {w}","tab_info":"Übersicht","tab_stats":"Verbrauch und Zyklen","tab_cleans":"Reinigungen","tab_prints":"Drucke","last_run":"Letzter Zyklus","avg_run":"Durchschnitt","reminders_h":"Benachrichtigungen","plug":"Steckdose","plug_on":"an","plug_off":"aus","error_h":"Fehler","open_device":"Das Gerät in Home Assistant","prints":"Drucke","print1":"Druck","per_print":"Jeder Druck in diesem Monat","last_prints":"Letzte Drucke","no_print_month":"Noch kein Druck in diesem Monat","no_print":"Noch kein Druck","col_fil":"Filament","failed":"fehlgeschlagen","per_run":"Jeder Zyklus in diesem Monat","dev_hist":"Jeder Eintrag stammt aus dem Verlauf von Home Assistant (letzte {n} Tage); die Stunden aus dem Zähler des Geräts, wenn es einen hat.","cleans":"Reinigungen","clean1":"Reinigung","per_clean":"Jede Reinigung in diesem Monat","avg_clean":"Durchschnitt {d}","col_area":"Fläche","last_cleans":"Letzte Reinigungen","no_clean_month":"Noch keine Reinigung in diesem Monat","no_clean":"Noch keine Reinigung","vac_hist":"Die Summen stammen aus den Zählern des Roboters, die einzelnen Reinigungen aus dem Verlauf von Home Assistant (letzte {n} Tage).","st_paused":"Pausiert","st_returning":"Fährt zur Station","st_charging":"Lädt","st_docked_w":"In der Station","st_idle":"Aus","st_off":"Ausgeschaltet","stopped":"Inaktiv","yesterday":"gestern","u_min":"Min.","u_h":"Std.","start":"Start","so_far":"bisher","no_cycle":"Noch kein Durchlauf","last_cycle":"Letzter Durchlauf {d}","ended_at":"Fertig um {t}","reminders":"+{n} Erinnerungen bis {t}","reminder1":"+1 Erinnerung um {t}","end_est":"Voraussichtliches Ende","left":"noch {d}","almost":"gleich fertig","est_from_avg":"geschätzt aus ähnlichen Durchläufen","running_for":"Läuft seit {d}","btn_empty":"Ausgeräumt","btn_seen":"Erledigt","btn_resume":"Reinigung fortsetzen","m_switch_off":"Steckdose ausschalten","m_remind":"Später erinnern","details":"Details","settings":"Einstellungen","more":"Mehr","details_link":"Details, Verbrauch und Durchläufe","done_empty":"Erledigt: keine Erinnerungen mehr.","done_remind":"Es erinnert dich später.","done_switch":"Steckdose ausgeschaltet.","done_resume":"Reinigung fortgesetzt.","err":"Fehler","new_dev":"{n} neue Geräte","new_dev1":"1 neues Gerät","battery":"Akku","consumable":"{n} bei {p}%","maint_in":"in {c} Zyklen","maint_next":"beim nächsten Zyklus","maint_due":"fällig","maint_of":"{d} von {e}","maint_done":"Erledigt","confirm_maint":"«{n}» als erledigt markieren? Die Zählung beginnt neu.","conn_lost":"Verbindung verloren: letzter bekannter Zustand","cons_h":"Verbrauchsmaterial","commands":"Befehle","tap_again":"Zum Bestätigen erneut tippen","empty_since":"Auszuräumen seit","done_since":"Fertig seit","avg_cycle":"Durchschnittlicher Zyklus","maint_tab":"Wartung","tab_stats_short":"Verbrauch","read_failed":"Der Verlauf konnte nicht gelesen werden ({e}); neuer Versuch in Kürze.","retry":"Erneut versuchen","see_chart":"Diagramm anzeigen","back":"Zurück","avg_line":"Schnitt {v}","tap_bar":"Tippe auf einen Balken für den Zyklus","k_station":"Station","off_since":"Aus seit","close":"Schließen","power_now":"jetzt","p_today":"Heute","p_week":"Woche","p_month":"Monat","p_year":"Jahr","cycles":"Durchläufe","cycle1":"Durchlauf","per_cycle":"Verbrauch pro Durchlauf in diesem Monat","short":"Kurz","long":"Lang","anomalous":"Ungewöhnlich","avg":"Ø {d}, {k}","last_cycles":"Letzte Durchläufe","col_start":"Start","col_dur":"Dauer","col_cost":"Kosten","no_cycle_month":"Diesen Monat noch kein Durchlauf","coarse":"Durchläufe vor mehr als 10 Tagen werden stundenweise gezählt.","open_notifs":"Benachrichtigungen des Geräts","no_power":"Kein Leistungssensor gefunden: gib ihn mit `power_entity` in `appliances:` an.","no_power_vac":"Ein Saugroboter hat keinen Leistungssensor: Verbrauch und Durchläufe werden nicht gezählt."}},"es":{"SN_STRINGS":{"presence":"Presencia","time_band":"Franja horaria","quiet":"Silencio","act_scen":"Escenarios activos","on":"sí","off":"no","active":"activo","dnd":"No molestar","tap_silence":"toca para silenciar","snooze":"Pausa","min":"min","pause_nc":"pausar las no críticas","snoozed":"En pausa","until":"hasta","tap_clear":"toca para quitar","announce":"Anunciar","intercom":"intercomunicador","announce_ph":"Anunciar en todos los altavoces…","send":"Enviar","announced":"Anunciado","cleared":"Pausas quitadas","snoozed_for":"Notificaciones no críticas en pausa durante","sent":"Enviadas","yesterday":"ayer","deliveries":"Entregas","last_notif":"Última notificación","transports":"Transportes","delivered":"entregada","failed":"fallida","channels":"canales","none":"ninguno","no_transports":"no se encontraron entidades de transporte","tr_used":"usado por","tr_unused":"ningún canal lo usa","start":"inicio","volume":"volumen","now":"ahora","crosses":"pasa la medianoche","no_voice":"sin voz","mute_hint":"Una franja al <b>0%</b> no envía <b>ningún anuncio de voz</b> (Alexa y TTS apagados; push y panel siguen recibiendo). Las alertas críticas y de prioridad alta siempre hablan.","enabled":"activo","grp_auto":"Arrancan solos","grp_named":"Solo si se nombran en la llamada","grp_scen":"Solo con un escenario","grp_fallback":"Respaldo, cuando los demás fallan","ch_title":"Canales","ch_count":"{on} de {tot} activos","off_manual":"apagado","paused_by":"en pausa ahora por","on_by":"activo ahora por","fixed_targets":"destinos fijos","no_deliveries":"no se encontraron entidades de entrega","home":"en casa","away":"fuera","devices":"dispositivos","devices_1":"dispositivo","rc_test":"Enviar una prueba","rc_test_confirm":"Toca otra vez para enviar","rc_test_sent":"Prueba enviada","rc_test_title":"Prueba de SuperNotify","rc_test_msg":"Mensaje de prueba desde el panel,","overrides":"ajustes de entrega","overrides_1":"ajuste de entrega","no_contact":"sin puntos de contacto","no_recipients":"no se encontraron entidades de destinatario","details":"Detalles","h_update":"actualización disponible:","h_restart":"reinicia Home Assistant para terminar la actualización","h_uptodate":"actualizado","h_transport_err":"transportes con errores","h_channels_off":"canales apagados","h_all_good":"Todo bien","h_failures":"fallos","h_failures_1":"fallo","h_transport_err_1":"transporte con errores","h_channels_off_1":"canal apagado","channels_1":"canal","band_early_morning":"Madrugada","band_morning":"Mañana","band_afternoon":"Tarde","band_evening":"Noche temprana","band_night":"Noche","band_late_night":"Noche cerrada","h_look_1":"1 cosa que revisar","h_look_n":"{n} cosas que revisar","h_rest_ok":"todo lo demás funciona","h_ch_on":"{on} de {tot} canales activos","h_open":"Abrir","ln_delivered":"entregada","ln_failed":"fallida","ln_why":"Por qué","tgt_loading":"cargando el selector…","bands_empty_t":"Aún no hay franjas horarias","bands_empty":"Añade una franja por cada parte del día: un input_datetime para su inicio y un input_number para el volumen de voz.","active_now":"activo ahora","disabled":"desactivado","other":"Otros","manual":"manual","apply_now":"aplicar ahora","applied":"Aplicado","apply_off":"toca para dejar de aplicarlo","enabled_lbl":"activado","reset_overrides":"Restablecer ajustes","reset_done":"ajustes restablecidos","transport_off":"transporte apagado","last_notified":"última notificación","never_notified":"nunca notificado","media":"multimedia","no_scenarios":"no se encontraron entidades de escenario","sim_pick":"🎬 Escenarios — toca para simular","sim_fire":"📤 Canales","sim_hint":"Datos reales del motor (servicios de consulta). El filtrado de entregas por prioridad lo hace el motor y no se simula aquí. Desactivado gana sobre activado, como en la fusión en tiempo real.","sim_none":"no saldría ninguna entrega","sim_go":"Saldrían","sim_stop":"No saldrían","sim_r_default":"arranca solo","sim_r_on":"activado por","sim_r_off":"desactivado por","sim_r_named":"solo si se nombra en la llamada","sim_r_scen":"solo con un escenario que lo active","sim_r_fallback":"respaldo, cuando los demás fallan","sim_r_switched":"apagado","title":"Título","message":"Mensaje","priority":"Prioridad","channels_lbl":"Canales — ninguno elegido = envío normal","camera_lbl":"Instantánea de cámara","preview":"Vista previa","no_title":"(sin título)","no_message":"(sin mensaje)","default_prio":"predeterminada (media)","comp_hint":"Los canales elegidos se envían con delivery_selection: fixed (solo salen esos). Crítica es crítica de verdad — sirenas incluidas.","critical_confirm":"¿Enviar una notificación CRÍTICA? Incluye sirenas y volumen máximo.","sent_toast":"Enviada","write_or_pick":"Escribe un mensaje, o elige una cámara o un canal","send_err":"No enviada","dry_btn":"Probar sin enviar","dry_title":"Si la enviaras ahora","dry_err":"La simulación falló","dry_nobody":"sin destinatario, solo destinos directos","dry_none":"Ningún canal elegido","dry_scen":"Escenarios activos","dry_raw":"Respuesta en bruto","dry_prio":"Prioridad","dry_would_n":"canales enviarían","dry_nothing":"No se enviaría nada","dry_dupe":"Duplicado de una notificación reciente: se descartaría","dry_no_dupe":"La comprobación de duplicados no se simula, así que el Enviar real justo después no se bloquea.","dry_home":"En casa","dry_empty":"SuperNotify no dio respuesta: ¿es la 2.12 o posterior?","prio_minimum":"Mínima","prio_low":"Baja","prio_medium":"Media","prio_high":"Alta","prio_critical":"Crítica","target_lbl":"Destino — personas, dispositivos, áreas, plantas, etiquetas","custom_target_lbl":"Destinos personalizados (correo, IDs de Telegram, …) — separados por comas","adv_title":"Opciones avanzadas","adv_spoken":"Mensaje hablado (Alexa, TTS)","adv_spoken_ph":"lo que dicen los altavoces, si es distinto del texto","adv_apply":"Aplicar estos escenarios","adv_require":"Enviar solo si estos escenarios están activos","adv_constrain":"Tener en cuenta solo estos escenarios","adv_snapshot":"Imagen desde una URL","adv_debug":"Depuración: registrar la traza de selección completa (la muestra la tarjeta del porqué)","custom_target_ph":"p. ej. user@example.com, 123456789","native_target_tag":"🎯 área/planta/etiqueta nativa","target_warn":"⚠️ Las áreas, plantas y etiquetas solo las resuelven notify_entity, alexa_devices, html5, ntfy, kodi, media_player, tts y chime. Con cualquier otro canal — o con el envío normal si no eliges canal arriba — la notificación puede quedarse sin destino sin avisar. Elige un canal compatible, o añade directamente una persona o un dispositivo.","aut_search":"Buscar automatizaciones…","aut_all":"Todas","aut_none":"Sin resultados","aut_err":"Lista de automatizaciones no encontrada — configura el sensor descrito en la documentación de la tarjeta (tools/genera_vista_automazioni.py)","aut_updated":"lista actualizada","aut_count":"automatizaciones","aut_count_1":"automatización","never":"nunca","ago_now":"ahora","ago_min":"min atrás","ago_h":"h atrás","ago_d":"d atrás","aut_disabled_only":"Solo desactivadas","grp_active":"activos","repeat":"Repetir","skipped_n":"omitidos","left":"restantes","missed_n":"perdidos","snz_all":"todo","snz_nc":"no críticas","snz_prio":"prioridad","snz_transport":"transporte","snz_for":"para","snz_choose":"elige qué y cuánto tiempo","snz_title":"Pausar notificaciones","snz_what":"Qué","snz_nc_l":"No críticas","snz_all_l":"Todo","snz_ch":"Un canal","snz_pr":"Una prioridad","snz_who":"Para quién","snz_everyone":"Todos","snz_me":"Solo yo","snz_len":"Cuánto tiempo","snz_forever":"Hasta que reanude","snz_go":"Pausar","snz_close":"Cerrar","rs_hand":"a mano","rs_voice":"por voz","rs_assist":"por el asistente","snz_voice_info":"Tus pausas pasan por los comandos de voz de SuperNotify: son solo tuyas.","snz_voice_off":"Los comandos de voz de SuperNotify están apagados: actívalos en las opciones de la integración.","snz_resume_mine":"Reanudar las mías","go_open":"Mostrar","dl_probe":"Probar este canal","probe_msg":"Prueba de canal desde el panel","sc_why":"Por qué","sc_yes":"Se aplica ahora","sc_no":"No se aplica ahora","sc_manual_why":"Escenario manual: se aplica a mano","sc_no_cond":"Sin condiciones","sc_off_sw":"Apagado","sc_not_eval":"no comprobado","sc_now":"ahora","sc_diff_btn_on":"Qué cambia si se aplica","sc_diff_btn_off":"Qué cambia sin él","sc_diff_on":"Si se aplicara, para una notificación media ahora:","sc_diff_off":"Sin él, para una notificación media ahora:","sc_diff_add":"también enviaría","sc_diff_rem":"ya no enviaría","sc_diff_none":"ninguna diferencia","c_state":"{e} está en {s}","c_template":"condición de plantilla","c_time":"hora","c_after":"después de","c_before":"antes de","c_numeric":"{e}","c_above":"por encima de","c_below":"por debajo de","c_and":"todas estas","c_or":"al menos una de estas","c_not":"ninguna de estas","c_or_join":" o ","sim_hint_dry":"La respuesta del propio SuperNotify (simulación, no se envía nada): una notificación ahora, con la prioridad y solo los escenarios elegidos arriba.","sim_msg":"Prueba del simulador","sim_prio":"Prioridad","sa_snooze":"{what} en pausa durante {len}.","sa_silence":"{what} silenciadas hasta nuevo aviso.","sa_resume":"{what} reactivadas.","sa_resume_one":"Pausa terminada: {x}.","sa_resume_all":"Notificaciones reactivadas.","sa_w_nc":"Las notificaciones no críticas","sa_w_all":"Todas las notificaciones","sa_w_ch":"Canal {x}","sa_w_pr":"Las notificaciones de prioridad {x}","sa_w_mine":"Tus notificaciones","sa_for":"para {x}","sa_min":"{n} minutos","sa_hour":"una hora","sa_hours":"{n} horas","occ_title":"Quién está en casa","occ_home_l":"En casa","occ_ALL_HOME":"Todos en casa","occ_ALL_AWAY":"Todos fuera","occ_LONE_HOME":"Solo uno en casa","occ_MULTI_HOME":"Algunos en casa","occ_UNDEFINED_OCCUPANTS":"Nadie con seguimiento","h_repairs":"reparaciones de SuperNotify","h_repairs_1":"reparación de SuperNotify","det_more":"Todos los atributos","det_yes":"sí","det_no":"no","det_action":"Acción","det_target":"Destinos fijos","det_target_req":"Necesita un destino","det_target_use":"Destinos usados","det_inclusion":"Se usa cuando","det_prio":"Prioridades","det_occ":"Quién debe estar en casa","det_transport":"Transporte","det_data":"Datos","det_debug":"Depuración","det_err_last":"Último error","det_err_in":"En","det_err_n":"Errores desde el arranque","det_select":"Selección","adv_html":"Texto para correo (HTML)","adv_clip":"Videoclip desde una URL","adv_actions":"Botones en la notificación","adv_act_id":"id de acción","adv_act_title":"texto del botón","adv_act_add":"+ botón","adv_groups":"Grupos de botones (comas)","adv_dc":"Ajustes de canal para esta notificación","adv_dc_ph":"clave: valor, uno por línea","adv_dc_add":"+ canal","snz_active":"En pausa ahora","snz_resume":"Reanudar","snz_resume_all":"Reanudar todo","snz_until_resumed":"hasta reanudar","snz_done":"En pausa","snz_resumed":"Reanudado","no_notif":"aún no hay notificaciones","st_title":"Uso","st_days_short":"d","st_total":"Notificaciones","st_avg":"al día","st_today":"Hoy","st_vs_avg":"vs. media","st_peak_hour":"Hora punta","st_top_channel":"Canal principal","st_errors":"Errores de canal","st_of_sends":"de los envíos a canales","st_daily":"Por día","st_hourly":"Por hora del día","st_weekday":"Por día de la semana","st_channels":"Canales — más usados","st_priority":"Prioridad","st_period":"Parte del día","st_insights":"Observaciones","st_no_data":"Aún no hay historial — los datos aparecen tras las primeras notificaciones.","st_loading":"cargando…","st_installed":"instalada","st_latest":"última","st_uptodate":"actualizado","st_update":"actualización disponible","st_restart":"hay que reiniciar","st_logged":"registradas","st_from_archive":"del archivo de SuperNotify","st_archive_err":"archivo leído en parte","st_wd":["lun","mar","mié","jue","vie","sáb","dom"],"st_i_share":"El {p}% de los envíos a canales pasa por {c}.","st_i_peak":"La hora con más actividad es las {h}:00 ({n} notificaciones en {d} días).","st_i_night":"El {p}% de las notificaciones llega entre las 23:00 y las 07:00 — plantéate un escenario de No molestar si no lo quieres.","st_i_night_ok":"Solo el {p}% de las notificaciones llega de noche (23–07): las horas de silencio funcionan.","st_i_weekend":"Los fines de semana tienen un {p}% {dir} notificaciones que los días laborables.","st_i_errors":"{n} errores de canal en {d} días, sobre todo en {c}.","st_i_noerr":"Ningún error de canal en los últimos {d} días.","st_i_prio":"El {p}% de las notificaciones son de prioridad {prio}.","st_i_trend":"Últimos 7 días: {n}/día, {dir} un {p}% respecto a los 7 anteriores.","st_more":"más","st_less":"menos","st_up":"sube","st_down":"baja","snz_go_all":"Silenciar todo, también lo crítico","snz_go_forever":"Pausar hasta que reanude","snz_confirm":"Toca de nuevo para confirmar","snz_warn_all":"Tampoco llegarán a nadie las alarmas ni los avisos críticos.","snz_warn_all_me":"Tampoco te llegarán las alarmas ni los avisos críticos.","snz_warn_forever":"Esta pausa no termina sola: reanúdala cuando acabes.","alert_all":"Todo silenciado, también los avisos críticos","alert_forever":"Notificaciones en pausa sin fin","sn_down":"SuperNotify no responde: las pausas y la última notificación pueden no estar al día.","sn_retry":"Reintentar","err_generic":"No ha funcionado.","err_perm":"Este usuario no puede hacerlo: pídeselo a un administrador.","err_missing":"SuperNotify no está disponible: comprueba que esté instalado y cargado.","err_timeout":"Home Assistant no ha respondido: comprueba la conexión y vuelve a intentarlo.","err_announce":"No se pudo anunciar en {x}.","err_toggle":"No se pudo cambiar {x}.","st_notif":"Notificaciones","st_normal":"normales","st_unreach":"puede que no lleguen","hd_ok":"Las notificaciones llegan","hd_down":"Puede que las notificaciones no lleguen","hd_down_why":"El sistema de notificaciones no responde","hd_all":"Todo está silenciado","hd_all_sub":"También las alertas críticas","hd_paused":"Las notificaciones están en pausa","hd_paused_sub":"Las alertas críticas siguen llegando","hd_dnd":"No molestar está activado","hd_quiet":"Las notificaciones están en silencio","st_all":"todas silenciadas","st_quiet":"en silencio","st_paused":"en pausa","st_part_1":"normales · 1 pausa","st_part":"normales · {n} pausas","st_dnd":"no molestar","adm_only":"solo para administradores","adm_archive":"SuperNotify reserva su archivo a los administradores: pregunta a uno qué se envió, cuándo y por qué.","adm_tools":"Limpieza del archivo y de las fotos, la configuración y la última notificación: solo para administradores.","adm_stats":"Canales, errores, prioridad y franja del día vienen del archivo: solo para administradores.","adm_fail":"canales fallidos: solo para administradores","st_from_counters":"del contador de SuperNotify","vau_title":"Ver las tarjetas como un usuario","vau_hint":"Solo en este navegador: para los demás no cambia nada.","vau_on":"Ver como usuario","vau_off":"Volver a administrador","vau_chip":"Estás viendo las tarjetas como un usuario"},"SN_ARCH_STRINGS":{"search":"Buscar en título o mensaje…","f_all":"Todas","f_today":"Hoy","f_whisper":"Susurradas","wh":"susurrada","said":"Alexa dijo","said_by":"{ch} dijo","none":"ninguna notificación coincide","loading":"leyendo el archivo…","recent":"últimas notificaciones","read_at":"leído a las","today":"Hoy","yesterday":"Ayer","failed":"fallida","missed":"perdida","reasons":{"doppione":"duplicado","nessun target":"sin destino","errore":"error","condizione":"condición","scenario":"escenario","presenza":"presencia","priorita":"prioridad","spento":"apagado","pausa":"en pausa","transport spento":"transporte apagado","nessuna azione":"sin acción","dati non validi":"datos no válidos","sconosciuto":"desconocido"},"f_appliance":"Electrodomésticos","ap_scope":"entre las últimas {n} leídas completas: las más antiguas no se reconocen"},"SN_WHY_STRINGS":{"pick":"Elige una notificación para ver por qué fue a donde fue.","loading":"cargando…","none":"ninguna notificación","gone":"esta notificación ya no está en el archivo","priority":"prioridad","dupe":"duplicado","outcomes":{"success":"entregada","partial_delivery":"entregada en parte","dupe":"duplicado","failed":"fallida","error":"fallida","fallback_delivery":"entregada por el canal de respaldo","no_delivery":"no entregada"},"step_call":"Llamada","step_scen":"Escenarios","step_people":"Personas","step_ch":"Canales","call_auto":"ningún canal nombrado: envío normal","call_named":"nombrados en la llamada:","call_debug":"con depuración","nobody":"nadie en casa","ch_sent":"enviados","ch_problems":"por revisar","ch_skipped":"omitidos","pb_failed":"fallido","pb_missed":"pedido pero no enviado","grp_skipped":"omitidos por una regla: normal","grp_not":"no implicados","trace_title":"Traza de selección completa","fix":{"NO_TARGET":"Ningún destinatario tiene una dirección para este canal: añade una a un destinatario, da al canal destinos fijos o déjalo fuera de esta llamada.","ERROR":"La integración detrás de este canal respondió con un error: revisa su propia entrada en el registro.","NO_ACTION":"El canal no tiene ninguna acción que llamar: define `action:` en la entrega.","INVALID_ACTION_DATA":"Los datos pasados a la acción fueron rechazados: revisa el `data:` de la llamada o de la entrega."},"no_scenarios":"ningún escenario vigente","applied":"forzado por la llamada","required":"requerido por la llamada","constrain":"limitado por la llamada a","home":"en casa","away":"fuera","no_channels":"no se eligió ningún canal","st_ok":"entregado","st_err":"fallido","st_skip":"omitido","calls":"llamadas","calls_1":"llamada","target_required":"destino requerido:","started_by":"elegido por","scen_would_off":"apagado por (anulado)","src_default":"siempre activo (predeterminado)","src_scen":"escenario","src_call":"la propia llamada","src_recipient":"destinatario","r_off_by":"apagado por","call_targets":"destinos en la llamada","cats":{"entity_id":"entidades","mobile_app_id":"dispositivos","person_id":"personas","email":"correo","phone":"teléfono","device_id":"dispositivos"},"r_call_off":"excluido por la llamada","r_scen_off":"apagado por un escenario vigente","r_disabled":"apagado","r_transport_off":"su transporte está apagado","r_only_scen":"solo arranca cuando un escenario lo activa","r_only_fallback":"solo de respaldo","r_only_explicit":"solo arranca si se pide por nombre","r_priority":"no para esta prioridad","r_unknown":"no se puede reconstruir sin la traza","from_config":"Los motivos de los canales que no arrancaron se reconstruyen a partir de la configuración ACTUAL, no de la de entonces.","from_trace":"Los motivos vienen de la traza de selección archivada con la notificación.","st_time":"tardó","st_slow":"el más lento","st_rate":"de los canales funcionaron","ua_title":"Destinos que ningún canal aceptó","ua_hint":"Estaban en la llamada, pero ningún canal elegido acepta este tipo de destino.","un_title":"Nombres que no existen","sent_by":"Enviada por","sent_auto":"automatización","sent_script":"script","sent_person":"","sent_unknown":"remitente desconocido (ninguna automatización ni persona en su contexto)","no_trace":"La traza de selección completa solo se registra cuando la llamada notify tiene debug: true, y se archiva cuando los diagnósticos del archivo la incluyen.","reasons":{"NO_TARGET":"sin destino utilizable","DUPE":"duplicado de una notificación reciente","PRIORITY":"no para esta prioridad","SNOOZE":"en pausa","SNOOZED":"en pausa","DELIVERY_CONDITION":"condición de entrega falsa","OCCUPANCY":"regla de presencia","ERROR":"error","DELIVERY_DISABLED":"apagado","SCENARIO":"escenario","TRANSPORT_DISABLED":"su transporte está apagado","NO_SCENARIO":"falta un escenario requerido","NO_ACTION":"ninguna acción que llamar","INVALID_ACTION_DATA":"datos de acción no válidos","UNKNOWN":"motivo desconocido"}},"SN_TOOLS_STRINGS":{"maint":"Mantenimiento","enq":"Preguntar a SuperNotify","refresh":"Volver a publicar todas las entidades","refresh_btn":"Actualizar","resume_btn":"Reanudar","refreshed":"Entidades publicadas de nuevo.","resume_all":"Reanudar todas las pausas","cleared_n":"pausas reanudadas","purge_arch":"Limpiar el archivo","purge_media":"Limpiar las imágenes","older":"más antiguos de","days":"días","purge_btn":"Limpiar","confirm":"Toca otra vez para confirmar","purged":"eliminados","remaining":"restantes","reset":"Deshacer los cambios hechos a mano","reset_btn":"Restablecer","reset_none":"Nada que restablecer: todo está como en la configuración.","reset_done":"De vuelta a la configuración:","k_all":"todo","k_scenario":"escenarios","k_delivery":"canales","k_recipient":"personas","k_transport":"transportes","q_config":"Configuración","q_scen":"Escenarios","q_active":"Escenarios activos","q_by_scen":"Canales por escenario","q_implicit":"Canales predeterminados","q_recipients":"Destinatarios","q_occupancy":"Quién está en casa","q_snoozes":"Pausas","q_last":"Última notificación","copy":"Copiar JSON","copied":"Copiado","close":"Cerrar","empty":"(vacío)","err":"SuperNotify respondió con un error:","settings":"Ajustes de la integración","running":"trabajando…","more":"más"},"SN_FORM_LABELS":{"_common":"Aspecto y texto","style":"Colores","icons":"Iconos","show_version":"Mostrar la versión de la tarjeta","intro":"Texto de introducción arriba","title":"Título","dnd_entity":"Interruptor de No molestar","quiet_entity":"Estado de silencio calculado (opcional)","presence_entity":"Persona para la barra de estado","archive_days":"Limpieza del archivo: más antiguos de (días)","media_days":"Limpieza de imágenes: más antiguas de (días)","occupancy":"Quién está en casa (de SuperNotify)","repairs":"Reparaciones de SuperNotify en la lista de estado","snooze_announce":"Decir las pausas en voz alta (canal de anuncios)","snooze_via":"Las pausas pasan por","o_event":"el evento de los botones push (admin)","o_voice":"los comandos de voz","snooze_minutes":"Duración de la pausa (minutos)","snooze_panel":"La ficha de pausa abre el panel de pausas","announce_delivery":"Canal para anuncios","last_notification":"Mostrar la última notificación","last_channels":"Una etiqueta por canal en la última notificación","repeat_entity":"Botón de repetir la última (opcional)","tile_layout":"Fichas","tile_columns":"Columnas de fichas (vacío = automático)","update_entity":"Entidad de actualización de SuperNotify","cards_update_entity":"Entidad de actualización de las tarjetas","health":"Estado arriba","poll_seconds":"Actualizar cada (segundos)","group":"Agrupar según cómo arranca un canal","hide_defaults":"Ocultar los canales automáticos DEFAULT_","limit":"Notificaciones en la lista","expand":"Abrir las partes plegadas","max_height":"Altura máxima (CSS, p. ej. 70vh)","trigger_entity":"Actualizar cuando esto cambie","dry_run":"Mostrar \"Probar sin enviar\"","dry_run_dupe_check":"Simular también la comprobación de duplicados","days":"Días mostrados por defecto","manifest_entity":"Sensor con la lista de automatizaciones","o_supernotify":"SuperNotify","o_theme":"Tema de Home Assistant","o_mdi":"Iconos de Home Assistant","o_emoji":"Emoji","o_row":"Icono a la izquierda","o_stacked":"Alta, icono arriba","o_auto":"Automático"},"SN_NATIVE_STR":{"all_good":"Todo bien","paused":"En pausa","resume":"Reanudar","test":"Enviar una prueba","sure":"Toca otra vez para enviar","sent":"Enviadas","last":"Última","none":"Aún no hay notificaciones","ago":"atrás","h":"h","err":"transportes con errores","off":"canales apagados"},"SN_STRATEGY_TITLES":{"home":"Inicio","archive":"Archivo","send":"Enviar","setup":"Configuración","stats":"Estadísticas","tools":"Herramientas","title":"SuperNotify","appliances":"Electrodomésticos"},"SN_APPL_STRINGS":{"title":"Electrodomésticos","loading":"leyendo…","none":"No hay electrodomésticos: añade uno en Appliance Autonotify (Ajustes → Dispositivos y servicios).","st_run":"En marcha","st_cleaning":"Limpiando","st_done":"Terminado · por vaciar","st_done_other":"Terminado","st_err":"Necesita ayuda","m_switch_on":"Encender enchufe","done_switch_on":"Enchufe encendido.","done_action":"Hecho: {n}.","confirm_action":"¿Ejecutar «{n}»?","open_entity":"Abrir para cambiarlo","chip_notifs":"Notificaciones","chip_device":"Dispositivo","not_found":"Ningún aparato o dispositivo llamado «{n}».","last7":"Últimos 7 días","col_day":"Día","col_cycles":"Ciclos","col_time":"Tiempo","col_energy":"Consumo","source_h":"Origen","manual_src":"añadido a mano: en marcha por encima de {w}","tab_info":"Resumen","tab_stats":"Consumo y ciclos","tab_cleans":"Limpiezas","tab_prints":"Impresiones","last_run":"Último ciclo","avg_run":"Media","reminders_h":"Notificaciones","plug":"Enchufe","plug_on":"encendido","plug_off":"apagado","error_h":"Error","open_device":"El dispositivo en Home Assistant","prints":"impresiones","print1":"impresión","per_print":"Cada impresión del mes","last_prints":"Últimas impresiones","no_print_month":"Aún ninguna impresión este mes","no_print":"Aún ninguna impresión","col_fil":"Filamento","failed":"fallida","per_run":"Cada ciclo del mes","dev_hist":"Cada una viene del historial de Home Assistant (últimos {n} días); las horas, del contador del aparato cuando lo tiene.","cleans":"limpiezas","clean1":"limpieza","per_clean":"Cada limpieza del mes","avg_clean":"media {d}","col_area":"Área","last_cleans":"Últimas limpiezas","no_clean_month":"Aún ninguna limpieza este mes","no_clean":"Aún ninguna limpieza","vac_hist":"Los totales vienen de los contadores del robot; cada limpieza, del historial de Home Assistant (últimos {n} días).","st_paused":"En pausa","st_returning":"Vuelve a la base","st_charging":"Cargando","st_docked_w":"En la base","st_idle":"Parado","st_off":"Apagado","stopped":"Parados","yesterday":"ayer","u_min":"min","u_h":"h","start":"Inicio","so_far":"hasta ahora","no_cycle":"Aún ningún ciclo","last_cycle":"Último ciclo {d}","ended_at":"Terminó a las {t}","reminders":"+{n} recordatorios hasta las {t}","reminder1":"+1 recordatorio a las {t}","end_est":"Fin previsto","left":"faltan {d}","almost":"está por terminar","est_from_avg":"estimado por ciclos parecidos","running_for":"En marcha desde hace {d}","btn_empty":"Vaciado","btn_seen":"Hecho","btn_resume":"Reanudar limpieza","m_switch_off":"Apagar el enchufe","m_remind":"Recordármelo luego","details":"Detalles","settings":"Ajustes","more":"Más","details_link":"Detalles, consumo y ciclos","done_empty":"Hecho: los recordatorios se detienen.","done_remind":"Te lo recordará más tarde.","done_switch":"Enchufe apagado.","done_resume":"Limpieza reanudada.","err":"Error","new_dev":"{n} dispositivos nuevos","new_dev1":"1 dispositivo nuevo","battery":"Batería","consumable":"{n} al {p}%","maint_in":"en {c} ciclos","maint_next":"en el próximo ciclo","maint_due":"toca ahora","maint_of":"{d} de {e}","maint_done":"Hecho","confirm_maint":"¿Marcar «{n}» como hecho? La cuenta vuelve a empezar.","conn_lost":"conexión perdida: último estado conocido","cons_h":"Consumibles","commands":"Comandos","tap_again":"Toca otra vez para confirmar","empty_since":"Por vaciar desde hace","done_since":"Terminado hace","avg_cycle":"Ciclo medio","maint_tab":"Mantenimiento","tab_stats_short":"Consumo","read_failed":"No se pudo leer el historial ({e}); vuelvo a intentarlo en breve.","retry":"Reintentar","see_chart":"Ver gráfico","back":"Atrás","avg_line":"media {v}","tap_bar":"Toca una barra para ver ese ciclo","k_station":"Base","off_since":"Apagado desde hace","close":"Cerrar","power_now":"ahora","p_today":"Hoy","p_week":"Semana","p_month":"Mes","p_year":"Año","cycles":"ciclos","cycle1":"ciclo","per_cycle":"Consumo por ciclo este mes","short":"Cortos","long":"Largos","anomalous":"Anómalos","avg":"media {d}, {k}","last_cycles":"Últimos ciclos","col_start":"Inicio","col_dur":"Duración","col_cost":"Coste","no_cycle_month":"Aún ningún ciclo este mes","coarse":"Los ciclos de hace más de 10 días se cuentan por horas.","open_notifs":"Notificaciones del electrodoméstico","no_power":"No se encontró un sensor de potencia: indícalo con `power_entity` en `appliances:`.","no_power_vac":"Un robot aspirador no tiene sensor de potencia: no se cuentan consumo ni ciclos."}},"fr":{"SN_STRINGS":{"presence":"Présence","time_band":"Plage horaire","quiet":"Calme","act_scen":"Scénarios actifs","on":"activé","off":"désactivé","active":"actif","dnd":"Ne pas déranger","tap_silence":"touchez pour couper le son","snooze":"Pause","min":"min","pause_nc":"mettre en pause le non critique","snoozed":"En pause","until":"jusqu'à","tap_clear":"touchez pour annuler","announce":"Annonce","intercom":"interphone","announce_ph":"Annoncer sur toutes les enceintes…","send":"Envoyer","announced":"Annoncé","cleared":"Pauses annulées","snoozed_for":"Notifications non critiques en pause pendant","sent":"Envoyées","yesterday":"hier","deliveries":"Livraisons","last_notif":"Dernière notification","transports":"Transports","delivered":"livré","failed":"échoué","channels":"canaux","none":"aucun","no_transports":"aucune entité de transport trouvée","tr_used":"utilisé par","tr_unused":"aucun canal ne l'utilise","start":"début","volume":"volume","now":"maintenant","crosses":"passe minuit","no_voice":"pas de voix","mute_hint":"Une plage à <b>0 %</b> n'envoie <b>aucune annonce vocale</b> (Alexa et TTS coupés, push et tableau de bord toujours livrés). Les alertes critiques et de priorité haute parlent toujours.","enabled":"activé","grp_auto":"Partent d'eux-mêmes","grp_named":"Seulement si nommés dans l'appel","grp_scen":"Seulement avec un scénario","grp_fallback":"Secours, quand les autres échouent","ch_title":"Canaux","ch_count":"{on} sur {tot} actifs","off_manual":"désactivé","paused_by":"en pause à cause de","on_by":"actif grâce à","fixed_targets":"cibles fixes","no_deliveries":"aucune entité de livraison trouvée","home":"à la maison","away":"absent","devices":"appareils","devices_1":"appareil","rc_test":"Envoyer un test","rc_test_confirm":"Touchez encore pour envoyer","rc_test_sent":"Test envoyé","rc_test_title":"Test SuperNotify","rc_test_msg":"Message de test depuis le tableau de bord,","overrides":"modifications de livraison","overrides_1":"modification de livraison","no_contact":"aucun moyen de contact","no_recipients":"aucune entité de destinataire trouvée","details":"Détails","h_update":"mise à jour disponible :","h_restart":"redémarrez Home Assistant pour terminer la mise à jour","h_uptodate":"à jour","h_transport_err":"transports en erreur","h_channels_off":"canaux désactivés","h_all_good":"Tout va bien","h_failures":"échecs","h_failures_1":"échec","h_transport_err_1":"transport en erreur","h_channels_off_1":"canal désactivé","channels_1":"canal","band_early_morning":"Petit matin","band_morning":"Matin","band_afternoon":"Après-midi","band_evening":"Soir","band_night":"Nuit","band_late_night":"Tard dans la nuit","h_look_1":"1 point à vérifier","h_look_n":"{n} points à vérifier","h_rest_ok":"tout le reste fonctionne","h_ch_on":"{on} canaux actifs sur {tot}","h_open":"Ouvrir","ln_delivered":"livré","ln_failed":"échoué","ln_why":"Pourquoi","tgt_loading":"chargement du sélecteur…","bands_empty_t":"Aucune plage horaire","bands_empty":"Ajoutez une plage par moment de la journée : un input_datetime pour son début et un input_number pour le volume de la voix.","active_now":"actif maintenant","disabled":"désactivé","other":"Autre","manual":"manuel","apply_now":"appliquer maintenant","applied":"Appliqué","apply_off":"touchez pour ne plus l'appliquer","enabled_lbl":"activé","reset_overrides":"Réinitialiser les modifications","reset_done":"modifications réinitialisées","transport_off":"transport désactivé","last_notified":"dernière notification","never_notified":"jamais notifié","media":"médias","no_scenarios":"aucune entité de scénario trouvée","sim_pick":"🎬 Scénarios — touchez pour simuler","sim_fire":"📤 Canaux","sim_hint":"Données réelles du moteur (services enquire). Le filtrage des livraisons par priorité se fait dans le moteur et n'est pas simulé ici. Désactivé l'emporte sur activé, comme la fusion à l'exécution.","sim_none":"aucune livraison ne partirait","sim_go":"Partiraient","sim_stop":"Ne partiraient pas","sim_r_default":"part de lui-même","sim_r_on":"activé par","sim_r_off":"désactivé par","sim_r_named":"seulement si nommé dans l'appel","sim_r_scen":"seulement avec un scénario qui l'active","sim_r_fallback":"secours, quand les autres échouent","sim_r_switched":"désactivé","title":"Titre","message":"Message","priority":"Priorité","channels_lbl":"Canaux — aucun choisi = routage normal","camera_lbl":"Instantané de caméra","preview":"Aperçu","no_title":"(sans titre)","no_message":"(sans message)","default_prio":"par défaut (moyenne)","comp_hint":"Les canaux choisis sont envoyés avec delivery_selection: fixed (seuls ceux-ci partent). Critique veut vraiment dire critique — sirènes comprises.","critical_confirm":"Envoyer une notification CRITIQUE ? Sirènes et volume maximal compris.","sent_toast":"Envoyé","write_or_pick":"Écrivez un message, ou choisissez une caméra ou un canal","send_err":"Non envoyé","dry_btn":"Essayer sans envoyer","dry_title":"Si vous l'envoyiez maintenant","dry_err":"La simulation a échoué","dry_nobody":"aucun destinataire, cibles directes seulement","dry_none":"Aucun canal sélectionné","dry_scen":"Scénarios actifs","dry_raw":"Réponse brute","dry_prio":"Priorité","dry_would_n":"canaux enverraient","dry_nothing":"Rien ne serait envoyé","dry_dupe":"Doublon d'une notification récente : elle serait écartée","dry_no_dupe":"Contrôle des doublons non simulé, donc le vrai Envoyer juste après n'est pas bloqué.","dry_home":"À la maison","dry_empty":"SuperNotify n'a pas répondu : est-ce la 2.12 ou plus récente ?","prio_minimum":"Minimum","prio_low":"Faible","prio_medium":"Moyenne","prio_high":"Haute","prio_critical":"Critique","target_lbl":"Cible — personnes, appareils, pièces, étages, étiquettes","custom_target_lbl":"Cibles personnalisées (e-mail, ID Telegram, …) — séparées par des virgules","adv_title":"Options avancées","adv_spoken":"Message parlé (Alexa, TTS)","adv_spoken_ph":"ce que disent les enceintes, si différent du texte","adv_apply":"Appliquer ces scénarios","adv_require":"Envoyer seulement si ces scénarios sont actifs","adv_constrain":"Ne considérer que ces scénarios","adv_snapshot":"Image depuis une URL","adv_debug":"Débogage : enregistrer la trace complète de sélection (affichée par la carte Pourquoi)","custom_target_ph":"ex. user@example.com, 123456789","native_target_tag":"🎯 pièce/étage/étiquette natif","target_warn":"⚠️ Les pièces, étages et étiquettes ne sont résolus que par notify_entity, alexa_devices, html5, ntfy, kodi, media_player, tts et chime. Avec tout autre canal — ou le routage par défaut quand aucun canal n'est choisi ci-dessus — la notification peut se retrouver sans cible sans le signaler. Choisissez un canal compatible, ou ajoutez directement une personne/un appareil.","aut_search":"Rechercher des automatisations…","aut_all":"Toutes","aut_none":"Aucun résultat","aut_err":"Liste des automatisations introuvable — configurez le capteur décrit dans la documentation de la carte (tools/genera_vista_automazioni.py)","aut_updated":"liste mise à jour","aut_count":"automatisations","aut_count_1":"automatisation","never":"jamais","ago_now":"maintenant","ago_min":"min","ago_h":"h","ago_d":"j","aut_disabled_only":"Désactivées seulement","grp_active":"actifs","repeat":"Répéter","skipped_n":"ignorés","left":"restant","missed_n":"manqués","snz_all":"tout","snz_nc":"non critique","snz_prio":"priorité","snz_transport":"transport","snz_for":"pour","snz_choose":"choisir quoi et combien de temps","snz_title":"Mettre les notifications en pause","snz_what":"Quoi","snz_nc_l":"Non critiques","snz_all_l":"Tout","snz_ch":"Un canal","snz_pr":"Une priorité","snz_who":"Pour qui","snz_everyone":"Tout le monde","snz_me":"Moi seulement","snz_len":"Combien de temps","snz_forever":"Jusqu'à ce que je reprenne","snz_go":"Pause","snz_close":"Fermer","rs_hand":"à la main","rs_voice":"à la voix","rs_assist":"par l'assistant","snz_voice_info":"Vos pauses passent par les commandes vocales de SuperNotify : elles ne concernent que vous.","snz_voice_off":"Les commandes vocales de SuperNotify sont désactivées : activez-les dans les options de l'intégration.","snz_resume_mine":"Reprendre les miennes","go_open":"Afficher","dl_probe":"Essayer ce canal","probe_msg":"Test du canal depuis le tableau de bord","sc_why":"Pourquoi","sc_yes":"S'applique maintenant","sc_no":"Ne s'applique pas maintenant","sc_manual_why":"Scénario manuel : appliqué à la main","sc_no_cond":"Aucune condition","sc_off_sw":"Désactivé","sc_not_eval":"non vérifié","sc_now":"maintenant","sc_diff_btn_on":"Ce qui change s'il s'applique","sc_diff_btn_off":"Ce qui change sans lui","sc_diff_on":"S'il s'appliquait, pour une notification moyenne maintenant :","sc_diff_off":"Sans lui, pour une notification moyenne maintenant :","sc_diff_add":"enverrait aussi","sc_diff_rem":"n'enverrait plus","sc_diff_none":"aucune différence","c_state":"{e} est {s}","c_template":"condition de modèle","c_time":"heure","c_after":"après","c_before":"avant","c_numeric":"{e}","c_above":"au-dessus de","c_below":"en dessous de","c_and":"toutes celles-ci","c_or":"au moins une de celles-ci","c_not":"aucune de celles-ci","c_or_join":" ou ","sim_hint_dry":"La réponse de SuperNotify lui-même (simulation, rien n'est envoyé) : une notification maintenant, avec la priorité et seulement les scénarios choisis ci-dessus.","sim_msg":"Test du simulateur","sim_prio":"Priorité","sa_snooze":"Pause de {len} : {what}.","sa_silence":"Silence jusqu'à nouvel ordre : {what}.","sa_resume":"Reprise : {what}.","sa_resume_one":"Fin de la pause : {x}.","sa_resume_all":"Notifications réactivées.","sa_w_nc":"Les notifications non critiques","sa_w_all":"Toutes les notifications","sa_w_ch":"Le canal {x}","sa_w_pr":"Les notifications de priorité {x}","sa_w_mine":"Vos notifications","sa_for":"pour {x}","sa_min":"{n} minutes","sa_hour":"une heure","sa_hours":"{n} heures","occ_title":"Qui est à la maison","occ_home_l":"À la maison","occ_ALL_HOME":"Tout le monde à la maison","occ_ALL_AWAY":"Tout le monde absent","occ_LONE_HOME":"Une seule personne à la maison","occ_MULTI_HOME":"Quelques-uns à la maison","occ_UNDEFINED_OCCUPANTS":"Personne n'est suivi","h_repairs":"réparations SuperNotify","h_repairs_1":"réparation SuperNotify","det_more":"Tous les attributs","det_yes":"oui","det_no":"non","det_action":"Action","det_target":"Cibles fixes","det_target_req":"Nécessite une cible","det_target_use":"Cibles utilisées","det_inclusion":"Utilisé quand","det_prio":"Priorités","det_occ":"Qui doit être à la maison","det_transport":"Transport","det_data":"Données","det_debug":"Débogage","det_err_last":"Dernière erreur","det_err_in":"Dans","det_err_n":"Erreurs depuis le démarrage","det_select":"Sélection","adv_html":"Texte pour l'e-mail (HTML)","adv_clip":"Clip vidéo depuis une URL","adv_actions":"Boutons sur la notification","adv_act_id":"id de l'action","adv_act_title":"texte du bouton","adv_act_add":"+ bouton","adv_groups":"Groupes de boutons (virgule)","adv_dc":"Réglages des canaux pour cette notification","adv_dc_ph":"clé: valeur, une par ligne","adv_dc_add":"+ canal","snz_active":"En pause maintenant","snz_resume":"Reprendre","snz_resume_all":"Tout reprendre","snz_until_resumed":"jusqu'à la reprise","snz_done":"En pause","snz_resumed":"Repris","no_notif":"aucune notification pour l'instant","st_title":"Utilisation","st_days_short":"j","st_total":"Notifications","st_avg":"par jour","st_today":"Aujourd'hui","st_vs_avg":"vs moyenne","st_peak_hour":"Heure de pointe","st_top_channel":"Canal principal","st_errors":"Erreurs de canal","st_of_sends":"des envois par canal","st_daily":"Par jour","st_hourly":"Par heure de la journée","st_weekday":"Par jour de la semaine","st_channels":"Canaux — les plus utilisés","st_priority":"Priorité","st_period":"Moment de la journée","st_insights":"Observations","st_no_data":"Pas encore d'historique — les données apparaissent après les premières notifications.","st_loading":"chargement…","st_installed":"installée","st_latest":"dernière","st_uptodate":"à jour","st_update":"mise à jour disponible","st_restart":"redémarrage requis","st_logged":"enregistrées","st_from_archive":"depuis l'archive de SuperNotify","st_archive_err":"archive lue en partie","st_wd":["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"],"st_i_share":"{p} % de tous les envois passent par {c}.","st_i_peak":"L'heure la plus chargée est {h}:00 ({n} notifications en {d} jours).","st_i_night":"{p} % des notifications arrivent entre 23:00 et 07:00 — envisagez un scénario Ne pas déranger si ce n'est pas voulu.","st_i_night_ok":"Seulement {p} % des notifications arrivent la nuit (23–07) : les heures calmes fonctionnent.","st_i_weekend":"Le week-end compte {p} % de notifications {dir} qu'en semaine.","st_i_errors":"{n} erreurs de canal en {d} jours, surtout sur {c}.","st_i_noerr":"Aucune erreur de canal ces {d} derniers jours.","st_i_prio":"{p} % des notifications sont de priorité {prio}.","st_i_trend":"7 derniers jours : {n}/jour, {dir} de {p} % par rapport aux 7 précédents.","st_more":"en plus","st_less":"en moins","st_up":"en hausse","st_down":"en baisse","snz_go_all":"Tout couper, critiques comprises","snz_go_forever":"Mettre en pause jusqu'à la reprise","snz_confirm":"Touchez à nouveau pour confirmer","snz_warn_all":"Les alarmes et alertes critiques n'arriveront à personne non plus.","snz_warn_all_me":"Les alarmes et alertes critiques ne vous arriveront pas non plus.","snz_warn_forever":"Cette pause ne s'arrête pas seule : reprenez quand vous avez terminé.","alert_all":"Tout est coupé, alertes critiques comprises","alert_forever":"Notifications en pause sans fin","sn_down":"SuperNotify ne répond pas : les pauses et la dernière notification peuvent ne pas être à jour.","sn_retry":"Réessayer","err_generic":"Cela n'a pas fonctionné.","err_perm":"Cet utilisateur n'en a pas le droit : demandez à un administrateur.","err_missing":"SuperNotify n'est pas disponible : vérifiez qu'il est installé et chargé.","err_timeout":"Home Assistant n'a pas répondu : vérifiez la connexion et réessayez.","err_announce":"Annonce impossible sur {x}.","err_toggle":"Impossible de modifier {x}.","st_notif":"Notifications","st_normal":"normales","st_unreach":"risquent de ne pas arriver","hd_ok":"Les notifications arrivent","hd_down":"Les notifications risquent de ne pas arriver","hd_down_why":"Le système de notifications ne répond pas","hd_all":"Tout est en silence","hd_all_sub":"Alertes critiques comprises","hd_paused":"Les notifications sont en pause","hd_paused_sub":"Les alertes critiques arrivent quand même","hd_dnd":"Ne pas déranger est activé","hd_quiet":"Les notifications sont silencieuses","st_all":"toutes coupées","st_quiet":"silencieuses","st_paused":"en pause","st_part_1":"normales · 1 pause","st_part":"normales · {n} pauses","st_dnd":"ne pas déranger","adm_only":"réservé aux administrateurs","adm_archive":"SuperNotify réserve son archive aux administrateurs : demandez à l'un d'eux ce qui a été envoyé, quand et pourquoi.","adm_tools":"Nettoyage de l'archive et des photos, configuration et dernière notification : réservés aux administrateurs.","adm_stats":"Canaux, erreurs, priorité et moment de la journée viennent de l'archive : réservés aux administrateurs.","adm_fail":"canaux en échec : réservé aux administrateurs","st_from_counters":"du compteur de SuperNotify","vau_title":"Voir les cartes comme un utilisateur","vau_hint":"Seulement dans ce navigateur : rien ne change pour les autres.","vau_on":"Voir comme utilisateur","vau_off":"Revenir administrateur","vau_chip":"Vous voyez les cartes comme un utilisateur"},"SN_ARCH_STRINGS":{"search":"Rechercher dans le titre ou le message…","f_all":"Toutes","f_today":"Aujourd'hui","f_whisper":"Chuchotées","wh":"chuchoté","said":"Alexa a dit","said_by":"{ch} a dit","none":"aucune notification ne correspond","loading":"lecture de l'archive…","recent":"dernières notifications","read_at":"lu à","today":"Aujourd'hui","yesterday":"Hier","failed":"échoué","missed":"manqué","reasons":{"doppione":"doublon","nessun target":"aucune cible","errore":"erreur","condizione":"condition","scenario":"scénario","presenza":"présence","priorita":"priorité","spento":"désactivé","pausa":"en pause","transport spento":"transport désactivé","nessuna azione":"aucune action","dati non validi":"données non valides","sconosciuto":"inconnu"},"f_appliance":"Électroménager","ap_scope":"parmi les {n} dernières lues en entier : les plus anciennes ne sont pas reconnues"},"SN_WHY_STRINGS":{"pick":"Choisissez une notification pour voir pourquoi elle est allée là où elle est allée.","loading":"chargement…","none":"aucune notification","gone":"cette notification n'est plus dans l'archive","priority":"priorité","dupe":"doublon","outcomes":{"success":"livrée","partial_delivery":"livrée en partie","dupe":"doublon","failed":"échouée","error":"échouée","fallback_delivery":"livrée par le canal de secours","no_delivery":"non livrée"},"step_call":"Appel","step_scen":"Scénarios","step_people":"Personnes","step_ch":"Canaux","call_auto":"aucun canal nommé : routage normal","call_named":"nommés dans l'appel :","call_debug":"avec débogage","nobody":"personne à la maison","ch_sent":"envoyé","ch_problems":"à vérifier","ch_skipped":"ignoré","pb_failed":"échoué","pb_missed":"demandé mais non envoyé","grp_skipped":"ignoré par une règle : normal","grp_not":"non concerné","trace_title":"Trace complète de sélection","fix":{"NO_TARGET":"Aucun destinataire n'a d'adresse pour ce canal : ajoutez-en une à un destinataire, donnez des cibles fixes au canal, ou laissez-le hors de cet appel.","ERROR":"L'intégration derrière ce canal a répondu par une erreur : consultez sa propre entrée dans le journal.","NO_ACTION":"Le canal n'a aucune action à appeler : définissez `action:` sur la livraison.","INVALID_ACTION_DATA":"Les données passées à l'action ont été refusées : vérifiez le `data:` de l'appel ou de la livraison."},"no_scenarios":"aucun scénario actif","applied":"forcé par l'appel","required":"requis par l'appel","constrain":"limité par l'appel à","home":"à la maison","away":"absent","no_channels":"aucun canal n'a été sélectionné","st_ok":"livré","st_err":"échoué","st_skip":"ignoré","calls":"appels","calls_1":"appel","target_required":"cible requise :","started_by":"sélectionné par","scen_would_off":"désactivé par (outrepassé)","src_default":"toujours actif (par défaut)","src_scen":"scénario","src_call":"l'appel lui-même","src_recipient":"destinataire","r_off_by":"désactivé par","call_targets":"cibles dans l'appel","cats":{"entity_id":"entités","mobile_app_id":"appareils","person_id":"personnes","email":"e-mail","phone":"téléphone","device_id":"appareils"},"r_call_off":"exclu par l'appel","r_scen_off":"désactivé par un scénario actif","r_disabled":"désactivé","r_transport_off":"son transport est désactivé","r_only_scen":"ne part que si un scénario l'active","r_only_fallback":"secours uniquement","r_only_explicit":"ne part que si demandé par son nom","r_priority":"pas pour cette priorité","r_unknown":"impossible à reconstituer sans la trace","from_config":"Les raisons des canaux qui ne sont pas partis sont reconstituées à partir de la configuration ACTUELLE, pas de celle de l'époque.","from_trace":"Les raisons proviennent de la trace de sélection archivée avec la notification.","st_time":"durée","st_slow":"le plus lent","st_rate":"des canaux ont réussi","ua_title":"Cibles qu'aucun canal n'a prises","ua_hint":"Elles étaient dans l'appel, mais aucun canal sélectionné n'accepte ce type de cible.","un_title":"Noms qui n'existent pas","sent_by":"Envoyé par","sent_auto":"automatisation","sent_script":"script","sent_person":"","sent_unknown":"expéditeur inconnu (aucune automatisation ni personne dans son contexte)","no_trace":"La trace complète de sélection n'est enregistrée que lorsque l'appel notify contient debug: true, et archivée lorsque les diagnostics de l'archive l'incluent.","reasons":{"NO_TARGET":"aucune cible utilisable","DUPE":"doublon d'une notification récente","PRIORITY":"pas pour cette priorité","SNOOZE":"en pause","SNOOZED":"en pause","DELIVERY_CONDITION":"condition de livraison fausse","OCCUPANCY":"règle de présence","ERROR":"erreur","DELIVERY_DISABLED":"désactivé","SCENARIO":"scénario","TRANSPORT_DISABLED":"son transport est désactivé","NO_SCENARIO":"un scénario requis n'est pas actif","NO_ACTION":"aucune action à appeler","INVALID_ACTION_DATA":"données d'action non valides","UNKNOWN":"raison inconnue"}},"SN_TOOLS_STRINGS":{"maint":"Maintenance","enq":"Interroger SuperNotify","refresh":"Republier toutes les entités","refresh_btn":"Actualiser","resume_btn":"Reprendre","refreshed":"Entités republiées.","resume_all":"Reprendre toutes les pauses","cleared_n":"pauses reprises","purge_arch":"Nettoyer l'archive","purge_media":"Nettoyer les images","older":"plus anciennes que","days":"jours","purge_btn":"Nettoyer","confirm":"Touchez encore pour confirmer","purged":"supprimés","remaining":"restants","reset":"Annuler les modifications faites à la main","reset_btn":"Réinitialiser","reset_none":"Rien à réinitialiser : tout est comme configuré.","reset_done":"Retour à la configuration :","k_all":"tout","k_scenario":"scénarios","k_delivery":"canaux","k_recipient":"personnes","k_transport":"transports","q_config":"Configuration","q_scen":"Scénarios","q_active":"Scénarios actifs","q_by_scen":"Canaux par scénario","q_implicit":"Canaux par défaut","q_recipients":"Destinataires","q_occupancy":"Qui est à la maison","q_snoozes":"Pauses","q_last":"Dernière notification","copy":"Copier le JSON","copied":"Copié","close":"Fermer","empty":"(vide)","err":"SuperNotify a répondu par une erreur :","settings":"Paramètres de l'intégration","running":"en cours…","more":"plus"},"SN_FORM_LABELS":{"_common":"Apparence et textes","style":"Couleurs","icons":"Icônes","show_version":"Afficher la version de la carte","intro":"Texte d'introduction en haut","title":"Titre","dnd_entity":"Interrupteur Ne pas déranger","quiet_entity":"État calme calculé (facultatif)","presence_entity":"Personne pour la barre d'état","archive_days":"Nettoyage de l'archive : plus ancien que (jours)","media_days":"Nettoyage des images : plus ancien que (jours)","occupancy":"Qui est à la maison (depuis SuperNotify)","repairs":"Réparations SuperNotify dans la liste d'état","snooze_announce":"Annoncer les pauses à voix haute (canal d'annonce)","snooze_via":"Les pauses passent par","o_event":"l'événement des boutons push (admin)","o_voice":"les commandes vocales","snooze_minutes":"Durée de la pause (minutes)","snooze_panel":"La tuile Pause ouvre le panneau des pauses","announce_delivery":"Canal pour les annonces","last_notification":"Afficher la dernière notification","last_channels":"Une puce par canal dans la dernière notification","repeat_entity":"Bouton Répéter la dernière (facultatif)","tile_layout":"Tuiles","tile_columns":"Colonnes de tuiles (vide = automatique)","update_entity":"Entité de mise à jour SuperNotify","cards_update_entity":"Entité de mise à jour des cartes","health":"État en haut","poll_seconds":"Actualiser toutes les (secondes)","group":"Grouper selon la façon dont un canal part","hide_defaults":"Masquer les canaux automatiques DEFAULT_","limit":"Notifications dans la liste","expand":"Ouvrir les parties repliées","max_height":"Hauteur maximale (CSS, ex. 70vh)","trigger_entity":"Actualiser quand ceci change","dry_run":"Afficher « Essayer sans envoyer »","dry_run_dupe_check":"Simuler aussi le contrôle des doublons","days":"Jours affichés par défaut","manifest_entity":"Capteur avec la liste des automatisations","o_supernotify":"SuperNotify","o_theme":"Thème Home Assistant","o_mdi":"Icônes Home Assistant","o_emoji":"Emoji","o_row":"Icône à gauche","o_stacked":"Haute, icône en haut","o_auto":"Automatique"},"SN_NATIVE_STR":{"all_good":"Tout va bien","paused":"En pause","resume":"Reprendre","test":"Envoyer un test","sure":"Touchez encore pour envoyer","sent":"Envoyé","last":"Dernière","none":"Aucune notification pour l'instant","ago":"il y a","h":"h","err":"transports en erreur","off":"canaux désactivés"},"SN_STRATEGY_TITLES":{"home":"Accueil","archive":"Archives","send":"Envoyer","setup":"Configuration","stats":"Statistiques","tools":"Outils","title":"SuperNotify","appliances":"Électroménager"},"SN_APPL_STRINGS":{"title":"Électroménager","loading":"lecture…","none":"Aucun appareil : ajoutez-en un dans Appliance Autonotify (Paramètres → Appareils et services).","st_run":"En marche","st_cleaning":"Nettoie","st_done":"Terminé · à vider","st_done_other":"Terminé","st_err":"A besoin d'aide","m_switch_on":"Allumer la prise","done_switch_on":"Prise allumée.","done_action":"Fait : {n}.","confirm_action":"Lancer « {n} » ?","open_entity":"Ouvrir pour le modifier","chip_notifs":"Notifications","chip_device":"Appareil","not_found":"Aucun appareil nommé « {n} ».","last7":"7 derniers jours","col_day":"Jour","col_cycles":"Cycles","col_time":"Durée","col_energy":"Consommation","source_h":"Origine","manual_src":"ajouté à la main : en marche au-dessus de {w}","tab_info":"Aperçu","tab_stats":"Consommation et cycles","tab_cleans":"Nettoyages","tab_prints":"Impressions","last_run":"Dernier cycle","avg_run":"Moyenne","reminders_h":"Notifications","plug":"Prise","plug_on":"allumée","plug_off":"éteinte","error_h":"Erreur","open_device":"L'appareil dans Home Assistant","prints":"impressions","print1":"impression","per_print":"Chaque impression du mois","last_prints":"Dernières impressions","no_print_month":"Pas encore d'impression ce mois-ci","no_print":"Pas encore d'impression","col_fil":"Filament","failed":"échouée","per_run":"Chaque cycle du mois","dev_hist":"Chacune vient de l'historique de Home Assistant ({n} derniers jours) ; les heures, du compteur de l'appareil quand il en a un.","cleans":"nettoyages","clean1":"nettoyage","per_clean":"Chaque nettoyage du mois","avg_clean":"moyenne {d}","col_area":"Surface","last_cleans":"Derniers nettoyages","no_clean_month":"Pas encore de nettoyage ce mois-ci","no_clean":"Pas encore de nettoyage","vac_hist":"Les totaux viennent des compteurs du robot ; chaque nettoyage, de l'historique de Home Assistant ({n} derniers jours).","st_paused":"En pause","st_returning":"Retourne à la base","st_charging":"En charge","st_docked_w":"Sur sa base","st_idle":"À l'arrêt","st_off":"Éteint","stopped":"À l'arrêt","yesterday":"hier","u_min":"min","u_h":"h","start":"Début","so_far":"jusqu'ici","no_cycle":"Aucun cycle pour l'instant","last_cycle":"Dernier cycle {d}","ended_at":"Terminé à {t}","reminders":"+{n} rappels jusqu'à {t}","reminder1":"+1 rappel à {t}","end_est":"Fin prévue","left":"encore {d}","almost":"presque fini","est_from_avg":"estimé d'après des cycles similaires","running_for":"En marche depuis {d}","btn_empty":"Vidé","btn_seen":"Fait","btn_resume":"Reprendre le nettoyage","m_switch_off":"Éteindre la prise","m_remind":"Me le rappeler plus tard","details":"Détails","settings":"Paramètres","more":"Plus","details_link":"Détails, consommation et cycles","done_empty":"Fait : les rappels s'arrêtent.","done_remind":"Il vous le rappellera plus tard.","done_switch":"Prise éteinte.","done_resume":"Nettoyage repris.","err":"Erreur","new_dev":"{n} nouveaux appareils","new_dev1":"1 nouvel appareil","battery":"Batterie","consumable":"{n} à {p} %","maint_in":"dans {c} cycles","maint_next":"au prochain cycle","maint_due":"à faire","maint_of":"{d} sur {e}","maint_done":"Fait","confirm_maint":"Marquer « {n} » comme fait ? Le compte repart de zéro.","conn_lost":"connexion perdue : dernier état connu","cons_h":"Consommables","commands":"Commandes","tap_again":"Touchez encore pour confirmer","empty_since":"À vider depuis","done_since":"Terminé depuis","avg_cycle":"Cycle moyen","maint_tab":"Entretien","tab_stats_short":"Consommation","read_failed":"Impossible de lire l'historique ({e}) ; nouvel essai sous peu.","retry":"Réessayer","see_chart":"Voir le graphique","back":"Retour","avg_line":"moyenne {v}","tap_bar":"Touchez une barre pour voir ce cycle","k_station":"Station","off_since":"Éteint depuis","close":"Fermer","power_now":"maintenant","p_today":"Aujourd'hui","p_week":"Semaine","p_month":"Mois","p_year":"Année","cycles":"cycles","cycle1":"cycle","per_cycle":"Consommation par cycle ce mois-ci","short":"Courts","long":"Longs","anomalous":"Inhabituels","avg":"moy. {d}, {k}","last_cycles":"Derniers cycles","col_start":"Début","col_dur":"Durée","col_cost":"Coût","no_cycle_month":"Aucun cycle ce mois-ci pour l'instant","coarse":"Les cycles de plus de 10 jours sont comptés à l'heure.","open_notifs":"Notifications de l'appareil","no_power":"Aucun capteur de puissance trouvé : indiquez-le avec `power_entity` dans `appliances:`.","no_power_vac":"Un robot aspirateur n'a pas de capteur de puissance : consommation et cycles ne sont pas comptés."}},"nl":{"SN_STRINGS":{"presence":"Aanwezigheid","time_band":"Tijdvak","quiet":"Stil","act_scen":"Actieve scenario's","on":"aan","off":"uit","active":"actief","dnd":"Niet storen","tap_silence":"tik om te dempen","snooze":"Pauzeren","min":"min","pause_nc":"niet-kritieke pauzeren","snoozed":"Gepauzeerd","until":"tot","tap_clear":"tik om te wissen","announce":"Omroepen","intercom":"intercom","announce_ph":"Omroepen op alle speakers…","send":"Versturen","announced":"Omgeroepen","cleared":"Pauzes gewist","snoozed_for":"Niet-kritieke meldingen gepauzeerd voor","sent":"Verstuurd","yesterday":"gisteren","deliveries":"Bezorgingen","last_notif":"Laatste melding","transports":"Transporten","delivered":"bezorgd","failed":"mislukt","channels":"kanalen","none":"geen","no_transports":"geen transport-entiteiten gevonden","tr_used":"gebruikt door","tr_unused":"geen kanaal gebruikt het","start":"start","volume":"volume","now":"nu","crosses":"gaat over middernacht","no_voice":"geen stem","mute_hint":"Een tijdvak op <b>0%</b> stuurt <b>helemaal geen gesproken melding</b> (Alexa en TTS uit, push en dashboard worden nog wel bezorgd). Kritieke meldingen en meldingen met hoge prioriteit spreken altijd.","enabled":"ingeschakeld","grp_auto":"Starten vanzelf","grp_named":"Alleen als genoemd in de aanroep","grp_scen":"Alleen met een scenario","grp_fallback":"Reserve, als de andere mislukken","ch_title":"Kanalen","ch_count":"{on} van {tot} aan","off_manual":"uitgeschakeld","paused_by":"nu gepauzeerd door","on_by":"nu aan via","fixed_targets":"vaste doelen","no_deliveries":"geen bezorging-entiteiten gevonden","home":"thuis","away":"afwezig","devices":"apparaten","devices_1":"apparaat","rc_test":"Test versturen","rc_test_confirm":"Tik nogmaals om te versturen","rc_test_sent":"Test verstuurd","rc_test_title":"SuperNotify-test","rc_test_msg":"Testbericht vanaf het dashboard,","overrides":"bezorgingsaanpassingen","overrides_1":"bezorgingsaanpassing","no_contact":"geen contactpunten","no_recipients":"geen ontvanger-entiteiten gevonden","details":"Details","h_update":"update beschikbaar:","h_restart":"herstart Home Assistant om de update af te ronden","h_uptodate":"up-to-date","h_transport_err":"transporten met fouten","h_channels_off":"kanalen uit","h_all_good":"Alles in orde","h_failures":"mislukkingen","h_failures_1":"mislukking","h_transport_err_1":"transport met fouten","h_channels_off_1":"kanaal uit","channels_1":"kanaal","band_early_morning":"Vroege ochtend","band_morning":"Ochtend","band_afternoon":"Middag","band_evening":"Avond","band_night":"Nacht","band_late_night":"Late nacht","h_look_1":"1 ding om naar te kijken","h_look_n":"{n} dingen om naar te kijken","h_rest_ok":"de rest werkt","h_ch_on":"{on} van {tot} kanalen aan","h_open":"Openen","ln_delivered":"bezorgd","ln_failed":"mislukt","ln_why":"Waarom","tgt_loading":"kiezer laden…","bands_empty_t":"Nog geen tijdvakken","bands_empty":"Voeg één tijdvak per dagdeel toe: een input_datetime voor de start en een input_number voor het stemvolume.","active_now":"nu actief","disabled":"uitgeschakeld","other":"Overig","manual":"handmatig","apply_now":"nu toepassen","applied":"Toegepast","apply_off":"tik om niet meer toe te passen","enabled_lbl":"ingeschakeld","reset_overrides":"Aanpassingen resetten","reset_done":"aanpassingen gereset","transport_off":"transport uit","last_notified":"laatst gemeld","never_notified":"nooit gemeld","media":"media","no_scenarios":"geen scenario-entiteiten gevonden","sim_pick":"🎬 Scenario's — tik om te simuleren","sim_fire":"📤 Kanalen","sim_hint":"Echte gegevens van de engine (opvraagacties). Filteren van bezorgingen op prioriteit gebeurt in de engine en wordt hier niet gesimuleerd. Uitgeschakeld wint van ingeschakeld, net als bij het samenvoegen tijdens gebruik.","sim_none":"er zouden geen bezorgingen starten","sim_go":"Zou verstuurd worden","sim_stop":"Zou niet verstuurd worden","sim_r_default":"start vanzelf","sim_r_on":"aangezet door","sim_r_off":"uitgezet door","sim_r_named":"alleen als genoemd in de aanroep","sim_r_scen":"alleen met een scenario dat het aanzet","sim_r_fallback":"reserve, als de andere mislukken","sim_r_switched":"uitgeschakeld","title":"Titel","message":"Bericht","priority":"Prioriteit","channels_lbl":"Kanalen — niets gekozen = normale routering","camera_lbl":"Camera-snapshot","preview":"Voorbeeld","no_title":"(geen titel)","no_message":"(geen bericht)","default_prio":"standaard (gemiddeld)","comp_hint":"Gekozen kanalen worden verstuurd met delivery_selection: fixed (alleen die starten). Kritiek is echt kritiek — sirenes inbegrepen.","critical_confirm":"Een KRITIEKE melding versturen? Sirenes en maximaal volume inbegrepen.","sent_toast":"Verstuurd","write_or_pick":"Schrijf een bericht, of kies een camera of een kanaal","send_err":"Niet verstuurd","dry_btn":"Proberen zonder versturen","dry_title":"Als je het nu verstuurde","dry_err":"Testrun mislukt","dry_nobody":"geen ontvanger, alleen directe doelen","dry_none":"Geen kanaal geselecteerd","dry_scen":"Actieve scenario's","dry_raw":"Ruw antwoord","dry_prio":"Prioriteit","dry_would_n":"kanalen zouden versturen","dry_nothing":"Er zou niets worden verstuurd","dry_dupe":"Duplicaat van een recente melding: zou worden weggegooid","dry_no_dupe":"Duplicaatcontrole niet gesimuleerd, dus het echte Versturen direct daarna wordt niet geblokkeerd.","dry_home":"Thuis","dry_empty":"SuperNotify gaf geen antwoord: is het 2.12 of nieuwer?","prio_minimum":"Minimaal","prio_low":"Laag","prio_medium":"Gemiddeld","prio_high":"Hoog","prio_critical":"Kritiek","target_lbl":"Doel — personen, apparaten, ruimtes, verdiepingen, labels","custom_target_lbl":"Eigen doelen (e-mail, Telegram-ID's, …) — gescheiden door komma's","adv_title":"Geavanceerde opties","adv_spoken":"Gesproken bericht (Alexa, TTS)","adv_spoken_ph":"wat de speakers zeggen, als het anders is dan de tekst","adv_apply":"Deze scenario's toepassen","adv_require":"Alleen versturen als deze scenario's actief zijn","adv_constrain":"Alleen deze scenario's meenemen","adv_snapshot":"Afbeelding van een URL","adv_debug":"Debug: volledige selectietrace vastleggen (getoond door de waarom-kaart)","custom_target_ph":"bijv. user@example.com, 123456789","native_target_tag":"🎯 native ruimte/verdieping/label","target_warn":"⚠️ Ruimtes, verdiepingen en labels worden alleen opgelost door notify_entity, alexa_devices, html5, ntfy, kodi, media_player, tts en chime. Met elk ander kanaal — of de standaardroutering als hierboven geen kanaal is gekozen — kan de melding ongemerkt zonder doel eindigen. Kies een compatibel kanaal, of voeg direct een persoon/apparaat toe.","aut_search":"Automatiseringen zoeken…","aut_all":"Alle","aut_none":"Geen resultaten","aut_err":"Automatiseringslijst niet gevonden — stel de sensor in die in de documentatie van de kaart staat (tools/genera_vista_automazioni.py)","aut_updated":"lijst bijgewerkt","aut_count":"automatiseringen","aut_count_1":"automatisering","never":"nooit","ago_now":"nu","ago_min":"min geleden","ago_h":"u geleden","ago_d":"d geleden","aut_disabled_only":"Alleen uitgeschakeld","grp_active":"actief","repeat":"Herhalen","skipped_n":"overgeslagen","left":"over","missed_n":"gemist","snz_all":"alles","snz_nc":"niet-kritiek","snz_prio":"prioriteit","snz_transport":"transport","snz_for":"voor","snz_choose":"kies wat en hoe lang","snz_title":"Meldingen pauzeren","snz_what":"Wat","snz_nc_l":"Niet-kritiek","snz_all_l":"Alles","snz_ch":"Een kanaal","snz_pr":"Een prioriteit","snz_who":"Voor wie","snz_everyone":"Iedereen","snz_me":"Alleen ik","snz_len":"Hoe lang","snz_forever":"Tot ik hervat","snz_go":"Pauzeren","snz_close":"Sluiten","rs_hand":"handmatig","rs_voice":"met spraak","rs_assist":"door de assistent","snz_voice_info":"Je pauzes lopen via de spraakopdrachten van SuperNotify: ze gelden alleen voor jou.","snz_voice_off":"De spraakopdrachten van SuperNotify staan uit: zet ze aan in de integratie-opties.","snz_resume_mine":"Mijn pauzes hervatten","go_open":"Tonen","dl_probe":"Dit kanaal proberen","probe_msg":"Kanaaltest vanaf het dashboard","sc_why":"Waarom","sc_yes":"Geldt nu","sc_no":"Geldt nu niet","sc_manual_why":"Handmatig scenario: met de hand toegepast","sc_no_cond":"Geen voorwaarden","sc_off_sw":"Uitgeschakeld","sc_not_eval":"niet gecontroleerd","sc_now":"nu","sc_diff_btn_on":"Wat verandert als het geldt","sc_diff_btn_off":"Wat verandert zonder","sc_diff_on":"Als het gold, voor een gemiddelde melding nu:","sc_diff_off":"Zonder, voor een gemiddelde melding nu:","sc_diff_add":"zou ook versturen","sc_diff_rem":"zou niet meer versturen","sc_diff_none":"geen verschil","c_state":"{e} is {s}","c_template":"sjabloonvoorwaarde","c_time":"tijd","c_after":"na","c_before":"voor","c_numeric":"{e}","c_above":"boven","c_below":"onder","c_and":"al deze","c_or":"minstens één hiervan","c_not":"geen van deze","c_or_join":" of ","sim_hint_dry":"Het eigen antwoord van SuperNotify (testrun, er wordt niets verstuurd): een melding nu, met de prioriteit en alleen de scenario's die hierboven zijn gekozen.","sim_msg":"Simulatortest","sim_prio":"Prioriteit","sa_snooze":"{what} gepauzeerd voor {len}.","sa_silence":"{what} gedempt tot nader order.","sa_resume":"{what} weer aan.","sa_resume_one":"Pauze voorbij: {x}.","sa_resume_all":"Meldingen weer aan.","sa_w_nc":"Niet-kritieke meldingen","sa_w_all":"Alle meldingen","sa_w_ch":"Kanaal {x}","sa_w_pr":"Meldingen met prioriteit {x}","sa_w_mine":"Je meldingen","sa_for":"voor {x}","sa_min":"{n} minuten","sa_hour":"een uur","sa_hours":"{n} uur","occ_title":"Wie is er thuis","occ_home_l":"Thuis","occ_ALL_HOME":"Iedereen thuis","occ_ALL_AWAY":"Iedereen weg","occ_LONE_HOME":"Eén persoon thuis","occ_MULTI_HOME":"Enkelen thuis","occ_UNDEFINED_OCCUPANTS":"Niemand gevolgd","h_repairs":"SuperNotify-reparaties","h_repairs_1":"SuperNotify-reparatie","det_more":"Alle attributen","det_yes":"ja","det_no":"nee","det_action":"Actie","det_target":"Vaste doelen","det_target_req":"Vereist een doel","det_target_use":"Doelen gebruiken","det_inclusion":"Gebruikt wanneer","det_prio":"Prioriteiten","det_occ":"Wie thuis moet zijn","det_transport":"Transport","det_data":"Gegevens","det_debug":"Debug","det_err_last":"Laatste fout","det_err_in":"In","det_err_n":"Fouten sinds start","det_select":"Selectie","adv_html":"Tekst voor e-mail (HTML)","adv_clip":"Videoclip van een URL","adv_actions":"Knoppen op de melding","adv_act_id":"actie-id","adv_act_title":"knoptekst","adv_act_add":"+ knop","adv_groups":"Knopgroepen (komma)","adv_dc":"Kanaalinstellingen voor deze melding","adv_dc_ph":"sleutel: waarde, één per regel","adv_dc_add":"+ kanaal","snz_active":"Nu gepauzeerd","snz_resume":"Hervatten","snz_resume_all":"Alles hervatten","snz_until_resumed":"tot hervat","snz_done":"Gepauzeerd","snz_resumed":"Hervat","no_notif":"nog geen melding","st_title":"Gebruik","st_days_short":"d","st_total":"Meldingen","st_avg":"per dag","st_today":"Vandaag","st_vs_avg":"t.o.v. gemiddelde","st_peak_hour":"Piekuur","st_top_channel":"Topkanaal","st_errors":"Kanaalfouten","st_of_sends":"van de kanaalverzendingen","st_daily":"Per dag","st_hourly":"Per uur van de dag","st_weekday":"Per weekdag","st_channels":"Kanalen — meest gebruikt","st_priority":"Prioriteit","st_period":"Dagdeel","st_insights":"Inzichten","st_no_data":"Nog geen geschiedenis — gegevens verschijnen na de eerste meldingen.","st_loading":"laden…","st_installed":"geïnstalleerd","st_latest":"nieuwste","st_uptodate":"up-to-date","st_update":"update beschikbaar","st_restart":"herstart vereist","st_logged":"vastgelegd","st_from_archive":"uit het archief van SuperNotify","st_archive_err":"archief deels gelezen","st_wd":["ma","di","wo","do","vr","za","zo"],"st_i_share":"{p}% van alle kanaalverzendingen gaat via {c}.","st_i_peak":"Drukste uur is {h}:00 ({n} meldingen in {d} dagen).","st_i_night":"{p}% van de meldingen komt binnen tussen 23:00 en 07:00 — overweeg een niet-storen-scenario als je dat niet wilt.","st_i_night_ok":"Slechts {p}% van de meldingen komt 's nachts binnen (23–07): de stille uren werken.","st_i_weekend":"Weekenddagen hebben {p}% {dir} meldingen dan doordeweekse dagen.","st_i_errors":"{n} kanaalfouten in {d} dagen, vooral bij {c}.","st_i_noerr":"Geen kanaalfouten in de laatste {d} dagen.","st_i_prio":"{p}% van de meldingen heeft prioriteit {prio}.","st_i_trend":"Laatste 7 dagen: {n}/dag, {dir} {p}% t.o.v. de 7 daarvoor.","st_more":"meer","st_less":"minder","st_up":"omhoog","st_down":"omlaag","snz_go_all":"Alles dempen, ook kritiek","snz_go_forever":"Pauzeren tot ik hervat","snz_confirm":"Tik nogmaals om te bevestigen","snz_warn_all":"Ook alarmen en kritieke meldingen bereiken niemand.","snz_warn_all_me":"Ook alarmen en kritieke meldingen bereiken jou niet.","snz_warn_forever":"Deze pauze stopt niet vanzelf: hervat hem als je klaar bent.","alert_all":"Alles gedempt, ook kritieke meldingen","alert_forever":"Meldingen gepauzeerd zonder einde","sn_down":"SuperNotify reageert niet: pauzes en de laatste melding zijn misschien niet actueel.","sn_retry":"Opnieuw proberen","err_generic":"Dat is niet gelukt.","err_perm":"Deze gebruiker mag dit niet: vraag het een beheerder.","err_missing":"SuperNotify is niet beschikbaar: controleer of het geïnstalleerd en geladen is.","err_timeout":"Home Assistant reageerde niet: controleer de verbinding en probeer het opnieuw.","err_announce":"Omroepen op {x} mislukt.","err_toggle":"Kon {x} niet wijzigen.","st_notif":"Meldingen","st_normal":"normaal","st_unreach":"komen mogelijk niet aan","hd_ok":"Meldingen komen aan","hd_down":"Meldingen komen mogelijk niet aan","hd_down_why":"Het meldingssysteem reageert niet","hd_all":"Alles staat op stil","hd_all_sub":"Ook kritieke waarschuwingen","hd_paused":"Meldingen zijn gepauzeerd","hd_paused_sub":"Kritieke waarschuwingen komen wel aan","hd_dnd":"Niet storen staat aan","hd_quiet":"Meldingen zijn stil","st_all":"alles gedempt","st_quiet":"stil","st_paused":"gepauzeerd","st_part_1":"normaal · 1 pauze","st_part":"normaal · {n} pauzes","st_dnd":"niet storen","adm_only":"alleen voor beheerders","adm_archive":"SuperNotify toont zijn archief alleen aan beheerders: vraag een beheerder wat er wanneer en waarom is verstuurd.","adm_tools":"Archief en foto's opruimen, de configuratie en de laatste melding: alleen voor beheerders.","adm_stats":"Kanalen, fouten, prioriteit en dagdeel komen uit het archief: alleen voor beheerders.","adm_fail":"mislukte kanalen: alleen voor beheerders","st_from_counters":"uit de teller van SuperNotify","vau_title":"De kaarten bekijken als gebruiker","vau_hint":"Alleen in deze browser: voor anderen verandert er niets.","vau_on":"Bekijken als gebruiker","vau_off":"Terug naar beheerder","vau_chip":"Je bekijkt de kaarten als gebruiker"},"SN_ARCH_STRINGS":{"search":"Zoek in titel of bericht…","f_all":"Alle","f_today":"Vandaag","f_whisper":"Gefluisterd","wh":"gefluisterd","said":"Alexa zei","said_by":"{ch} zei","none":"geen melding komt overeen","loading":"archief lezen…","recent":"laatste meldingen","read_at":"gelezen om","today":"Vandaag","yesterday":"Gisteren","failed":"mislukt","missed":"gemist","reasons":{"doppione":"duplicaat","nessun target":"geen doel","errore":"fout","condizione":"voorwaarde","scenario":"scenario","presenza":"aanwezigheid","priorita":"prioriteit","spento":"uit","pausa":"gepauzeerd","transport spento":"transport uit","nessuna azione":"geen actie","dati non validi":"ongeldige gegevens","sconosciuto":"onbekend"},"f_appliance":"Huishoudapparaten","ap_scope":"bij de laatste {n} die volledig zijn gelezen – oudere worden niet herkend"},"SN_WHY_STRINGS":{"pick":"Kies een melding om te zien waarom die ging waar die heen ging.","loading":"laden…","none":"geen melding","gone":"deze melding staat niet meer in het archief","priority":"prioriteit","dupe":"duplicaat","outcomes":{"success":"bezorgd","partial_delivery":"deels bezorgd","dupe":"duplicaat","failed":"mislukt","error":"mislukt","fallback_delivery":"bezorgd via het reservekanaal","no_delivery":"niet bezorgd"},"step_call":"Aanroep","step_scen":"Scenario's","step_people":"Personen","step_ch":"Kanalen","call_auto":"geen kanaal genoemd: normale routering","call_named":"genoemd in de aanroep:","call_debug":"met debug","nobody":"niemand thuis","ch_sent":"verstuurd","ch_problems":"om naar te kijken","ch_skipped":"overgeslagen","pb_failed":"mislukt","pb_missed":"gevraagd maar niet verstuurd","grp_skipped":"overgeslagen door een regel: normaal","grp_not":"niet betrokken","trace_title":"Volledige selectietrace","fix":{"NO_TARGET":"Geen enkele ontvanger heeft een adres voor dit kanaal: voeg er een toe aan een ontvanger, geef het kanaal vaste doelen, of laat het weg uit deze aanroep.","ERROR":"De integratie achter dit kanaal gaf een fout: bekijk de eigen logregel ervan.","NO_ACTION":"Het kanaal heeft geen actie om aan te roepen: stel `action:` in op de bezorging.","INVALID_ACTION_DATA":"De gegevens die aan de actie zijn doorgegeven werden geweigerd: controleer de `data:` van de aanroep of van de bezorging."},"no_scenarios":"geen scenario actief","applied":"geforceerd door de aanroep","required":"vereist door de aanroep","constrain":"door de aanroep beperkt tot","home":"thuis","away":"afwezig","no_channels":"er is geen kanaal geselecteerd","st_ok":"bezorgd","st_err":"mislukt","st_skip":"overgeslagen","calls":"aanroepen","calls_1":"aanroep","target_required":"doel vereist:","started_by":"geselecteerd door","scen_would_off":"uitgezet door (overruled)","src_default":"altijd aan (standaard)","src_scen":"scenario","src_call":"de aanroep zelf","src_recipient":"ontvanger","r_off_by":"uitgezet door","call_targets":"doelen in de aanroep","cats":{"entity_id":"entiteiten","mobile_app_id":"apparaten","person_id":"personen","email":"e-mail","phone":"telefoon","device_id":"apparaten"},"r_call_off":"uitgesloten door de aanroep","r_scen_off":"uitgezet door een actief scenario","r_disabled":"uitgeschakeld","r_transport_off":"het transport staat uit","r_only_scen":"start alleen als een scenario het aanzet","r_only_fallback":"alleen reserve","r_only_explicit":"start alleen als het bij naam wordt gevraagd","r_priority":"niet voor deze prioriteit","r_unknown":"niet te reconstrueren zonder de trace","from_config":"Redenen voor kanalen die niet zijn gestart, zijn gereconstrueerd uit de configuratie zoals die NU is, niet zoals die toen was.","from_trace":"Redenen komen uit de selectietrace die met de melding is gearchiveerd.","st_time":"duurde","st_slow":"traagste","st_rate":"van de kanalen gelukt","ua_title":"Doelen die geen kanaal oppakte","ua_hint":"Ze stonden in de aanroep, maar geen geselecteerd kanaal accepteert dit soort doel.","un_title":"Namen die niet bestaan","sent_by":"Verstuurd door","sent_auto":"automatisering","sent_script":"script","sent_person":"","sent_unknown":"afzender onbekend (geen automatisering of persoon in de context)","no_trace":"De volledige selectietrace wordt alleen vastgelegd als de notify-aanroep debug: true heeft, en gearchiveerd als de archiefdiagnostiek die bevat.","reasons":{"NO_TARGET":"geen bruikbaar doel","DUPE":"duplicaat van een recente melding","PRIORITY":"niet voor deze prioriteit","SNOOZE":"gepauzeerd","SNOOZED":"gepauzeerd","DELIVERY_CONDITION":"bezorgingsvoorwaarde onwaar","OCCUPANCY":"aanwezigheidsregel","ERROR":"fout","DELIVERY_DISABLED":"uitgeschakeld","SCENARIO":"scenario","TRANSPORT_DISABLED":"het transport staat uit","NO_SCENARIO":"een vereist scenario is niet actief","NO_ACTION":"geen actie om aan te roepen","INVALID_ACTION_DATA":"ongeldige actiegegevens","UNKNOWN":"onbekende reden"}},"SN_TOOLS_STRINGS":{"maint":"Onderhoud","enq":"SuperNotify bevragen","refresh":"Alle entiteiten opnieuw publiceren","refresh_btn":"Vernieuwen","resume_btn":"Hervatten","refreshed":"Entiteiten opnieuw gepubliceerd.","resume_all":"Alle pauzes hervatten","cleared_n":"pauzes hervat","purge_arch":"Archief opschonen","purge_media":"Afbeeldingen opschonen","older":"ouder dan","days":"dagen","purge_btn":"Opschonen","confirm":"Tik nogmaals om te bevestigen","purged":"verwijderd","remaining":"over","reset":"Handmatige wijzigingen ongedaan maken","reset_btn":"Resetten","reset_none":"Niets te resetten: alles is zoals geconfigureerd.","reset_done":"Terug naar de configuratie:","k_all":"alles","k_scenario":"scenario's","k_delivery":"kanalen","k_recipient":"personen","k_transport":"transporten","q_config":"Configuratie","q_scen":"Scenario's","q_active":"Actieve scenario's","q_by_scen":"Kanalen per scenario","q_implicit":"Standaardkanalen","q_recipients":"Ontvangers","q_occupancy":"Wie is er thuis","q_snoozes":"Pauzes","q_last":"Laatste melding","copy":"JSON kopiëren","copied":"Gekopieerd","close":"Sluiten","empty":"(leeg)","err":"SuperNotify antwoordde met een fout:","settings":"Integratie-instellingen","running":"bezig…","more":"meer"},"SN_FORM_LABELS":{"_common":"Uiterlijk en tekst","style":"Kleuren","icons":"Pictogrammen","show_version":"Kaartversie tonen","intro":"Introtekst bovenaan","title":"Titel","dnd_entity":"Niet-storen-schakelaar","quiet_entity":"Berekende stille status (optioneel)","presence_entity":"Persoon voor de statusbalk","archive_days":"Archief opschonen: ouder dan (dagen)","media_days":"Afbeeldingen opschonen: ouder dan (dagen)","occupancy":"Wie is er thuis (van SuperNotify)","repairs":"SuperNotify-reparaties in de statuslijst","snooze_announce":"Pauzes hardop zeggen (omroepkanaal)","snooze_via":"Pauzes lopen via","o_event":"de gebeurtenis van de pushknoppen (beheerder)","o_voice":"de spraakopdrachten","snooze_minutes":"Pauzeduur (minuten)","snooze_panel":"Pauzetegel opent het pauzepaneel","announce_delivery":"Kanaal voor omroepen","last_notification":"Laatste melding tonen","last_channels":"Eén chip per kanaal in de laatste melding","repeat_entity":"Knop laatste herhalen (optioneel)","tile_layout":"Tegels","tile_columns":"Tegelkolommen (leeg = automatisch)","update_entity":"SuperNotify-update-entiteit","cards_update_entity":"Update-entiteit van de kaarten","health":"Status bovenaan","poll_seconds":"Vernieuwen elke (seconden)","group":"Groeperen op hoe een kanaal start","hide_defaults":"Automatische DEFAULT_-kanalen verbergen","limit":"Meldingen in de lijst","expand":"Ingeklapte delen openen","max_height":"Maximale hoogte (CSS, bijv. 70vh)","trigger_entity":"Vernieuwen als dit verandert","dry_run":"\"Proberen zonder versturen\" tonen","dry_run_dupe_check":"Ook de duplicaatcontrole simuleren","days":"Standaard getoonde dagen","manifest_entity":"Sensor met de automatiseringslijst","o_supernotify":"SuperNotify","o_theme":"Home Assistant-thema","o_mdi":"Home Assistant-pictogrammen","o_emoji":"Emoji","o_row":"Pictogram links","o_stacked":"Hoog, pictogram bovenaan","o_auto":"Automatisch"},"SN_NATIVE_STR":{"all_good":"Alles in orde","paused":"Gepauzeerd","resume":"Hervatten","test":"Test versturen","sure":"Tik nogmaals om te versturen","sent":"Verstuurd","last":"Laatste","none":"Nog geen melding","ago":"geleden","h":"u","err":"transporten met fouten","off":"kanalen uit"},"SN_STRATEGY_TITLES":{"home":"Home","archive":"Archief","send":"Versturen","setup":"Instellingen","stats":"Statistieken","tools":"Hulpmiddelen","title":"SuperNotify","appliances":"Huishoudapparaten"},"SN_APPL_STRINGS":{"title":"Huishoudapparaten","loading":"lezen…","none":"Geen apparaten: stel er een in via Appliance Autonotify (Instellingen → Apparaten en diensten).","st_run":"Bezig","st_cleaning":"Maakt schoon","st_done":"Klaar · leeghalen","st_done_other":"Klaar","st_err":"Heeft hulp nodig","m_switch_on":"Stekker aanzetten","done_switch_on":"Stekker aangezet.","done_action":"Gedaan: {n}.","confirm_action":"«{n}» uitvoeren?","open_entity":"Openen om te wijzigen","chip_notifs":"Meldingen","chip_device":"Apparaat","not_found":"Geen apparaat met de naam «{n}».","last7":"Laatste 7 dagen","col_day":"Dag","col_cycles":"Cycli","col_time":"Tijd","col_energy":"Verbruik","source_h":"Bron","manual_src":"handmatig toegevoegd: draait boven {w}","tab_info":"Overzicht","tab_stats":"Verbruik en cycli","tab_cleans":"Schoonmaakbeurten","tab_prints":"Afdrukken","last_run":"Laatste cyclus","avg_run":"Gemiddeld","reminders_h":"Meldingen","plug":"Stekker","plug_on":"aan","plug_off":"uit","error_h":"Fout","open_device":"Het apparaat in Home Assistant","prints":"afdrukken","print1":"afdruk","per_print":"Elke afdruk deze maand","last_prints":"Laatste afdrukken","no_print_month":"Nog geen afdruk deze maand","no_print":"Nog geen afdruk","col_fil":"Filament","failed":"mislukt","per_run":"Elke cyclus deze maand","dev_hist":"Elk komt uit de geschiedenis van Home Assistant (laatste {n} dagen); de uren uit de teller van het apparaat als het die heeft.","cleans":"schoonmaakbeurten","clean1":"schoonmaakbeurt","per_clean":"Elke schoonmaakbeurt deze maand","avg_clean":"gemiddeld {d}","col_area":"Oppervlak","last_cleans":"Laatste schoonmaakbeurten","no_clean_month":"Nog geen schoonmaakbeurt deze maand","no_clean":"Nog geen schoonmaakbeurt","vac_hist":"De totalen komen uit de tellers van de robot; elke schoonmaakbeurt uit de geschiedenis van Home Assistant (laatste {n} dagen).","st_paused":"Gepauzeerd","st_returning":"Keert terug naar het dock","st_charging":"Laadt op","st_docked_w":"In het dock","st_idle":"Stil","st_off":"Uit","stopped":"Stil","yesterday":"gisteren","u_min":"min","u_h":"u","start":"Start","so_far":"tot nu toe","no_cycle":"Nog geen cyclus","last_cycle":"Laatste cyclus {d}","ended_at":"Klaar om {t}","reminders":"+{n} herinneringen tot {t}","reminder1":"+1 herinnering om {t}","end_est":"Verwacht einde","left":"nog {d}","almost":"bijna klaar","est_from_avg":"geschat uit vergelijkbare cycli","running_for":"Bezig sinds {d}","btn_empty":"Leeggehaald","btn_seen":"Gedaan","btn_resume":"Schoonmaken hervatten","m_switch_off":"Stekker uitschakelen","m_remind":"Herinner me later","details":"Details","settings":"Instellingen","more":"Meer","details_link":"Details, verbruik en cycli","done_empty":"Gedaan: de herinneringen stoppen.","done_remind":"Je wordt later herinnerd.","done_switch":"Stekker uitgeschakeld.","done_resume":"Schoonmaken hervat.","err":"Fout","new_dev":"{n} nieuwe apparaten","new_dev1":"1 nieuw apparaat","battery":"Batterij","consumable":"{n} op {p}%","maint_in":"over {c} cycli","maint_next":"bij de volgende cyclus","maint_due":"nu nodig","maint_of":"{d} van {e}","maint_done":"Gedaan","confirm_maint":"«{n}» als gedaan markeren? De telling begint opnieuw.","conn_lost":"verbinding verbroken: laatst bekende toestand","cons_h":"Verbruiksartikelen","commands":"Opdrachten","tap_again":"Tik nogmaals om te bevestigen","empty_since":"Uit te ruimen sinds","done_since":"Klaar sinds","avg_cycle":"Gemiddelde cyclus","maint_tab":"Onderhoud","tab_stats_short":"Verbruik","read_failed":"De geschiedenis kon niet worden gelezen ({e}); straks opnieuw.","retry":"Opnieuw","see_chart":"Grafiek bekijken","back":"Terug","avg_line":"gemiddeld {v}","tap_bar":"Tik op een balk voor die cyclus","k_station":"Station","off_since":"Uit sinds","close":"Sluiten","power_now":"nu","p_today":"Vandaag","p_week":"Week","p_month":"Maand","p_year":"Jaar","cycles":"cycli","cycle1":"cyclus","per_cycle":"Verbruik per cyclus deze maand","short":"Kort","long":"Lang","anomalous":"Afwijkend","avg":"gem. {d}, {k}","last_cycles":"Laatste cycli","col_start":"Start","col_dur":"Duur","col_cost":"Kosten","no_cycle_month":"Deze maand nog geen cyclus","coarse":"Cycli van meer dan 10 dagen geleden worden per uur geteld.","open_notifs":"Meldingen van het apparaat","no_power":"Geen vermogenssensor gevonden: geef hem op met `power_entity` in `appliances:`.","no_power_vac":"Een robotstofzuiger heeft geen vermogenssensor: verbruik en cycli worden niet geteld."}},"pl":{"SN_STRINGS":{"presence":"Obecność","time_band":"Pora dnia","quiet":"Cisza","act_scen":"Aktywne scenariusze","on":"wł.","off":"wył.","active":"aktywny","dnd":"Nie przeszkadzać","tap_silence":"dotknij, aby wyciszyć","snooze":"Pauza","min":"min","pause_nc":"wstrzymaj niekrytyczne","snoozed":"Wstrzymane","until":"do","tap_clear":"dotknij, aby wyczyścić","announce":"Ogłoś","intercom":"interkom","announce_ph":"Ogłoś na wszystkich głośnikach…","send":"Wyślij","announced":"Ogłoszono","cleared":"Drzemki wyczyszczone","snoozed_for":"Wstrzymano niekrytyczne powiadomienia na","sent":"Wysłane","yesterday":"wczoraj","deliveries":"Dostarczenia","last_notif":"Ostatnie powiadomienie","transports":"Transporty","delivered":"dostarczone","failed":"nieudane","channels":"kanałów","none":"brak","no_transports":"nie znaleziono encji transportów","tr_used":"używany przez","tr_unused":"żaden kanał go nie używa","start":"początek","volume":"głośność","now":"teraz","crosses":"przechodzi przez północ","no_voice":"bez głosu","mute_hint":"Pora z <b>0%</b> nie wysyła <b>żadnego ogłoszenia głosowego</b> (Alexa i TTS wyłączone, push i pulpit nadal dostarczane). Alerty krytyczne i o wysokim priorytecie zawsze są wypowiadane.","enabled":"włączone","grp_auto":"Startują same","grp_named":"Tylko gdy wskazane w wywołaniu","grp_scen":"Tylko ze scenariuszem","grp_fallback":"Zapasowe, gdy inne zawiodą","ch_title":"Kanały","ch_count":"{on} z {tot} wł.","off_manual":"wyłączony","paused_by":"teraz wstrzymany przez","on_by":"teraz włączony przez","fixed_targets":"stałe cele","no_deliveries":"nie znaleziono encji dostarczeń","home":"w domu","away":"poza domem","devices":"urządzeń","devices_1":"urządzenie","rc_test":"Wyślij test","rc_test_confirm":"Dotknij ponownie, aby wysłać","rc_test_sent":"Test wysłany","rc_test_title":"Test SuperNotify","rc_test_msg":"Wiadomość testowa z pulpitu,","overrides":"nadpisań dostarczeń","overrides_1":"nadpisanie dostarczenia","no_contact":"brak danych kontaktowych","no_recipients":"nie znaleziono encji odbiorców","details":"Szczegóły","h_update":"dostępna aktualizacja:","h_restart":"uruchom ponownie Home Assistant, aby dokończyć aktualizację","h_uptodate":"aktualne","h_transport_err":"transportów z błędami","h_channels_off":"kanałów wył.","h_all_good":"Wszystko w porządku","h_failures":"błędów","h_failures_1":"błąd","h_transport_err_1":"transport z błędami","h_channels_off_1":"kanał wył.","channels_1":"kanał","band_early_morning":"Wczesny ranek","band_morning":"Rano","band_afternoon":"Popołudnie","band_evening":"Wieczór","band_night":"Noc","band_late_night":"Późna noc","h_look_1":"1 rzecz do sprawdzenia","h_look_n":"Rzeczy do sprawdzenia: {n}","h_rest_ok":"reszta działa","h_ch_on":"{on} z {tot} kanałów wł.","h_open":"Otwórz","ln_delivered":"dostarczone","ln_failed":"nieudane","ln_why":"Dlaczego","tgt_loading":"ładowanie selektora…","bands_empty_t":"Brak pór dnia","bands_empty":"Dodaj jedną porę na każdą część dnia: input_datetime dla jej początku i input_number dla głośności głosu.","active_now":"aktywny teraz","disabled":"wyłączony","other":"Inne","manual":"ręczny","apply_now":"zastosuj teraz","applied":"Zastosowany","apply_off":"dotknij, aby przestać stosować","enabled_lbl":"włączony","reset_overrides":"Resetuj nadpisania","reset_done":"nadpisania zresetowane","transport_off":"transport wył.","last_notified":"ostatnio powiadomiony","never_notified":"nigdy nie powiadomiony","media":"media","no_scenarios":"nie znaleziono encji scenariuszy","sim_pick":"🎬 Scenariusze — dotknij, aby zasymulować","sim_fire":"📤 Kanały","sim_hint":"Prawdziwe dane silnika (usługi enquire). Filtrowanie dostarczeń według priorytetu odbywa się w silniku i nie jest tu symulowane. Wyłączenie wygrywa z włączeniem, jak przy scalaniu w trakcie działania.","sim_none":"żadne dostarczenie by nie ruszyło","sim_go":"Zostałoby wysłane","sim_stop":"Nie zostałoby wysłane","sim_r_default":"startuje samo","sim_r_on":"włączony przez","sim_r_off":"wyłączony przez","sim_r_named":"tylko gdy wskazany w wywołaniu","sim_r_scen":"tylko ze scenariuszem, który go włącza","sim_r_fallback":"zapasowy, gdy inne zawiodą","sim_r_switched":"wyłączony","title":"Tytuł","message":"Wiadomość","priority":"Priorytet","channels_lbl":"Kanały — brak wyboru = zwykłe kierowanie","camera_lbl":"Zrzut z kamery","preview":"Podgląd","no_title":"(bez tytułu)","no_message":"(bez wiadomości)","default_prio":"domyślny (średni)","comp_hint":"Wybrane kanały są wysyłane z delivery_selection: fixed (tylko one ruszają). Krytyczny naprawdę jest krytyczny — łącznie z syrenami.","critical_confirm":"Wysłać KRYTYCZNE powiadomienie? Łącznie z syrenami i maksymalną głośnością.","sent_toast":"Wysłano","write_or_pick":"Napisz wiadomość albo wybierz kamerę lub kanał","send_err":"Nie wysłano","dry_btn":"Wypróbuj bez wysyłania","dry_title":"Gdybyś wysłał je teraz","dry_err":"Próba nie powiodła się","dry_nobody":"brak odbiorcy, tylko cele bezpośrednie","dry_none":"Nie wybrano kanału","dry_scen":"Aktywne scenariusze","dry_raw":"Surowa odpowiedź","dry_prio":"Priorytet","dry_would_n":"kanałów by wysłało","dry_nothing":"Nic nie zostałoby wysłane","dry_dupe":"Duplikat niedawnego powiadomienia: zostałoby odrzucone","dry_no_dupe":"Wykrywanie duplikatów nie jest symulowane, więc prawdziwe Wyślij zaraz potem nie zostanie zablokowane.","dry_home":"W domu","dry_empty":"SuperNotify nie odpowiedział: czy to wersja 2.12 lub nowsza?","prio_minimum":"Minimalny","prio_low":"Niski","prio_medium":"Średni","prio_high":"Wysoki","prio_critical":"Krytyczny","target_lbl":"Cel — osoby, urządzenia, obszary, piętra, etykiety","custom_target_lbl":"Własne cele (e-mail, ID Telegram, …) — oddzielone przecinkami","adv_title":"Opcje zaawansowane","adv_spoken":"Wiadomość mówiona (Alexa, TTS)","adv_spoken_ph":"co mówią głośniki, jeśli inaczej niż tekst","adv_apply":"Zastosuj te scenariusze","adv_require":"Wyślij tylko, gdy te scenariusze są aktywne","adv_constrain":"Uwzględnij tylko te scenariusze","adv_snapshot":"Obraz z adresu URL","adv_debug":"Debug: zapisz pełny ślad wyboru (pokazywany przez kartę Dlaczego)","custom_target_ph":"np. user@example.com, 123456789","native_target_tag":"🎯 natywny obszar/piętro/etykieta","target_warn":"⚠️ Obszary, piętra i etykiety są rozwiązywane tylko przez notify_entity, alexa_devices, html5, ntfy, kodi, media_player, tts i chime. Z każdym innym kanałem — albo przy domyślnym kierowaniu, gdy powyżej nie wybrano kanału — powiadomienie może po cichu zostać bez celu. Wybierz zgodny kanał albo dodaj osobę/urządzenie bezpośrednio.","aut_search":"Szukaj automatyzacji…","aut_all":"Wszystkie","aut_none":"Brak wyników","aut_err":"Nie znaleziono listy automatyzacji — skonfiguruj czujnik opisany w dokumentacji karty (tools/genera_vista_automazioni.py)","aut_updated":"lista zaktualizowana","aut_count":"automatyzacji","aut_count_1":"automatyzacja","never":"nigdy","ago_now":"teraz","ago_min":"min temu","ago_h":"godz. temu","ago_d":"dni temu","aut_disabled_only":"Tylko wyłączone","grp_active":"aktywne","repeat":"Powtórz","skipped_n":"pominięte","left":"zostało","missed_n":"nieodebrane","snz_all":"wszystko","snz_nc":"niekrytyczne","snz_prio":"priorytet","snz_transport":"transport","snz_for":"na","snz_choose":"wybierz co i na jak długo","snz_title":"Wstrzymaj powiadomienia","snz_what":"Co","snz_nc_l":"Niekrytyczne","snz_all_l":"Wszystko","snz_ch":"Kanał","snz_pr":"Priorytet","snz_who":"Dla kogo","snz_everyone":"Wszyscy","snz_me":"Tylko ja","snz_len":"Jak długo","snz_forever":"Aż wznowię","snz_go":"Wstrzymaj","snz_close":"Zamknij","rs_hand":"ręcznie","rs_voice":"głosem","rs_assist":"przez asystenta","snz_voice_info":"Twoje pauzy idą przez komendy głosowe SuperNotify: dotyczą tylko ciebie.","snz_voice_off":"Komendy głosowe SuperNotify są wyłączone: włącz je w opcjach integracji.","snz_resume_mine":"Wznów moje","go_open":"Pokaż","dl_probe":"Wypróbuj ten kanał","probe_msg":"Test kanału z pulpitu","sc_why":"Dlaczego","sc_yes":"Obowiązuje teraz","sc_no":"Teraz nie obowiązuje","sc_manual_why":"Scenariusz ręczny: stosowany ręcznie","sc_no_cond":"Brak warunków","sc_off_sw":"Wyłączony","sc_not_eval":"nie sprawdzono","sc_now":"teraz","sc_diff_btn_on":"Co się zmieni, jeśli obowiązuje","sc_diff_btn_off":"Co się zmieni bez niego","sc_diff_on":"Gdyby obowiązywał, dla średniego powiadomienia teraz:","sc_diff_off":"Bez niego, dla średniego powiadomienia teraz:","sc_diff_add":"wysłałby też","sc_diff_rem":"już by nie wysłał","sc_diff_none":"bez różnicy","c_state":"{e} to {s}","c_template":"warunek szablonu","c_time":"czas","c_after":"po","c_before":"przed","c_numeric":"{e}","c_above":"powyżej","c_below":"poniżej","c_and":"wszystkie z tych","c_or":"co najmniej jeden z tych","c_not":"żaden z tych","c_or_join":" lub ","sim_hint_dry":"Własna odpowiedź SuperNotify (próba, nic nie jest wysyłane): powiadomienie teraz, z priorytetem i tylko scenariuszami wybranymi powyżej.","sim_msg":"Test symulatora","sim_prio":"Priorytet","sa_snooze":"{what} wstrzymane na {len}.","sa_silence":"{what} wyciszone do odwołania.","sa_resume":"{what} znów włączone.","sa_resume_one":"Koniec pauzy: {x}.","sa_resume_all":"Powiadomienia znów włączone.","sa_w_nc":"Niekrytyczne powiadomienia","sa_w_all":"Wszystkie powiadomienia","sa_w_ch":"Kanał {x}","sa_w_pr":"Powiadomienia o priorytecie {x}","sa_w_mine":"Twoje powiadomienia","sa_for":"dla {x}","sa_min":"{n} minut","sa_hour":"jedną godzinę","sa_hours":"{n} godz.","occ_title":"Kto jest w domu","occ_home_l":"W domu","occ_ALL_HOME":"Wszyscy w domu","occ_ALL_AWAY":"Wszyscy poza domem","occ_LONE_HOME":"Tylko jedna osoba w domu","occ_MULTI_HOME":"Kilka osób w domu","occ_UNDEFINED_OCCUPANTS":"Nikt nie jest śledzony","h_repairs":"naprawy SuperNotify","h_repairs_1":"naprawa SuperNotify","det_more":"Wszystkie atrybuty","det_yes":"tak","det_no":"nie","det_action":"Akcja","det_target":"Stałe cele","det_target_req":"Wymaga celu","det_target_use":"Cele używają","det_inclusion":"Używany, gdy","det_prio":"Priorytety","det_occ":"Kto musi być w domu","det_transport":"Transport","det_data":"Dane","det_debug":"Debug","det_err_last":"Ostatni błąd","det_err_in":"W","det_err_n":"Błędy od uruchomienia","det_select":"Wybór","adv_html":"Tekst do e-maila (HTML)","adv_clip":"Klip wideo z adresu URL","adv_actions":"Przyciski w powiadomieniu","adv_act_id":"id akcji","adv_act_title":"tekst przycisku","adv_act_add":"+ przycisk","adv_groups":"Grupy przycisków (przecinek)","adv_dc":"Ustawienia kanałów dla tego powiadomienia","adv_dc_ph":"klucz: wartość, jedno na linię","adv_dc_add":"+ kanał","snz_active":"Teraz wstrzymane","snz_resume":"Wznów","snz_resume_all":"Wznów wszystko","snz_until_resumed":"do wznowienia","snz_done":"Wstrzymano","snz_resumed":"Wznowiono","no_notif":"brak powiadomień","st_title":"Użycie","st_days_short":"d","st_total":"Powiadomienia","st_avg":"dziennie","st_today":"Dzisiaj","st_vs_avg":"vs. średnia","st_peak_hour":"Godzina szczytu","st_top_channel":"Główny kanał","st_errors":"Błędy kanałów","st_of_sends":"wysyłek kanałów","st_daily":"Dziennie","st_hourly":"Według godziny","st_weekday":"Według dnia tygodnia","st_channels":"Kanały — najczęściej używane","st_priority":"Priorytet","st_period":"Pora dnia","st_insights":"Wnioski","st_no_data":"Brak historii — dane pojawią się po pierwszych powiadomieniach.","st_loading":"ładowanie…","st_installed":"zainstalowana","st_latest":"najnowsza","st_uptodate":"aktualna","st_update":"dostępna aktualizacja","st_restart":"wymagany restart","st_logged":"zapisane","st_from_archive":"z archiwum SuperNotify","st_archive_err":"archiwum odczytane częściowo","st_wd":["Pn","Wt","Śr","Cz","Pt","So","Nd"],"st_i_share":"{p}% wszystkich wysyłek kanałów idzie przez {c}.","st_i_peak":"Najbardziej ruchliwa godzina to {h}:00 ({n} powiadomień w {d} dni).","st_i_night":"{p}% powiadomień przychodzi między 23:00 a 07:00 — rozważ scenariusz „Nie przeszkadzać”, jeśli to niepożądane.","st_i_night_ok":"Tylko {p}% powiadomień przychodzi w nocy (23–07): godziny ciszy działają.","st_i_weekend":"W weekendy jest {p}% {dir} powiadomień niż w dni robocze.","st_i_errors":"{n} błędów kanałów w {d} dni, głównie na {c}.","st_i_noerr":"Brak błędów kanałów w ostatnich {d} dniach.","st_i_prio":"{p}% powiadomień ma priorytet {prio}.","st_i_trend":"Ostatnie 7 dni: {n}/dzień, {dir} o {p}% względem 7 poprzednich.","st_more":"więcej","st_less":"mniej","st_up":"wzrost","st_down":"spadek","snz_go_all":"Wycisz wszystko, także krytyczne","snz_go_forever":"Wstrzymaj aż wznowię","snz_confirm":"Dotknij ponownie, aby potwierdzić","snz_warn_all":"Alarmy i alerty krytyczne też do nikogo nie dotrą.","snz_warn_all_me":"Alarmy i alerty krytyczne też do ciebie nie dotrą.","snz_warn_forever":"Ta pauza nie skończy się sama: wznów ją, gdy skończysz.","alert_all":"Wszystko wyciszone, także alerty krytyczne","alert_forever":"Powiadomienia wstrzymane bez końca","sn_down":"SuperNotify nie odpowiada: pauzy i ostatnie powiadomienie mogą być nieaktualne.","sn_retry":"Spróbuj ponownie","err_generic":"Nie udało się.","err_perm":"Ten użytkownik nie może tego zrobić: poproś administratora.","err_missing":"SuperNotify jest niedostępny: sprawdź, czy jest zainstalowany i załadowany.","err_timeout":"Home Assistant nie odpowiedział: sprawdź połączenie i spróbuj ponownie.","err_announce":"Nie udało się ogłosić na {x}.","err_toggle":"Nie udało się zmienić: {x}.","st_notif":"Powiadomienia","st_normal":"normalne","st_unreach":"mogą nie docierać","hd_ok":"Powiadomienia docierają","hd_down":"Powiadomienia mogą nie docierać","hd_down_why":"System powiadomień nie odpowiada","hd_all":"Wszystko jest wyciszone","hd_all_sub":"Także alerty krytyczne","hd_paused":"Powiadomienia są wstrzymane","hd_paused_sub":"Alerty krytyczne nadal docierają","hd_dnd":"Nie przeszkadzać jest włączone","hd_quiet":"Powiadomienia są ciche","st_all":"wszystkie wyciszone","st_quiet":"ciche","st_paused":"wstrzymane","st_part_1":"normalne · 1 pauza","st_part":"normalne · pauzy: {n}","st_dnd":"nie przeszkadzać","adm_only":"tylko dla administratorów","adm_archive":"SuperNotify pokazuje archiwum tylko administratorom: zapytaj jednego z nich, co, kiedy i dlaczego zostało wysłane.","adm_tools":"Czyszczenie archiwum i zdjęć, konfiguracja i ostatnie powiadomienie: tylko dla administratorów.","adm_stats":"Kanały, błędy, priorytet i pora dnia pochodzą z archiwum: tylko dla administratorów.","adm_fail":"nieudane kanały: tylko dla administratorów","st_from_counters":"z licznika SuperNotify","vau_title":"Zobacz karty jako użytkownik","vau_hint":"Tylko w tej przeglądarce: dla innych nic się nie zmienia.","vau_on":"Zobacz jako użytkownik","vau_off":"Wróć do administratora","vau_chip":"Oglądasz karty jako użytkownik"},"SN_ARCH_STRINGS":{"search":"Szukaj w tytule lub wiadomości…","f_all":"Wszystkie","f_today":"Dzisiaj","f_whisper":"Szeptane","wh":"szeptem","said":"Alexa powiedziała","said_by":"{ch} powiedział","none":"żadne powiadomienie nie pasuje","loading":"czytanie archiwum…","recent":"ostatnie powiadomienia","read_at":"odczytano o","today":"Dzisiaj","yesterday":"Wczoraj","failed":"nieudane","missed":"nieodebrane","reasons":{"doppione":"duplikat","nessun target":"brak celu","errore":"błąd","condizione":"warunek","scenario":"scenariusz","presenza":"obecność","priorita":"priorytet","spento":"wył.","pausa":"drzemka","transport spento":"transport wył.","nessuna azione":"brak akcji","dati non validi":"nieprawidłowe dane","sconosciuto":"nieznany"},"f_appliance":"AGD","ap_scope":"wśród ostatnich {n} odczytanych w całości – starsze nie są rozpoznawane"},"SN_WHY_STRINGS":{"pick":"Wybierz powiadomienie, aby zobaczyć, dlaczego trafiło tam, gdzie trafiło.","loading":"ładowanie…","none":"brak powiadomienia","gone":"tego powiadomienia nie ma już w archiwum","priority":"priorytet","dupe":"duplikat","outcomes":{"success":"dostarczone","partial_delivery":"częściowo dostarczone","dupe":"duplikat","failed":"nieudane","error":"nieudane","fallback_delivery":"dostarczone przez kanał zapasowy","no_delivery":"niedostarczone"},"step_call":"Wywołanie","step_scen":"Scenariusze","step_people":"Osoby","step_ch":"Kanały","call_auto":"nie wskazano kanału: zwykłe kierowanie","call_named":"wskazane w wywołaniu:","call_debug":"z debugiem","nobody":"nikogo nie ma w domu","ch_sent":"wysłane","ch_problems":"do sprawdzenia","ch_skipped":"pominięte","pb_failed":"nieudane","pb_missed":"żądane, ale nie wysłane","grp_skipped":"pominięte przez regułę: normalne","grp_not":"niezaangażowane","trace_title":"Pełny ślad wyboru","fix":{"NO_TARGET":"Żaden odbiorca nie ma adresu dla tego kanału: dodaj go odbiorcy, nadaj kanałowi stałe cele albo pomiń go w tym wywołaniu.","ERROR":"Integracja stojąca za tym kanałem odpowiedziała błędem: sprawdź jej wpis w logu.","NO_ACTION":"Kanał nie ma akcji do wywołania: ustaw `action:` w dostarczeniu.","INVALID_ACTION_DATA":"Dane przekazane do akcji zostały odrzucone: sprawdź `data:` wywołania lub dostarczenia."},"no_scenarios":"żaden scenariusz nie obowiązuje","applied":"wymuszony przez wywołanie","required":"wymagany przez wywołanie","constrain":"ograniczony przez wywołanie do","home":"w domu","away":"poza domem","no_channels":"nie wybrano żadnego kanału","st_ok":"dostarczone","st_err":"nieudane","st_skip":"pominięte","calls":"wywołań","calls_1":"wywołanie","target_required":"wymagany cel:","started_by":"wybrany przez","scen_would_off":"wyłączony przez (uchylone)","src_default":"zawsze wł. (domyślnie)","src_scen":"scenariusz","src_call":"samo wywołanie","src_recipient":"odbiorca","r_off_by":"wyłączony przez","call_targets":"cele w wywołaniu","cats":{"entity_id":"encje","mobile_app_id":"urządzenia","person_id":"osoby","email":"e-mail","phone":"telefon","device_id":"urządzenia"},"r_call_off":"wykluczony przez wywołanie","r_scen_off":"wyłączony przez obowiązujący scenariusz","r_disabled":"wyłączony","r_transport_off":"jego transport jest wyłączony","r_only_scen":"startuje tylko, gdy włączy go scenariusz","r_only_fallback":"tylko zapasowy","r_only_explicit":"startuje tylko, gdy wskazany z nazwy","r_priority":"nie dla tego priorytetu","r_unknown":"nie do odtworzenia bez śladu","from_config":"Powody dla kanałów, które nie ruszyły, są odtwarzane z konfiguracji w jej OBECNYM stanie, nie takim, jaki był wtedy.","from_trace":"Powody pochodzą ze śladu wyboru zarchiwizowanego z powiadomieniem.","st_time":"trwało","st_slow":"najwolniejszy","st_rate":"kanałów się powiodło","ua_title":"Cele, których nie przyjął żaden kanał","ua_hint":"Były w wywołaniu, ale żaden wybrany kanał nie przyjmuje tego rodzaju celu.","un_title":"Nazwy, które nie istnieją","sent_by":"Wysłane przez","sent_auto":"automatyzacja","sent_script":"skrypt","sent_person":"","sent_unknown":"nadawca nieznany (brak automatyzacji lub osoby w kontekście)","no_trace":"Pełny ślad wyboru jest zapisywany tylko, gdy wywołanie notify ma debug: true, i archiwizowany, gdy diagnostyka archiwum go uwzględnia.","reasons":{"NO_TARGET":"brak użytecznego celu","DUPE":"duplikat niedawnego powiadomienia","PRIORITY":"nie dla tego priorytetu","SNOOZE":"drzemka","SNOOZED":"drzemka","DELIVERY_CONDITION":"warunek dostarczenia niespełniony","OCCUPANCY":"reguła obecności","ERROR":"błąd","DELIVERY_DISABLED":"wyłączony","SCENARIO":"scenariusz","TRANSPORT_DISABLED":"jego transport jest wyłączony","NO_SCENARIO":"wymagany scenariusz nie obowiązuje","NO_ACTION":"brak akcji do wywołania","INVALID_ACTION_DATA":"nieprawidłowe dane akcji","UNKNOWN":"nieznany powód"}},"SN_TOOLS_STRINGS":{"maint":"Konserwacja","enq":"Zapytaj SuperNotify","refresh":"Opublikuj ponownie każdą encję","refresh_btn":"Odśwież","resume_btn":"Wznów","refreshed":"Encje opublikowane ponownie.","resume_all":"Wznów każdą pauzę","cleared_n":"pauz wznowionych","purge_arch":"Wyczyść archiwum","purge_media":"Wyczyść obrazy","older":"starsze niż","days":"dni","purge_btn":"Wyczyść","confirm":"Dotknij ponownie, aby potwierdzić","purged":"usunięte","remaining":"zostało","reset":"Cofnij zmiany wprowadzone ręcznie","reset_btn":"Resetuj","reset_none":"Nic do zresetowania: wszystko jest zgodne z konfiguracją.","reset_done":"Przywrócono konfigurację:","k_all":"wszystko","k_scenario":"scenariusze","k_delivery":"kanały","k_recipient":"osoby","k_transport":"transporty","q_config":"Konfiguracja","q_scen":"Scenariusze","q_active":"Aktywne scenariusze","q_by_scen":"Kanały według scenariusza","q_implicit":"Kanały domyślne","q_recipients":"Odbiorcy","q_occupancy":"Kto jest w domu","q_snoozes":"Pauzy","q_last":"Ostatnie powiadomienie","copy":"Kopiuj JSON","copied":"Skopiowano","close":"Zamknij","empty":"(puste)","err":"SuperNotify odpowiedział błędem:","settings":"Ustawienia integracji","running":"w toku…","more":"więcej"},"SN_FORM_LABELS":{"_common":"Wygląd i tekst","style":"Kolory","icons":"Ikony","show_version":"Pokaż wersję karty","intro":"Tekst wprowadzający na górze","title":"Tytuł","dnd_entity":"Przełącznik Nie przeszkadzać","quiet_entity":"Obliczony stan ciszy (opcjonalnie)","presence_entity":"Osoba na pasku stanu","archive_days":"Czyszczenie archiwum: starsze niż (dni)","media_days":"Czyszczenie obrazów: starsze niż (dni)","occupancy":"Kto jest w domu (z SuperNotify)","repairs":"Naprawy SuperNotify na liście stanu","snooze_announce":"Ogłaszaj pauzy na głos (kanał ogłoszeń)","snooze_via":"Pauzy idą przez","o_event":"zdarzenie przycisków push (admin)","o_voice":"komendy głosowe","snooze_minutes":"Długość drzemki (minuty)","snooze_panel":"Kafelek drzemki otwiera panel pauzy","announce_delivery":"Kanał do ogłoszeń","last_notification":"Pokaż ostatnie powiadomienie","last_channels":"Jeden chip na kanał w ostatnim powiadomieniu","repeat_entity":"Przycisk powtórzenia ostatniego (opcjonalnie)","tile_layout":"Kafelki","tile_columns":"Kolumny kafelków (puste = automatycznie)","update_entity":"Encja aktualizacji SuperNotify","cards_update_entity":"Encja aktualizacji kart","health":"Stan na górze","poll_seconds":"Odświeżaj co (sekundy)","group":"Grupuj według sposobu startu kanału","hide_defaults":"Ukryj automatyczne kanały DEFAULT_","limit":"Powiadomienia na liście","expand":"Rozwiń zwinięte części","max_height":"Maksymalna wysokość (CSS, np. 70vh)","trigger_entity":"Odśwież, gdy to się zmieni","dry_run":"Pokaż „Wypróbuj bez wysyłania”","dry_run_dupe_check":"Symuluj też wykrywanie duplikatów","days":"Domyślnie pokazywane dni","manifest_entity":"Czujnik z listą automatyzacji","o_supernotify":"SuperNotify","o_theme":"Motyw Home Assistant","o_mdi":"Ikony Home Assistant","o_emoji":"Emoji","o_row":"Ikona po lewej","o_stacked":"Wysokie, ikona na górze","o_auto":"Automatycznie"},"SN_NATIVE_STR":{"all_good":"Wszystko w porządku","paused":"Wstrzymane","resume":"Wznów","test":"Wyślij test","sure":"Dotknij ponownie, aby wysłać","sent":"Wysłane","last":"Ostatnie","none":"Brak powiadomień","ago":"temu","h":"godz.","err":"transportów z błędami","off":"kanałów wył."},"SN_STRATEGY_TITLES":{"home":"Główna","archive":"Archiwum","send":"Wyślij","setup":"Ustawienia","stats":"Statystyki","tools":"Narzędzia","title":"SuperNotify","appliances":"AGD"},"SN_APPL_STRINGS":{"title":"AGD","loading":"odczyt…","none":"Brak urządzeń: dodaj je w Appliance Autonotify (Ustawienia → Urządzenia i usługi).","st_run":"Pracuje","st_cleaning":"Sprząta","st_done":"Gotowe · do opróżnienia","st_done_other":"Gotowe","st_err":"Potrzebuje pomocy","m_switch_on":"Włącz gniazdko","done_switch_on":"Gniazdko włączone.","done_action":"Gotowe: {n}.","confirm_action":"Wykonać «{n}»?","open_entity":"Otwórz, aby zmienić","chip_notifs":"Powiadomienia","chip_device":"Urządzenie","not_found":"Brak urządzenia o nazwie «{n}».","last7":"Ostatnie 7 dni","col_day":"Dzień","col_cycles":"Cykle","col_time":"Czas","col_energy":"Zużycie","source_h":"Źródło","manual_src":"dodane ręcznie: pracuje powyżej {w}","tab_info":"Przegląd","tab_stats":"Zużycie i cykle","tab_cleans":"Sprzątania","tab_prints":"Wydruki","last_run":"Ostatni cykl","avg_run":"Średnio","reminders_h":"Powiadomienia","plug":"Gniazdko","plug_on":"włączone","plug_off":"wyłączone","error_h":"Błąd","open_device":"Urządzenie w Home Assistant","prints":"wydruki","print1":"wydruk","per_print":"Każdy wydruk w tym miesiącu","last_prints":"Ostatnie wydruki","no_print_month":"W tym miesiącu jeszcze bez wydruku","no_print":"Jeszcze bez wydruku","col_fil":"Filament","failed":"nieudany","per_run":"Każdy cykl w tym miesiącu","dev_hist":"Każdy pochodzi z historii Home Assistant (ostatnie {n} dni); godziny z licznika urządzenia, jeśli go ma.","cleans":"sprzątania","clean1":"sprzątanie","per_clean":"Każde sprzątanie w tym miesiącu","avg_clean":"średnio {d}","col_area":"Powierzchnia","last_cleans":"Ostatnie sprzątania","no_clean_month":"W tym miesiącu jeszcze bez sprzątania","no_clean":"Jeszcze bez sprzątania","vac_hist":"Sumy pochodzą z liczników robota, pojedyncze sprzątania z historii Home Assistant (ostatnie {n} dni).","st_paused":"Wstrzymane","st_returning":"Wraca do stacji","st_charging":"Ładuje się","st_docked_w":"W stacji","st_idle":"Bezczynne","st_off":"Wyłączone","stopped":"Bezczynne","yesterday":"wczoraj","u_min":"min","u_h":"godz.","start":"Start","so_far":"dotąd","no_cycle":"Jeszcze bez cyklu","last_cycle":"Ostatni cykl {d}","ended_at":"Skończone o {t}","reminders":"+{n} przypomnień do {t}","reminder1":"+1 przypomnienie o {t}","end_est":"Przewidywany koniec","left":"zostało {d}","almost":"zaraz skończy","est_from_avg":"szacunek z podobnych cykli","running_for":"Pracuje od {d}","btn_empty":"Opróżnione","btn_seen":"Zrobione","btn_resume":"Wznów sprzątanie","m_switch_off":"Wyłącz gniazdko","m_remind":"Przypomnij później","details":"Szczegóły","settings":"Ustawienia","more":"Więcej","details_link":"Szczegóły, zużycie i cykle","done_empty":"Zrobione: przypomnienia ustają.","done_remind":"Przypomni później.","done_switch":"Gniazdko wyłączone.","done_resume":"Sprzątanie wznowione.","err":"Błąd","new_dev":"Nowe urządzenia: {n}","new_dev1":"1 nowe urządzenie","battery":"Bateria","consumable":"{n}: {p}%","maint_in":"pozostało cykli: {c}","maint_next":"przy następnym cyklu","maint_due":"do zrobienia","maint_of":"{d} z {e}","maint_done":"Zrobione","confirm_maint":"Oznaczyć «{n}» jako zrobione? Liczenie zacznie się od nowa.","conn_lost":"utracono połączenie: ostatni znany stan","cons_h":"Materiały eksploatacyjne","commands":"Polecenia","tap_again":"Dotknij ponownie, aby potwierdzić","empty_since":"Do opróżnienia od","done_since":"Zakończono","avg_cycle":"Średni cykl","maint_tab":"Konserwacja","tab_stats_short":"Zużycie","read_failed":"Nie udało się odczytać historii ({e}); ponowię za chwilę.","retry":"Ponów","see_chart":"Pokaż wykres","back":"Wstecz","avg_line":"średnio {v}","tap_bar":"Dotknij słupka, aby zobaczyć cykl","k_station":"Stacja","off_since":"Wyłączone od","close":"Zamknij","power_now":"teraz","p_today":"Dziś","p_week":"Tydzień","p_month":"Miesiąc","p_year":"Rok","cycles":"cykli","cycle1":"cykl","per_cycle":"Zużycie na cykl w tym miesiącu","short":"Krótkie","long":"Długie","anomalous":"Nietypowe","avg":"śr. {d}, {k}","last_cycles":"Ostatnie cykle","col_start":"Start","col_dur":"Czas","col_cost":"Koszt","no_cycle_month":"W tym miesiącu jeszcze bez cyklu","coarse":"Cykle sprzed ponad 10 dni liczone są co godzinę.","open_notifs":"Powiadomienia urządzenia","no_power":"Nie znaleziono czujnika mocy: podaj go jako `power_entity` w `appliances:`.","no_power_vac":"Robot sprzątający nie ma czujnika mocy: zużycie i cykle nie są liczone."}},"pt":{"SN_STRINGS":{"presence":"Presença","time_band":"Faixa horária","quiet":"Silêncio","act_scen":"Cenários ativos","on":"ligado","off":"desligado","active":"ativo","dnd":"Não incomodar","tap_silence":"toque para silenciar","snooze":"Pausa","min":"min","pause_nc":"pausar não críticas","snoozed":"Em pausa","until":"até","tap_clear":"toque para limpar","announce":"Anunciar","intercom":"intercomunicador","announce_ph":"Anunciar em todos os altifalantes…","send":"Enviar","announced":"Anunciado","cleared":"Pausas removidas","snoozed_for":"Notificações não críticas em pausa durante","sent":"Enviadas","yesterday":"ontem","deliveries":"Entregas","last_notif":"Última notificação","transports":"Transportes","delivered":"entregue","failed":"falhou","channels":"canais","none":"nenhum","no_transports":"nenhuma entidade de transporte encontrada","tr_used":"usado por","tr_unused":"nenhum canal o usa","start":"início","volume":"volume","now":"agora","crosses":"passa a meia-noite","no_voice":"sem voz","mute_hint":"Uma faixa a <b>0%</b> não envia <b>nenhum anúncio por voz</b> (Alexa e TTS desligados, push e painel continuam a ser entregues). Os alertas críticos e de prioridade alta falam sempre.","enabled":"ativado","grp_auto":"Arrancam sozinhos","grp_named":"Só quando indicados na chamada","grp_scen":"Só com um cenário","grp_fallback":"Reserva, quando os outros falham","ch_title":"Canais","ch_count":"{on} de {tot} ligados","off_manual":"desligado","paused_by":"em pausa agora por","on_by":"ligado agora através de","fixed_targets":"destinos fixos","no_deliveries":"nenhuma entidade de entrega encontrada","home":"em casa","away":"fora","devices":"dispositivos","devices_1":"dispositivo","rc_test":"Enviar um teste","rc_test_confirm":"Toque de novo para enviar","rc_test_sent":"Teste enviado","rc_test_title":"Teste SuperNotify","rc_test_msg":"Mensagem de teste do painel,","overrides":"substituições de entrega","overrides_1":"substituição de entrega","no_contact":"sem contactos","no_recipients":"nenhuma entidade de destinatário encontrada","details":"Detalhes","h_update":"atualização disponível:","h_restart":"reinicie o Home Assistant para concluir a atualização","h_uptodate":"atualizado","h_transport_err":"transportes com erros","h_channels_off":"canais desligados","h_all_good":"Tudo bem","h_failures":"falhas","h_failures_1":"falha","h_transport_err_1":"transporte com erros","h_channels_off_1":"canal desligado","channels_1":"canal","band_early_morning":"Madrugada","band_morning":"Manhã","band_afternoon":"Tarde","band_evening":"Fim de tarde","band_night":"Noite","band_late_night":"Noite avançada","h_look_1":"1 coisa a verificar","h_look_n":"{n} coisas a verificar","h_rest_ok":"todo o resto funciona","h_ch_on":"{on} de {tot} canais ligados","h_open":"Abrir","ln_delivered":"entregue","ln_failed":"falhou","ln_why":"Porquê","tgt_loading":"a carregar o seletor…","bands_empty_t":"Ainda sem faixas horárias","bands_empty":"Adicione uma faixa por cada parte do dia: um input_datetime para o início e um input_number para o volume da voz.","active_now":"ativo agora","disabled":"desativado","other":"Outros","manual":"manual","apply_now":"aplicar agora","applied":"Aplicado","apply_off":"toque para deixar de aplicar","enabled_lbl":"ativado","reset_overrides":"Repor substituições","reset_done":"substituições repostas","transport_off":"transporte desligado","last_notified":"última notificação","never_notified":"nunca notificado","media":"multimédia","no_scenarios":"nenhuma entidade de cenário encontrada","sim_pick":"🎬 Cenários — toque para simular","sim_fire":"📤 Canais","sim_hint":"Dados reais do motor (serviços enquire). A filtragem de entregas por prioridade acontece no motor e não é simulada aqui. Desativado prevalece sobre ativado, como na combinação em execução.","sim_none":"nenhuma entrega seria acionada","sim_go":"Seria enviado","sim_stop":"Não seria enviado","sim_r_default":"arranca sozinho","sim_r_on":"ligado por","sim_r_off":"desligado por","sim_r_named":"só quando indicado na chamada","sim_r_scen":"só com um cenário que o ligue","sim_r_fallback":"reserva, quando os outros falham","sim_r_switched":"desligado","title":"Título","message":"Mensagem","priority":"Prioridade","channels_lbl":"Canais — nenhum escolhido = encaminhamento normal","camera_lbl":"Captura da câmara","preview":"Pré-visualização","no_title":"(sem título)","no_message":"(sem mensagem)","default_prio":"predefinida (média)","comp_hint":"Os canais escolhidos são enviados com delivery_selection: fixed (só esses são acionados). Crítica é mesmo crítica — sirenes incluídas.","critical_confirm":"Enviar uma notificação CRÍTICA? Sirenes e volume máximo incluídos.","sent_toast":"Enviado","write_or_pick":"Escreva uma mensagem, ou escolha uma câmara ou um canal","send_err":"Não enviado","dry_btn":"Experimentar sem enviar","dry_title":"Se o enviasse agora","dry_err":"A simulação falhou","dry_nobody":"nenhum destinatário, só destinos diretos","dry_none":"Nenhum canal selecionado","dry_scen":"Cenários ativos","dry_raw":"Resposta em bruto","dry_prio":"Prioridade","dry_would_n":"canais enviariam","dry_nothing":"Nada seria enviado","dry_dupe":"Duplicado de uma notificação recente: seria descartada","dry_no_dupe":"Verificação de duplicados não simulada, por isso o Enviar real logo a seguir não é bloqueado.","dry_home":"Casa","dry_empty":"O SuperNotify não deu resposta: é a 2.12 ou posterior?","prio_minimum":"Mínima","prio_low":"Baixa","prio_medium":"Média","prio_high":"Alta","prio_critical":"Crítica","target_lbl":"Destino — pessoas, dispositivos, áreas, pisos, etiquetas","custom_target_lbl":"Destinos personalizados (e-mail, IDs do Telegram, …) — separados por vírgulas","adv_title":"Opções avançadas","adv_spoken":"Mensagem falada (Alexa, TTS)","adv_spoken_ph":"o que os altifalantes dizem, se for diferente do texto","adv_apply":"Aplicar estes cenários","adv_require":"Enviar só se estes cenários estiverem ativos","adv_constrain":"Considerar só estes cenários","adv_snapshot":"Imagem a partir de um URL","adv_debug":"Depuração: registar o rastreio completo da seleção (mostrado pelo cartão Porquê)","custom_target_ph":"ex. user@example.com, 123456789","native_target_tag":"🎯 área/piso/etiqueta nativos","target_warn":"⚠️ Áreas, pisos e etiquetas só são resolvidos por notify_entity, alexa_devices, html5, ntfy, kodi, media_player, tts e chime. Com qualquer outro canal — ou com o encaminhamento predefinido quando nenhum canal é escolhido acima — a notificação pode ficar silenciosamente sem destino. Escolha um canal compatível, ou adicione diretamente uma pessoa/dispositivo.","aut_search":"Pesquisar automações…","aut_all":"Todas","aut_none":"Sem resultados","aut_err":"Lista de automações não encontrada — configure o sensor descrito na documentação do cartão (tools/genera_vista_automazioni.py)","aut_updated":"lista atualizada","aut_count":"automações","aut_count_1":"automação","never":"nunca","ago_now":"agora","ago_min":"min atrás","ago_h":"h atrás","ago_d":"d atrás","aut_disabled_only":"Só desativadas","grp_active":"ativos","repeat":"Repetir","skipped_n":"ignorados","left":"restantes","missed_n":"perdidos","snz_all":"tudo","snz_nc":"não críticas","snz_prio":"prioridade","snz_transport":"transporte","snz_for":"durante","snz_choose":"escolha o quê e por quanto tempo","snz_title":"Pausar notificações","snz_what":"O quê","snz_nc_l":"Não críticas","snz_all_l":"Tudo","snz_ch":"Um canal","snz_pr":"Uma prioridade","snz_who":"Para quem","snz_everyone":"Todos","snz_me":"Só eu","snz_len":"Quanto tempo","snz_forever":"Até eu retomar","snz_go":"Pausar","snz_close":"Fechar","rs_hand":"à mão","rs_voice":"por voz","rs_assist":"pelo assistente","snz_voice_info":"As suas pausas passam pelos comandos de voz do SuperNotify: são só suas.","snz_voice_off":"Os comandos de voz do SuperNotify estão desligados: ative-os nas opções da integração.","snz_resume_mine":"Retomar as minhas","go_open":"Mostrar","dl_probe":"Experimentar este canal","probe_msg":"Teste de canal a partir do painel","sc_why":"Porquê","sc_yes":"Aplica-se agora","sc_no":"Não se aplica agora","sc_manual_why":"Cenário manual: aplicado à mão","sc_no_cond":"Sem condições","sc_off_sw":"Desligado","sc_not_eval":"não verificado","sc_now":"agora","sc_diff_btn_on":"O que muda se se aplicar","sc_diff_btn_off":"O que muda sem ele","sc_diff_on":"Se se aplicasse, para uma notificação média agora:","sc_diff_off":"Sem ele, para uma notificação média agora:","sc_diff_add":"também enviaria","sc_diff_rem":"deixaria de enviar","sc_diff_none":"sem diferença","c_state":"{e} está {s}","c_template":"condição de modelo","c_time":"hora","c_after":"depois de","c_before":"antes de","c_numeric":"{e}","c_above":"acima de","c_below":"abaixo de","c_and":"todas estas","c_or":"pelo menos uma destas","c_not":"nenhuma destas","c_or_join":" ou ","sim_hint_dry":"A resposta do próprio SuperNotify (simulação, nada é enviado): uma notificação agora, com a prioridade e só os cenários escolhidos acima.","sim_msg":"Teste do simulador","sim_prio":"Prioridade","sa_snooze":"{what} em pausa durante {len}.","sa_silence":"{what} silenciadas até nova ordem.","sa_resume":"{what} reativadas.","sa_resume_one":"Pausa terminada: {x}.","sa_resume_all":"Notificações reativadas.","sa_w_nc":"Notificações não críticas","sa_w_all":"Todas as notificações","sa_w_ch":"Canal {x}","sa_w_pr":"Notificações de prioridade {x}","sa_w_mine":"As suas notificações","sa_for":"para {x}","sa_min":"{n} minutos","sa_hour":"uma hora","sa_hours":"{n} horas","occ_title":"Quem está em casa","occ_home_l":"Em casa","occ_ALL_HOME":"Todos em casa","occ_ALL_AWAY":"Todos fora","occ_LONE_HOME":"Só um em casa","occ_MULTI_HOME":"Alguns em casa","occ_UNDEFINED_OCCUPANTS":"Ninguém monitorizado","h_repairs":"reparações do SuperNotify","h_repairs_1":"reparação do SuperNotify","det_more":"Todos os atributos","det_yes":"sim","det_no":"não","det_action":"Ação","det_target":"Destinos fixos","det_target_req":"Requer um destino","det_target_use":"Os destinos usam","det_inclusion":"Usado quando","det_prio":"Prioridades","det_occ":"Quem tem de estar em casa","det_transport":"Transporte","det_data":"Dados","det_debug":"Depuração","det_err_last":"Último erro","det_err_in":"Em","det_err_n":"Erros desde o arranque","det_select":"Seleção","adv_html":"Texto para e-mail (HTML)","adv_clip":"Clipe de vídeo a partir de um URL","adv_actions":"Botões na notificação","adv_act_id":"id da ação","adv_act_title":"texto do botão","adv_act_add":"+ botão","adv_groups":"Grupos de botões (vírgula)","adv_dc":"Definições do canal para esta notificação","adv_dc_ph":"chave: valor, um por linha","adv_dc_add":"+ canal","snz_active":"Em pausa agora","snz_resume":"Retomar","snz_resume_all":"Retomar tudo","snz_until_resumed":"até retomar","snz_done":"Em pausa","snz_resumed":"Retomado","no_notif":"ainda sem notificações","st_title":"Utilização","st_days_short":"d","st_total":"Notificações","st_avg":"por dia","st_today":"Hoje","st_vs_avg":"vs. média","st_peak_hour":"Hora de pico","st_top_channel":"Canal mais usado","st_errors":"Erros de canal","st_of_sends":"dos envios por canal","st_daily":"Por dia","st_hourly":"Por hora do dia","st_weekday":"Por dia da semana","st_channels":"Canais — mais usados","st_priority":"Prioridade","st_period":"Período do dia","st_insights":"Observações","st_no_data":"Ainda sem histórico — os dados aparecem após as primeiras notificações.","st_loading":"a carregar…","st_installed":"instalada","st_latest":"mais recente","st_uptodate":"atualizado","st_update":"atualização disponível","st_restart":"reinício necessário","st_logged":"registadas","st_from_archive":"do arquivo do SuperNotify","st_archive_err":"arquivo lido em parte","st_wd":["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"],"st_i_share":"{p}% de todos os envios por canal passam por {c}.","st_i_peak":"A hora mais movimentada é às {h}:00 ({n} notificações em {d} dias).","st_i_night":"{p}% das notificações chegam entre as 23:00 e as 07:00 — considere um cenário Não incomodar se não as quiser.","st_i_night_ok":"Apenas {p}% das notificações chegam à noite (23–07): as horas de silêncio estão a funcionar.","st_i_weekend":"Os dias de fim de semana têm {p}% {dir} notificações do que os dias úteis.","st_i_errors":"{n} erros de canal em {d} dias, sobretudo em {c}.","st_i_noerr":"Nenhum erro de canal nos últimos {d} dias.","st_i_prio":"{p}% das notificações têm prioridade {prio}.","st_i_trend":"Últimos 7 dias: {n}/dia, {dir} {p}% face aos 7 anteriores.","st_more":"mais","st_less":"menos","st_up":"subida de","st_down":"descida de","snz_go_all":"Silenciar tudo, incluindo críticos","snz_go_forever":"Pausar até eu retomar","snz_confirm":"Toque novamente para confirmar","snz_warn_all":"Alarmes e alertas críticos também não chegarão a ninguém.","snz_warn_all_me":"Alarmes e alertas críticos também não lhe chegarão.","snz_warn_forever":"Esta pausa não termina sozinha: retome quando terminar.","alert_all":"Tudo silenciado, incluindo alertas críticos","alert_forever":"Notificações em pausa sem fim","sn_down":"O SuperNotify não responde: as pausas e a última notificação podem estar desatualizadas.","sn_retry":"Tentar novamente","err_generic":"Não funcionou.","err_perm":"Este utilizador não pode fazer isto: peça a um administrador.","err_missing":"O SuperNotify não está disponível: verifique se está instalado e carregado.","err_timeout":"O Home Assistant não respondeu: verifique a ligação e tente novamente.","err_announce":"Não foi possível anunciar em {x}.","err_toggle":"Não foi possível alterar {x}.","st_notif":"Notificações","st_normal":"normais","st_unreach":"podem não chegar","hd_ok":"As notificações estão a chegar","hd_down":"As notificações podem não chegar","hd_down_why":"O sistema de notificações não responde","hd_all":"Tudo está silenciado","hd_all_sub":"Também os alertas críticos","hd_paused":"As notificações estão em pausa","hd_paused_sub":"Os alertas críticos continuam a chegar","hd_dnd":"Não incomodar está ativo","hd_quiet":"As notificações estão silenciosas","st_all":"todas silenciadas","st_quiet":"silenciosas","st_paused":"em pausa","st_part_1":"normais · 1 pausa","st_part":"normais · {n} pausas","st_dnd":"não incomodar","adm_only":"só para administradores","adm_archive":"O SuperNotify reserva o arquivo aos administradores: pergunte a um deles o que foi enviado, quando e porquê.","adm_tools":"Limpeza do arquivo e das fotos, a configuração e a última notificação: só para administradores.","adm_stats":"Canais, erros, prioridade e período do dia vêm do arquivo: só para administradores.","adm_fail":"canais com falha: só para administradores","st_from_counters":"do contador do SuperNotify","vau_title":"Ver os cartões como um utilizador","vau_hint":"Só neste navegador: para os outros nada muda.","vau_on":"Ver como utilizador","vau_off":"Voltar a administrador","vau_chip":"Está a ver os cartões como um utilizador"},"SN_ARCH_STRINGS":{"search":"Pesquisar título ou mensagem…","f_all":"Todas","f_today":"Hoje","f_whisper":"Sussurradas","wh":"sussurrada","said":"A Alexa disse","said_by":"{ch} disse","none":"nenhuma notificação corresponde","loading":"a ler o arquivo…","recent":"últimas notificações","read_at":"lido às","today":"Hoje","yesterday":"Ontem","failed":"falhou","missed":"perdido","reasons":{"doppione":"duplicado","nessun target":"sem destino","errore":"erro","condizione":"condição","scenario":"cenário","presenza":"presença","priorita":"prioridade","spento":"desligado","pausa":"em pausa","transport spento":"transporte desligado","nessuna azione":"sem ação","dati non validi":"dados inválidos","sconosciuto":"desconhecido"},"f_appliance":"Eletrodomésticos","ap_scope":"entre as últimas {n} lidas por completo: as mais antigas não são reconhecidas"},"SN_WHY_STRINGS":{"pick":"Escolha uma notificação para ver porque foi para onde foi.","loading":"a carregar…","none":"nenhuma notificação","gone":"esta notificação já não está no arquivo","priority":"prioridade","dupe":"duplicado","outcomes":{"success":"entregue","partial_delivery":"entregue em parte","dupe":"duplicado","failed":"falhou","error":"falhou","fallback_delivery":"entregue pelo canal de reserva","no_delivery":"não entregue"},"step_call":"Chamada","step_scen":"Cenários","step_people":"Pessoas","step_ch":"Canais","call_auto":"nenhum canal indicado: encaminhamento normal","call_named":"indicados na chamada:","call_debug":"com depuração","nobody":"ninguém em casa","ch_sent":"enviados","ch_problems":"a verificar","ch_skipped":"ignorados","pb_failed":"falhou","pb_missed":"pedido mas não enviado","grp_skipped":"ignorados por uma regra: normal","grp_not":"não envolvidos","trace_title":"Rastreio completo da seleção","fix":{"NO_TARGET":"Nenhum destinatário tem um endereço para este canal: adicione um a um destinatário, dê ao canal destinos fixos ou deixe-o fora desta chamada.","ERROR":"A integração por trás deste canal respondeu com um erro: verifique a respetiva entrada no registo.","NO_ACTION":"O canal não tem nenhuma ação a chamar: defina `action:` na entrega.","INVALID_ACTION_DATA":"Os dados passados à ação foram rejeitados: verifique o `data:` da chamada ou da entrega."},"no_scenarios":"nenhum cenário em vigor","applied":"forçado pela chamada","required":"exigido pela chamada","constrain":"limitado pela chamada a","home":"em casa","away":"fora","no_channels":"nenhum canal foi selecionado","st_ok":"entregue","st_err":"falhou","st_skip":"ignorado","calls":"chamadas","calls_1":"chamada","target_required":"destino exigido:","started_by":"selecionado por","scen_would_off":"desligado por (anulado)","src_default":"sempre ligado (predefinição)","src_scen":"cenário","src_call":"a própria chamada","src_recipient":"destinatário","r_off_by":"desligado por","call_targets":"destinos na chamada","cats":{"entity_id":"entidades","mobile_app_id":"dispositivos","person_id":"pessoas","email":"e-mail","phone":"telefone","device_id":"dispositivos"},"r_call_off":"excluído pela chamada","r_scen_off":"desligado por um cenário em vigor","r_disabled":"desligado","r_transport_off":"o seu transporte está desligado","r_only_scen":"só arranca quando um cenário o liga","r_only_fallback":"apenas reserva","r_only_explicit":"só arranca quando pedido pelo nome","r_priority":"não para esta prioridade","r_unknown":"não reconstituível sem o rastreio","from_config":"Os motivos dos canais que não arrancaram são reconstituídos a partir da configuração ATUAL, não da que existia na altura.","from_trace":"Os motivos vêm do rastreio da seleção arquivado com a notificação.","st_time":"demorou","st_slow":"mais lento","st_rate":"dos canais tiveram êxito","ua_title":"Destinos que nenhum canal aceitou","ua_hint":"Estavam na chamada, mas nenhum canal selecionado aceita este tipo de destino.","un_title":"Nomes que não existem","sent_by":"Enviado por","sent_auto":"automação","sent_script":"script","sent_person":"","sent_unknown":"remetente desconhecido (nenhuma automação ou pessoa no seu contexto)","no_trace":"O rastreio completo da seleção só é registado quando a chamada notify tem debug: true, e arquivado quando os diagnósticos do arquivo o incluem.","reasons":{"NO_TARGET":"sem destino utilizável","DUPE":"duplicado de uma notificação recente","PRIORITY":"não para esta prioridade","SNOOZE":"em pausa","SNOOZED":"em pausa","DELIVERY_CONDITION":"condição da entrega falsa","OCCUPANCY":"regra de presença","ERROR":"erro","DELIVERY_DISABLED":"desligado","SCENARIO":"cenário","TRANSPORT_DISABLED":"o seu transporte está desligado","NO_SCENARIO":"um cenário exigido não está em vigor","NO_ACTION":"nenhuma ação a chamar","INVALID_ACTION_DATA":"dados da ação inválidos","UNKNOWN":"motivo desconhecido"}},"SN_TOOLS_STRINGS":{"maint":"Manutenção","enq":"Perguntar ao SuperNotify","refresh":"Publicar de novo todas as entidades","refresh_btn":"Atualizar","resume_btn":"Retomar","refreshed":"Entidades publicadas de novo.","resume_all":"Retomar todas as pausas","cleared_n":"pausas retomadas","purge_arch":"Limpar o arquivo","purge_media":"Limpar as imagens","older":"com mais de","days":"dias","purge_btn":"Limpar","confirm":"Toque de novo para confirmar","purged":"eliminados","remaining":"restantes","reset":"Desfazer as alterações feitas à mão","reset_btn":"Repor","reset_none":"Nada a repor: está tudo como configurado.","reset_done":"De volta à configuração:","k_all":"tudo","k_scenario":"cenários","k_delivery":"canais","k_recipient":"pessoas","k_transport":"transportes","q_config":"Configuração","q_scen":"Cenários","q_active":"Cenários ativos","q_by_scen":"Canais por cenário","q_implicit":"Canais predefinidos","q_recipients":"Destinatários","q_occupancy":"Quem está em casa","q_snoozes":"Pausas","q_last":"Última notificação","copy":"Copiar JSON","copied":"Copiado","close":"Fechar","empty":"(vazio)","err":"O SuperNotify respondeu com um erro:","settings":"Definições da integração","running":"a processar…","more":"mais"},"SN_FORM_LABELS":{"_common":"Aspeto e texto","style":"Cores","icons":"Ícones","show_version":"Mostrar a versão do cartão","intro":"Texto de introdução no topo","title":"Título","dnd_entity":"Interruptor Não incomodar","quiet_entity":"Estado de silêncio calculado (opcional)","presence_entity":"Pessoa para a barra de estado","archive_days":"Limpeza do arquivo: com mais de (dias)","media_days":"Limpeza das imagens: com mais de (dias)","occupancy":"Quem está em casa (do SuperNotify)","repairs":"Reparações do SuperNotify na lista de estado","snooze_announce":"Dizer as pausas em voz alta (canal de anúncios)","snooze_via":"As pausas passam por","o_event":"o evento dos botões push (admin)","o_voice":"os comandos de voz","snooze_minutes":"Duração da pausa (minutos)","snooze_panel":"O mosaico Pausa abre o painel de pausa","announce_delivery":"Canal para anúncios","last_notification":"Mostrar a última notificação","last_channels":"Um chip por canal na última notificação","repeat_entity":"Botão repetir a última (opcional)","tile_layout":"Mosaicos","tile_columns":"Colunas de mosaicos (vazio = automático)","update_entity":"Entidade de atualização do SuperNotify","cards_update_entity":"Entidade de atualização dos cartões","health":"Estado no topo","poll_seconds":"Atualizar a cada (segundos)","group":"Agrupar pela forma como um canal arranca","hide_defaults":"Ocultar canais automáticos DEFAULT_","limit":"Notificações na lista","expand":"Abrir as partes recolhidas","max_height":"Altura máxima (CSS, ex. 70vh)","trigger_entity":"Atualizar quando isto mudar","dry_run":"Mostrar \"Experimentar sem enviar\"","dry_run_dupe_check":"Simular também a verificação de duplicados","days":"Dias mostrados por predefinição","manifest_entity":"Sensor com a lista de automações","o_supernotify":"SuperNotify","o_theme":"Tema do Home Assistant","o_mdi":"Ícones do Home Assistant","o_emoji":"Emoji","o_row":"Ícone à esquerda","o_stacked":"Alto, ícone em cima","o_auto":"Automático"},"SN_NATIVE_STR":{"all_good":"Tudo bem","paused":"Em pausa","resume":"Retomar","test":"Enviar um teste","sure":"Toque de novo para enviar","sent":"Enviado","last":"Última","none":"Ainda sem notificações","ago":"atrás","h":"h","err":"transportes com erros","off":"canais desligados"},"SN_STRATEGY_TITLES":{"home":"Início","archive":"Arquivo","send":"Enviar","setup":"Configuração","stats":"Estatísticas","tools":"Ferramentas","title":"SuperNotify","appliances":"Eletrodomésticos"},"SN_APPL_STRINGS":{"title":"Eletrodomésticos","loading":"a ler…","none":"Sem eletrodomésticos: adicione um no Appliance Autonotify (Definições → Dispositivos e serviços).","st_run":"A funcionar","st_cleaning":"A limpar","st_done":"Terminado · por esvaziar","st_done_other":"Terminado","st_err":"Precisa de ajuda","m_switch_on":"Ligar tomada","done_switch_on":"Tomada ligada.","done_action":"Feito: {n}.","confirm_action":"Executar «{n}»?","open_entity":"Abrir para alterar","chip_notifs":"Notificações","chip_device":"Dispositivo","not_found":"Nenhum aparelho ou dispositivo chamado «{n}».","last7":"Últimos 7 dias","col_day":"Dia","col_cycles":"Ciclos","col_time":"Tempo","col_energy":"Consumo","source_h":"Origem","manual_src":"adicionado à mão: a funcionar acima de {w}","tab_info":"Resumo","tab_stats":"Consumo e ciclos","tab_cleans":"Limpezas","tab_prints":"Impressões","last_run":"Último ciclo","avg_run":"Média","reminders_h":"Notificações","plug":"Tomada","plug_on":"ligada","plug_off":"desligada","error_h":"Erro","open_device":"O dispositivo no Home Assistant","prints":"impressões","print1":"impressão","per_print":"Cada impressão do mês","last_prints":"Últimas impressões","no_print_month":"Ainda nenhuma impressão este mês","no_print":"Ainda nenhuma impressão","col_fil":"Filamento","failed":"falhada","per_run":"Cada ciclo do mês","dev_hist":"Cada uma vem do histórico do Home Assistant (últimos {n} dias); as horas, do contador do aparelho quando o tem.","cleans":"limpezas","clean1":"limpeza","per_clean":"Cada limpeza do mês","avg_clean":"média {d}","col_area":"Área","last_cleans":"Últimas limpezas","no_clean_month":"Ainda nenhuma limpeza este mês","no_clean":"Ainda nenhuma limpeza","vac_hist":"Os totais vêm dos contadores do robô; cada limpeza, do histórico do Home Assistant (últimos {n} dias).","st_paused":"Em pausa","st_returning":"A voltar à base","st_charging":"A carregar","st_docked_w":"Na base","st_idle":"Parado","st_off":"Desligado","stopped":"Parados","yesterday":"ontem","u_min":"min","u_h":"h","start":"Início","so_far":"até agora","no_cycle":"Ainda nenhum ciclo","last_cycle":"Último ciclo {d}","ended_at":"Terminou às {t}","reminders":"+{n} lembretes até às {t}","reminder1":"+1 lembrete às {t}","end_est":"Fim previsto","left":"faltam {d}","almost":"quase a terminar","est_from_avg":"estimativa de ciclos parecidos","running_for":"A funcionar há {d}","btn_empty":"Esvaziado","btn_seen":"Feito","btn_resume":"Retomar limpeza","m_switch_off":"Desligar a tomada","m_remind":"Lembrar mais tarde","details":"Detalhes","settings":"Definições","more":"Mais","details_link":"Detalhes, consumo e ciclos","done_empty":"Feito: os lembretes param.","done_remind":"Vai lembrar mais tarde.","done_switch":"Tomada desligada.","done_resume":"Limpeza retomada.","err":"Erro","new_dev":"{n} dispositivos novos","new_dev1":"1 dispositivo novo","battery":"Bateria","consumable":"{n} a {p}%","maint_in":"daqui a {c} ciclos","maint_next":"no próximo ciclo","maint_due":"a fazer","maint_of":"{d} de {e}","maint_done":"Feito","confirm_maint":"Marcar «{n}» como feito? A contagem recomeça.","conn_lost":"ligação perdida: último estado conhecido","cons_h":"Consumíveis","commands":"Comandos","tap_again":"Toque de novo para confirmar","empty_since":"Por esvaziar há","done_since":"Terminado há","avg_cycle":"Ciclo médio","maint_tab":"Manutenção","tab_stats_short":"Consumo","read_failed":"Não foi possível ler o histórico ({e}); tento de novo em breve.","retry":"Tentar de novo","see_chart":"Ver gráfico","back":"Voltar","avg_line":"média {v}","tap_bar":"Toque numa barra para ver esse ciclo","k_station":"Base","off_since":"Desligado há","close":"Fechar","power_now":"agora","p_today":"Hoje","p_week":"Semana","p_month":"Mês","p_year":"Ano","cycles":"ciclos","cycle1":"ciclo","per_cycle":"Consumo por ciclo este mês","short":"Curtos","long":"Longos","anomalous":"Anómalos","avg":"média {d}, {k}","last_cycles":"Últimos ciclos","col_start":"Início","col_dur":"Duração","col_cost":"Custo","no_cycle_month":"Ainda nenhum ciclo este mês","coarse":"Os ciclos com mais de 10 dias são contados à hora.","open_notifs":"Notificações do eletrodoméstico","no_power":"Nenhum sensor de potência encontrado: indique-o com `power_entity` em `appliances:`.","no_power_vac":"Um robot aspirador não tem sensor de potência: consumo e ciclos não são contados."}},"ja":{"SN_STRINGS":{"presence":"在宅状況","time_band":"時間帯","quiet":"静音","act_scen":"有効なシナリオ","on":"オン","off":"オフ","active":"有効","dnd":"おやすみモード","tap_silence":"タップで消音","snooze":"一時停止","min":"分","pause_nc":"重要でない通知を停止","snoozed":"一時停止中","until":"まで","tap_clear":"タップで解除","announce":"アナウンス","intercom":"インターホン","announce_ph":"すべてのスピーカーでアナウンス…","send":"送信","announced":"アナウンスしました","cleared":"一時停止を解除しました","snoozed_for":"重要でない通知を一時停止しました:","sent":"送信済み","yesterday":"昨日","deliveries":"配信","last_notif":"最後の通知","transports":"トランスポート","delivered":"配信済み","failed":"失敗","channels":"チャンネル","none":"なし","no_transports":"トランスポートのエンティティが見つかりません","tr_used":"使用中:","tr_unused":"使用しているチャンネルなし","start":"開始","volume":"音量","now":"現在","crosses":"日付をまたぐ","no_voice":"音声なし","mute_hint":"<b>0%</b> の時間帯は<b>音声アナウンスを一切行いません</b>（Alexa と TTS はオフ、プッシュとダッシュボードには届きます）。緊急・高優先度の通知は常に読み上げます。","enabled":"有効","grp_auto":"自動で開始","grp_named":"呼び出しで指定されたときのみ","grp_scen":"シナリオがあるときのみ","grp_fallback":"予備（他が失敗したとき）","ch_title":"チャンネル","ch_count":"{tot} 件中 {on} 件オン","off_manual":"オフにされています","paused_by":"現在停止中:","on_by":"現在オン:","fixed_targets":"固定ターゲット","no_deliveries":"配信のエンティティが見つかりません","home":"在宅","away":"外出","devices":"台のデバイス","devices_1":"台のデバイス","rc_test":"テスト送信","rc_test_confirm":"もう一度タップで送信","rc_test_sent":"テストを送信しました","rc_test_title":"SuperNotify テスト","rc_test_msg":"ダッシュボードからのテストメッセージ、","overrides":"件の配信オーバーライド","overrides_1":"件の配信オーバーライド","no_contact":"連絡先なし","no_recipients":"受信者のエンティティが見つかりません","details":"詳細","h_update":"アップデートあり:","h_restart":"アップデートを完了するには Home Assistant を再起動してください","h_uptodate":"最新です","h_transport_err":"件のトランスポートでエラー","h_channels_off":"件のチャンネルがオフ","h_all_good":"問題なし","h_failures":"件の失敗","h_failures_1":"件の失敗","h_transport_err_1":"件のトランスポートでエラー","h_channels_off_1":"件のチャンネルがオフ","channels_1":"チャンネル","band_early_morning":"早朝","band_morning":"朝","band_afternoon":"午後","band_evening":"夕方","band_night":"夜","band_late_night":"深夜","h_look_1":"確認が必要な項目が1件","h_look_n":"確認が必要な項目が {n} 件","h_rest_ok":"その他は正常です","h_ch_on":"{tot} チャンネル中 {on} 件オン","h_open":"開く","ln_delivered":"配信済み","ln_failed":"失敗","ln_why":"理由","tgt_loading":"選択画面を読み込み中…","bands_empty_t":"時間帯がまだありません","bands_empty":"1日の区切りごとに時間帯を1つ追加します。開始時刻用の input_datetime と音声音量用の input_number を用意してください。","active_now":"現在有効","disabled":"無効","other":"その他","manual":"手動","apply_now":"今すぐ適用","applied":"適用中","apply_off":"タップで適用を解除","enabled_lbl":"有効","reset_overrides":"オーバーライドをリセット","reset_done":"オーバーライドをリセットしました","transport_off":"トランスポートがオフ","last_notified":"最終通知","never_notified":"通知履歴なし","media":"メディア","no_scenarios":"シナリオのエンティティが見つかりません","sim_pick":"🎬 シナリオ — タップでシミュレート","sim_fire":"📤 チャンネル","sim_hint":"エンジンの実データ（照会サービス）です。優先度による配信の絞り込みはエンジン側で行われ、ここではシミュレートされません。実行時の統合と同様に、無効が有効より優先されます。","sim_none":"送信される配信はありません","sim_go":"送信される","sim_stop":"送信されない","sim_r_default":"自動で開始","sim_r_on":"オンにしたもの:","sim_r_off":"オフにしたもの:","sim_r_named":"呼び出しで指定されたときのみ","sim_r_scen":"オンにするシナリオがあるときのみ","sim_r_fallback":"予備（他が失敗したとき）","sim_r_switched":"オフにされています","title":"タイトル","message":"メッセージ","priority":"優先度","channels_lbl":"チャンネル — 未選択なら通常のルーティング","camera_lbl":"カメラのスナップショット","preview":"プレビュー","no_title":"（タイトルなし）","no_message":"（メッセージなし）","default_prio":"デフォルト（中）","comp_hint":"選択したチャンネルは delivery_selection: fixed で送信されます（それらのみ送信）。「緊急」は本当に緊急扱いです — サイレンも鳴ります。","critical_confirm":"緊急通知を送信しますか？サイレンと最大音量を含みます。","sent_toast":"送信しました","write_or_pick":"メッセージを入力するか、カメラかチャンネルを選んでください","send_err":"送信されませんでした","dry_btn":"送信せずに試す","dry_title":"今送信した場合","dry_err":"ドライランに失敗しました","dry_nobody":"受信者なし、直接ターゲットのみ","dry_none":"チャンネルが選択されていません","dry_scen":"有効なシナリオ","dry_raw":"生の応答","dry_prio":"優先度","dry_would_n":"チャンネルで送信予定","dry_nothing":"何も送信されません","dry_dupe":"最近の通知と重複しています: 破棄されます","dry_no_dupe":"重複チェックはシミュレートしていないため、直後の実際の送信はブロックされません。","dry_home":"在宅","dry_empty":"SuperNotify から応答がありません: バージョンは 2.12 以降ですか？","prio_minimum":"最低","prio_low":"低","prio_medium":"中","prio_high":"高","prio_critical":"緊急","target_lbl":"ターゲット — 人、デバイス、エリア、フロア、ラベル","custom_target_lbl":"カスタムターゲット（メール、Telegram ID など）— カンマ区切り","adv_title":"詳細オプション","adv_spoken":"読み上げメッセージ（Alexa、TTS）","adv_spoken_ph":"本文と異なる場合にスピーカーで読み上げる内容","adv_apply":"これらのシナリオを適用","adv_require":"これらのシナリオが有効な場合のみ送信","adv_constrain":"これらのシナリオのみを考慮","adv_snapshot":"URL からの画像","adv_debug":"デバッグ: 選択トレースをすべて記録（理由カードに表示）","custom_target_ph":"例: user@example.com, 123456789","native_target_tag":"🎯 ネイティブのエリア/フロア/ラベル","target_warn":"⚠️ エリア、フロア、ラベルを解決できるのは notify_entity、alexa_devices、html5、ntfy、kodi、media_player、tts、chime だけです。他のチャンネル — または上でチャンネルを選ばない場合のデフォルトのルーティング — では、通知がターゲットなしで黙って失われることがあります。対応するチャンネルを選ぶか、人やデバイスを直接追加してください。","aut_search":"オートメーションを検索…","aut_all":"すべて","aut_none":"一致なし","aut_err":"オートメーション一覧が見つかりません — カードのドキュメントにあるセンサーを設定してください (tools/genera_vista_automazioni.py)","aut_updated":"リスト更新","aut_count":"件のオートメーション","aut_count_1":"件のオートメーション","never":"なし","ago_now":"たった今","ago_min":"分前","ago_h":"時間前","ago_d":"日前","aut_disabled_only":"無効のみ","grp_active":"有効","repeat":"繰り返し","skipped_n":"スキップ","left":"残り","missed_n":"未送信","snz_all":"すべて","snz_nc":"重要でない通知","snz_prio":"優先度","snz_transport":"トランスポート","snz_for":"対象","snz_choose":"対象と時間を選択","snz_title":"通知を一時停止","snz_what":"対象","snz_nc_l":"重要でない通知","snz_all_l":"すべて","snz_ch":"チャンネル","snz_pr":"優先度","snz_who":"誰の分","snz_everyone":"全員","snz_me":"自分のみ","snz_len":"期間","snz_forever":"再開するまで","snz_go":"一時停止","snz_close":"閉じる","rs_hand":"手動","rs_voice":"音声","rs_assist":"アシスタント","snz_voice_info":"一時停止は SuperNotify の音声コマンド経由で行われ、あなたの分だけに適用されます。","snz_voice_off":"SuperNotify の音声コマンドがオフです: 統合のオプションでオンにしてください。","snz_resume_mine":"自分の分を再開","go_open":"表示","dl_probe":"このチャンネルを試す","probe_msg":"ダッシュボードからのチャンネルテスト","sc_why":"理由","sc_yes":"現在適用中","sc_no":"現在は適用されていません","sc_manual_why":"手動シナリオ: 手動で適用","sc_no_cond":"条件なし","sc_off_sw":"オフにされています","sc_not_eval":"未評価","sc_now":"現在","sc_diff_btn_on":"適用されたら何が変わるか","sc_diff_btn_off":"なければ何が変わるか","sc_diff_on":"適用された場合、今の「中」優先度の通知では:","sc_diff_off":"なかった場合、今の「中」優先度の通知では:","sc_diff_add":"追加で送信","sc_diff_rem":"送信されなくなる","sc_diff_none":"違いなし","c_state":"{e} が {s}","c_template":"テンプレート条件","c_time":"時刻","c_after":"以降","c_before":"以前","c_numeric":"{e}","c_above":"より上","c_below":"より下","c_and":"以下のすべて","c_or":"以下のいずれか","c_not":"以下のいずれでもない","c_or_join":" または ","sim_hint_dry":"SuperNotify 自身の回答です（ドライラン、何も送信されません）: 上で選んだ優先度とシナリオのみで今通知した場合。","sim_msg":"シミュレーターのテスト","sim_prio":"優先度","sa_snooze":"{what}を {len} 一時停止しました。","sa_silence":"{what}を追って通知があるまで消音しました。","sa_resume":"{what}を再開しました。","sa_resume_one":"一時停止終了: {x}。","sa_resume_all":"通知を再開しました。","sa_w_nc":"重要でない通知","sa_w_all":"すべての通知","sa_w_ch":"チャンネル {x}","sa_w_pr":"優先度「{x}」の通知","sa_w_mine":"あなたの通知","sa_for":"{x} の分","sa_min":"{n} 分間","sa_hour":"1時間","sa_hours":"{n} 時間","occ_title":"在宅中の人","occ_home_l":"在宅","occ_ALL_HOME":"全員在宅","occ_ALL_AWAY":"全員外出","occ_LONE_HOME":"1人だけ在宅","occ_MULTI_HOME":"数人が在宅","occ_UNDEFINED_OCCUPANTS":"追跡対象なし","h_repairs":"件の SuperNotify 修復","h_repairs_1":"件の SuperNotify 修復","det_more":"すべての属性","det_yes":"はい","det_no":"いいえ","det_action":"アクション","det_target":"固定ターゲット","det_target_req":"ターゲットが必要","det_target_use":"ターゲットの用途","det_inclusion":"使用条件","det_prio":"優先度","det_occ":"在宅が必要な人","det_transport":"トランスポート","det_data":"データ","det_debug":"デバッグ","det_err_last":"最後のエラー","det_err_in":"発生箇所","det_err_n":"起動以降のエラー","det_select":"選択","adv_html":"メール用テキスト（HTML）","adv_clip":"URL からの動画クリップ","adv_actions":"通知のボタン","adv_act_id":"アクション ID","adv_act_title":"ボタンのテキスト","adv_act_add":"+ ボタン","adv_groups":"ボタングループ（カンマ区切り）","adv_dc":"この通知のチャンネル設定","adv_dc_ph":"key: value、1行に1つ","adv_dc_add":"+ チャンネル","snz_active":"現在一時停止中","snz_resume":"再開","snz_resume_all":"すべて再開","snz_until_resumed":"再開するまで","snz_done":"一時停止しました","snz_resumed":"再開しました","no_notif":"通知はまだありません","st_title":"利用状況","st_days_short":"日","st_total":"通知","st_avg":"1日あたり","st_today":"今日","st_vs_avg":"平均比","st_peak_hour":"ピーク時間","st_top_channel":"最多チャンネル","st_errors":"チャンネルエラー","st_of_sends":"（チャンネル送信中）","st_daily":"日別","st_hourly":"時間帯別","st_weekday":"曜日別","st_channels":"チャンネル — 利用の多い順","st_priority":"優先度","st_period":"時間帯","st_insights":"気づき","st_no_data":"履歴はまだありません — 最初の通知の後にデータが表示されます。","st_loading":"読み込み中…","st_installed":"インストール済み","st_latest":"最新","st_uptodate":"最新です","st_update":"アップデートあり","st_restart":"再起動が必要","st_logged":"記録済み","st_from_archive":"SuperNotify のアーカイブから","st_archive_err":"アーカイブを一部のみ読み込み","st_wd":["月","火","水","木","金","土","日"],"st_i_share":"チャンネル送信全体の {p}% が {c} 経由です。","st_i_peak":"最も多いのは {h}:00 台です（{d} 日間で {n} 件の通知）。","st_i_night":"通知の {p}% が 23:00〜07:00 に届いています — 不要なら「おやすみ」シナリオを検討してください。","st_i_night_ok":"夜間（23〜07時）に届く通知は {p}% だけです。静かな時間帯が機能しています。","st_i_weekend":"週末は平日より通知が {p}% {dir}です。","st_i_errors":"{d} 日間でチャンネルエラーが {n} 件、主に {c} です。","st_i_noerr":"過去 {d} 日間、チャンネルエラーはありません。","st_i_prio":"通知の {p}% が優先度「{prio}」です。","st_i_trend":"直近7日間: 1日 {n} 件、前の7日間より {p}% {dir}。","st_more":"多い","st_less":"少ない","st_up":"増加","st_down":"減少","snz_go_all":"すべてミュート（緊急も含む）","snz_go_forever":"再開するまで一時停止","snz_confirm":"もう一度タップして確定","snz_warn_all":"アラームや緊急の通知も誰にも届きません。","snz_warn_all_me":"アラームや緊急の通知もあなたに届きません。","snz_warn_forever":"この一時停止は自動では終わりません。終わったら再開してください。","alert_all":"すべてミュート中（緊急の通知も含む）","alert_forever":"終了時刻なしで一時停止中","sn_down":"SuperNotify が応答しません。一時停止と最新の通知が古い可能性があります。","sn_retry":"再試行","err_generic":"うまくいきませんでした。","err_perm":"このユーザーには権限がありません。管理者に依頼してください。","err_missing":"SuperNotify を利用できません。インストールされ、読み込まれているか確認してください。","err_timeout":"Home Assistant から応答がありません。接続を確認して再試行してください。","err_announce":"{x} でアナウンスできませんでした。","err_toggle":"{x} を変更できませんでした。","st_notif":"通知","st_normal":"通常","st_unreach":"届かない可能性があります","hd_ok":"通知は届いています","hd_down":"通知が届かない可能性があります","hd_down_why":"通知システムが応答していません","hd_all":"すべてミュート中です","hd_all_sub":"重要なアラートも含みます","hd_paused":"通知を一時停止中です","hd_paused_sub":"重要なアラートは届きます","hd_dnd":"おやすみモードがオンです","hd_quiet":"通知は静音です","st_all":"すべてミュート","st_quiet":"サイレント","st_paused":"一時停止中","st_part_1":"通常 · 一時停止 1 件","st_part":"通常 · 一時停止 {n} 件","st_dnd":"おやすみモード","adm_only":"管理者のみ","adm_archive":"SuperNotify のアーカイブは管理者だけが見られます。何がいつなぜ送られたかは管理者に確認してください。","adm_tools":"アーカイブと写真の整理、設定、最新の通知は管理者のみです。","adm_stats":"チャネル、エラー、優先度、時間帯はアーカイブから取得するため管理者のみです。","adm_fail":"失敗したチャネル：管理者のみ","st_from_counters":"SuperNotify のカウンターから","vau_title":"ユーザーとしてカードを表示","vau_hint":"このブラウザーだけの設定です。他の人には何も変わりません。","vau_on":"ユーザーとして表示","vau_off":"管理者に戻る","vau_chip":"ユーザーとしてカードを表示中"},"SN_ARCH_STRINGS":{"search":"タイトルやメッセージを検索…","f_all":"すべて","f_today":"今日","f_whisper":"ささやき","wh":"ささやき","said":"Alexa の発話","said_by":"{ch} の発話","none":"一致する通知はありません","loading":"アーカイブを読み込み中…","recent":"最新の通知","read_at":"読み込み時刻","today":"今日","yesterday":"昨日","failed":"失敗","missed":"未送信","reasons":{"doppione":"重複","nessun target":"ターゲットなし","errore":"エラー","condizione":"条件","scenario":"シナリオ","presenza":"在宅状況","priorita":"優先度","spento":"オフ","pausa":"一時停止中","transport spento":"トランスポートがオフ","nessuna azione":"アクションなし","dati non validi":"無効なデータ","sconosciuto":"不明"},"f_appliance":"家電","ap_scope":"全文を読み込んだ最新{n}件のみ。それより古いものは識別されません"},"SN_WHY_STRINGS":{"pick":"通知を選ぶと、なぜその宛先に届いたのかを確認できます。","loading":"読み込み中…","none":"通知なし","gone":"この通知はもうアーカイブにありません","priority":"優先度","dupe":"重複","outcomes":{"success":"配信済み","partial_delivery":"一部配信","dupe":"重複","failed":"失敗","error":"失敗","fallback_delivery":"フォールバックチャンネルで配信","no_delivery":"未配信"},"step_call":"呼び出し","step_scen":"シナリオ","step_people":"人","step_ch":"チャンネル","call_auto":"チャンネル指定なし: 通常のルーティング","call_named":"呼び出しで指定:","call_debug":"デバッグあり","nobody":"誰も在宅していません","ch_sent":"送信済み","ch_problems":"要確認","ch_skipped":"スキップ","pb_failed":"失敗","pb_missed":"指定されたが送信されず","grp_skipped":"ルールによりスキップ: 正常","grp_not":"対象外","trace_title":"選択トレース全体","fix":{"NO_TARGET":"このチャンネル用のアドレスを持つ受信者がいません: 受信者にアドレスを追加するか、チャンネルに固定ターゲットを設定するか、この呼び出しから外してください。","ERROR":"このチャンネルの元になっている統合がエラーを返しました: その統合のログを確認してください。","NO_ACTION":"このチャンネルには呼び出すアクションがありません: 配信に `action:` を設定してください。","INVALID_ACTION_DATA":"アクションに渡したデータが拒否されました: 呼び出しまたは配信の `data:` を確認してください。"},"no_scenarios":"有効なシナリオなし","applied":"呼び出しで強制","required":"呼び出しで必須","constrain":"呼び出しで制限:","home":"在宅","away":"外出","no_channels":"選択されたチャンネルはありません","st_ok":"配信済み","st_err":"失敗","st_skip":"スキップ","calls":"回の呼び出し","calls_1":"回の呼び出し","target_required":"ターゲットが必要:","started_by":"選択元","scen_would_off":"オフにしようとしたもの（無効化）","src_default":"常にオン（デフォルト）","src_scen":"シナリオ","src_call":"呼び出し自体","src_recipient":"受信者","r_off_by":"オフにしたもの:","call_targets":"呼び出し内のターゲット","cats":{"entity_id":"エンティティ","mobile_app_id":"デバイス","person_id":"人","email":"メール","phone":"電話","device_id":"デバイス"},"r_call_off":"呼び出しで除外","r_scen_off":"有効なシナリオによりオフ","r_disabled":"オフにされています","r_transport_off":"トランスポートがオフ","r_only_scen":"シナリオでオンにされたときのみ開始","r_only_fallback":"フォールバック専用","r_only_explicit":"名前で指定されたときのみ開始","r_priority":"この優先度は対象外","r_unknown":"トレースなしでは再構成できません","from_config":"開始しなかったチャンネルの理由は、当時ではなく現在の設定から再構成しています。","from_trace":"理由は通知と一緒にアーカイブされた選択トレースに基づいています。","st_time":"所要時間","st_slow":"最も遅い","st_rate":"のチャンネルが成功","ua_title":"どのチャンネルも受け付けなかったターゲット","ua_hint":"呼び出しには含まれていましたが、選択されたチャンネルのどれもこの種類のターゲットを受け付けません。","un_title":"存在しない名前","sent_by":"送信元","sent_auto":"オートメーション","sent_script":"スクリプト","sent_person":"","sent_unknown":"送信元不明（コンテキストにオートメーションや人がありません）","no_trace":"選択トレース全体は notify 呼び出しに debug: true がある場合のみ記録され、アーカイブの診断に含まれる場合にアーカイブされます。","reasons":{"NO_TARGET":"使えるターゲットなし","DUPE":"最近の通知と重複","PRIORITY":"この優先度は対象外","SNOOZE":"一時停止中","SNOOZED":"一時停止中","DELIVERY_CONDITION":"配信条件が偽","OCCUPANCY":"在宅ルール","ERROR":"エラー","DELIVERY_DISABLED":"オフにされています","SCENARIO":"シナリオ","TRANSPORT_DISABLED":"トランスポートがオフ","NO_SCENARIO":"必須シナリオが有効でない","NO_ACTION":"呼び出すアクションなし","INVALID_ACTION_DATA":"無効なアクションデータ","UNKNOWN":"不明な理由"}},"SN_TOOLS_STRINGS":{"maint":"メンテナンス","enq":"SuperNotify に照会","refresh":"すべてのエンティティを再公開","refresh_btn":"更新","resume_btn":"再開","refreshed":"エンティティを再公開しました。","resume_all":"すべての一時停止を再開","cleared_n":"件の一時停止を再開しました","purge_arch":"アーカイブを整理","purge_media":"画像を整理","older":"次より古いもの:","days":"日","purge_btn":"整理","confirm":"もう一度タップで確定","purged":"削除","remaining":"残り","reset":"手動で行った変更を元に戻す","reset_btn":"リセット","reset_none":"リセットするものはありません: すべて設定どおりです。","reset_done":"設定に戻しました:","k_all":"すべて","k_scenario":"シナリオ","k_delivery":"チャンネル","k_recipient":"人","k_transport":"トランスポート","q_config":"設定","q_scen":"シナリオ","q_active":"有効なシナリオ","q_by_scen":"シナリオ別チャンネル","q_implicit":"デフォルトのチャンネル","q_recipients":"受信者","q_occupancy":"在宅中の人","q_snoozes":"一時停止","q_last":"最後の通知","copy":"JSON をコピー","copied":"コピーしました","close":"閉じる","empty":"（空）","err":"SuperNotify がエラーを返しました:","settings":"統合の設定","running":"処理中…","more":"もっと見る"},"SN_FORM_LABELS":{"_common":"外観とテキスト","style":"配色","icons":"アイコン","show_version":"カードのバージョンを表示","intro":"上部の説明文","title":"タイトル","dnd_entity":"おやすみモードのスイッチ","quiet_entity":"計算された静音状態（オプション）","presence_entity":"ステータスバーに表示する人","archive_days":"アーカイブ整理: 次の日数より古いもの","media_days":"画像整理: 次の日数より古いもの","occupancy":"在宅中の人（SuperNotify から）","repairs":"状態リストに SuperNotify の修復を表示","snooze_announce":"一時停止を読み上げる（アナウンスチャンネル）","snooze_via":"一時停止の経路","o_event":"プッシュボタンのイベント（管理者）","o_voice":"音声コマンド","snooze_minutes":"一時停止の長さ（分）","snooze_panel":"一時停止タイルで一時停止パネルを開く","announce_delivery":"アナウンス用のチャンネル","last_notification":"最後の通知を表示","last_channels":"最後の通知のチャンネルごとにチップを表示","repeat_entity":"最後を繰り返すボタン（オプション）","tile_layout":"タイル","tile_columns":"タイルの列数（空欄 = 自動）","update_entity":"SuperNotify のアップデートエンティティ","cards_update_entity":"カードのアップデートエンティティ","health":"上部に状態を表示","poll_seconds":"更新間隔（秒）","group":"チャンネルの開始方法でグループ化","hide_defaults":"自動の DEFAULT_ チャンネルを非表示","limit":"リストの通知数","expand":"折りたたまれた部分を開く","max_height":"最大の高さ（CSS、例: 70vh）","trigger_entity":"これが変化したら更新","dry_run":"「送信せずに試す」を表示","dry_run_dupe_check":"重複チェックもシミュレート","days":"デフォルトの表示日数","manifest_entity":"オートメーション一覧のセンサー","o_supernotify":"SuperNotify","o_theme":"Home Assistant のテーマ","o_mdi":"Home Assistant のアイコン","o_emoji":"絵文字","o_row":"アイコンを左に","o_stacked":"縦長、アイコンを上に","o_auto":"自動"},"SN_NATIVE_STR":{"all_good":"問題なし","paused":"一時停止中","resume":"再開","test":"テスト送信","sure":"もう一度タップで送信","sent":"送信しました","last":"最後","none":"通知はまだありません","ago":"前","h":"時間","err":"件のトランスポートでエラー","off":"件のチャンネルがオフ"},"SN_STRATEGY_TITLES":{"home":"ホーム","archive":"アーカイブ","send":"送信","setup":"設定","stats":"統計","tools":"ツール","title":"SuperNotify","appliances":"家電"},"SN_APPL_STRINGS":{"title":"家電","loading":"読み込み中…","none":"家電がありません。Appliance Autonotify で追加してください（設定 → デバイスとサービス）。","st_run":"運転中","st_cleaning":"掃除中","st_done":"完了 · 取り出してください","st_done_other":"完了","st_err":"助けが必要","m_switch_on":"プラグをオン","done_switch_on":"プラグをオンにしました。","done_action":"完了: {n}","confirm_action":"「{n}」を実行しますか?","open_entity":"開いて変更","chip_notifs":"通知","chip_device":"デバイス","not_found":"「{n}」という機器はありません。","last7":"過去 7 日間","col_day":"日","col_cycles":"サイクル","col_time":"時間","col_energy":"消費","source_h":"ソース","manual_src":"手動で追加: {w} を超えると稼働中","tab_info":"概要","tab_stats":"消費とサイクル","tab_cleans":"掃除","tab_prints":"印刷","last_run":"前回のサイクル","avg_run":"平均","reminders_h":"通知","plug":"プラグ","plug_on":"オン","plug_off":"オフ","error_h":"エラー","open_device":"Home Assistant のデバイス","prints":"回の印刷","print1":"回の印刷","per_print":"今月の各印刷","last_prints":"最近の印刷","no_print_month":"今月はまだ印刷していません","no_print":"まだ印刷していません","col_fil":"フィラメント","failed":"失敗","per_run":"今月の各サイクル","dev_hist":"各項目は Home Assistant の履歴から(過去 {n} 日)、時間は機器のカウンターがあればそこから取得しています。","cleans":"回の掃除","clean1":"回の掃除","per_clean":"今月の各掃除","avg_clean":"平均 {d}","col_area":"面積","last_cleans":"最近の掃除","no_clean_month":"今月はまだ掃除していません","no_clean":"まだ掃除していません","vac_hist":"合計はロボットのカウンターから、各掃除は Home Assistant の履歴から取得しています(過去 {n} 日)。","st_paused":"一時停止中","st_returning":"ドックに戻っています","st_charging":"充電中","st_docked_w":"ドックにいます","st_idle":"停止中","st_off":"オフ","stopped":"停止中","yesterday":"昨日","u_min":"分","u_h":"時間","start":"開始","so_far":"これまで","no_cycle":"まだサイクルなし","last_cycle":"前回のサイクル {d}","ended_at":"{t} に完了","reminders":"{t} まで +{n} 件のリマインダー","reminder1":"{t} に +1 件のリマインダー","end_est":"終了予定","left":"残り {d}","almost":"まもなく終了","est_from_avg":"似たサイクルからの推定","running_for":"{d} 運転中","btn_empty":"取り出した","btn_seen":"完了","btn_resume":"掃除を再開","m_switch_off":"プラグをオフ","m_remind":"あとで通知","details":"詳細","settings":"設定","more":"その他","details_link":"詳細・消費電力・サイクル","done_empty":"完了: リマインダーを止めました。","done_remind":"あとでお知らせします。","done_switch":"プラグをオフにしました。","done_resume":"掃除を再開しました。","err":"エラー","new_dev":"新しいデバイス {n} 台","new_dev1":"新しいデバイス 1 台","battery":"バッテリー","consumable":"{n} {p}%","maint_in":"あと {c} サイクル","maint_next":"次のサイクルで","maint_due":"今すぐ必要","maint_of":"{d} / {e}","maint_done":"完了","confirm_maint":"「{n}」を完了にしますか?カウントは最初からになります。","conn_lost":"接続が切れました: 最後の状態","cons_h":"消耗品","commands":"操作","tap_again":"もう一度タップして確定","empty_since":"取り出し待ち","done_since":"完了から","avg_cycle":"平均サイクル","maint_tab":"メンテナンス","tab_stats_short":"消費","read_failed":"履歴を読み込めませんでした ({e})。まもなく再試行します。","retry":"再試行","see_chart":"グラフを表示","back":"戻る","avg_line":"平均 {v}","tap_bar":"棒をタップするとそのサイクルを表示","k_station":"ステーション","off_since":"オフになってから","close":"閉じる","power_now":"現在","p_today":"今日","p_week":"今週","p_month":"今月","p_year":"今年","cycles":"サイクル","cycle1":"サイクル","per_cycle":"今月のサイクルごとの消費","short":"短い","long":"長い","anomalous":"異常","avg":"平均 {d}、{k}","last_cycles":"最近のサイクル","col_start":"開始","col_dur":"時間","col_cost":"費用","no_cycle_month":"今月はまだサイクルなし","coarse":"10 日以上前のサイクルは 1 時間単位で数えます。","open_notifs":"この家電の通知","no_power":"電力センサーが見つかりません。`appliances:` の `power_entity` で指定してください。","no_power_vac":"ロボット掃除機には電力センサーがないため、消費とサイクルは数えません。"}},"zh":{"SN_STRINGS":{"presence":"在家情况","time_band":"时段","quiet":"安静","act_scen":"活动场景","on":"开","off":"关","active":"活动","dnd":"勿扰","tap_silence":"点按静音","snooze":"暂停","min":"分钟","pause_nc":"暂停非紧急通知","snoozed":"已暂停","until":"直到","tap_clear":"点按清除","announce":"播报","intercom":"对讲","announce_ph":"在所有音箱上播报…","send":"发送","announced":"已播报","cleared":"暂停已清除","snoozed_for":"已暂停非紧急通知，时长","sent":"已发送","yesterday":"昨天","deliveries":"推送","last_notif":"最后一条通知","transports":"传输方式","delivered":"已送达","failed":"失败","channels":"个渠道","none":"无","no_transports":"未找到传输方式实体","tr_used":"使用者","tr_unused":"没有渠道使用它","start":"开始","volume":"音量","now":"现在","crosses":"跨越午夜","no_voice":"无语音","mute_hint":"音量为 <b>0%</b> 的时段完全<b>不发送语音播报</b>（Alexa 和 TTS 关闭，推送通知和仪表板照常送达）。紧急和高优先级提醒始终会播报。","enabled":"已启用","grp_auto":"自动启动","grp_named":"仅在调用中指定时","grp_scen":"仅在有场景时","grp_fallback":"备用，其他渠道失败时","ch_title":"渠道","ch_count":"{tot} 个中 {on} 个开启","off_manual":"已关闭","paused_by":"当前被暂停，原因","on_by":"当前开启，通过","fixed_targets":"固定目标","no_deliveries":"未找到推送实体","home":"在家","away":"外出","devices":"个设备","devices_1":"个设备","rc_test":"发送测试","rc_test_confirm":"再次点按以发送","rc_test_sent":"测试已发送","rc_test_title":"SuperNotify 测试","rc_test_msg":"来自仪表板的测试消息，","overrides":"个推送覆盖","overrides_1":"个推送覆盖","no_contact":"无联系方式","no_recipients":"未找到接收人实体","details":"详情","h_update":"有可用更新：","h_restart":"重启 Home Assistant 以完成更新","h_uptodate":"已是最新","h_transport_err":"个传输方式出错","h_channels_off":"个渠道已关闭","h_all_good":"一切正常","h_failures":"次失败","h_failures_1":"次失败","h_transport_err_1":"个传输方式出错","h_channels_off_1":"个渠道已关闭","channels_1":"个渠道","band_early_morning":"清晨","band_morning":"上午","band_afternoon":"下午","band_evening":"傍晚","band_night":"夜间","band_late_night":"深夜","h_look_1":"有 1 项需要查看","h_look_n":"有 {n} 项需要查看","h_rest_ok":"其余一切正常","h_ch_on":"{tot} 个渠道中 {on} 个开启","h_open":"打开","ln_delivered":"已送达","ln_failed":"失败","ln_why":"原因","tgt_loading":"正在加载选择器…","bands_empty_t":"还没有时段","bands_empty":"为一天中的每个时段添加一项：用一个 input_datetime 设置开始时间，用一个 input_number 设置语音音量。","active_now":"当前活动","disabled":"已禁用","other":"其他","manual":"手动","apply_now":"立即应用","applied":"已应用","apply_off":"点按停止应用","enabled_lbl":"已启用","reset_overrides":"重置覆盖","reset_done":"覆盖已重置","transport_off":"传输方式已关闭","last_notified":"上次通知","never_notified":"从未通知","media":"媒体","no_scenarios":"未找到场景实体","sim_pick":"🎬 场景 — 点按以模拟","sim_fire":"📤 渠道","sim_hint":"真实引擎数据（查询服务）。基于优先级的推送筛选在引擎端进行，此处不模拟。与运行时合并一样，禁用优先于启用。","sim_none":"不会触发任何推送","sim_go":"会发出","sim_stop":"不会发出","sim_r_default":"自动启动","sim_r_on":"开启者","sim_r_off":"关闭者","sim_r_named":"仅在调用中指定时","sim_r_scen":"仅在有场景开启它时","sim_r_fallback":"备用，其他渠道失败时","sim_r_switched":"已关闭","title":"标题","message":"消息","priority":"优先级","channels_lbl":"渠道 — 不选 = 正常路由","camera_lbl":"摄像头快照","preview":"预览","no_title":"（无标题）","no_message":"（无消息）","default_prio":"默认（中）","comp_hint":"选中的渠道以 delivery_selection: fixed 发送（只有它们会触发）。紧急就是真的紧急 — 包括警报器。","critical_confirm":"发送一条紧急通知？包括警报器和最大音量。","sent_toast":"已发送","write_or_pick":"写一条消息，或选择一个摄像头或渠道","send_err":"未发送","dry_btn":"试一下，不发送","dry_title":"如果现在发送","dry_err":"演练失败","dry_nobody":"无接收人，仅直接目标","dry_none":"未选择渠道","dry_scen":"活动场景","dry_raw":"原始响应","dry_prio":"优先级","dry_would_n":"个渠道会发送","dry_nothing":"不会发送任何内容","dry_dupe":"与最近的通知重复：将被丢弃","dry_no_dupe":"未模拟重复检查，因此紧接着的真正发送不会被拦截。","dry_home":"在家","dry_empty":"SuperNotify 没有返回结果：是否为 2.12 或更高版本？","prio_minimum":"最低","prio_low":"低","prio_medium":"中","prio_high":"高","prio_critical":"紧急","target_lbl":"目标 — 人员、设备、区域、楼层、标签","custom_target_lbl":"自定义目标（电子邮件、Telegram ID 等）— 以逗号分隔","adv_title":"高级选项","adv_spoken":"语音消息（Alexa、TTS）","adv_spoken_ph":"音箱播报的内容（如与文字不同）","adv_apply":"应用这些场景","adv_require":"仅当这些场景活动时发送","adv_constrain":"仅考虑这些场景","adv_snapshot":"来自 URL 的图片","adv_debug":"调试：记录完整的选择追踪（在“原因”卡片中显示）","custom_target_ph":"例如 user@example.com, 123456789","native_target_tag":"🎯 原生区域/楼层/标签","target_warn":"⚠️ 区域、楼层和标签仅由 notify_entity、alexa_devices、html5、ntfy、kodi、media_player、tts 和 chime 解析。使用其他任何渠道 — 或上方未选择渠道时的默认路由 — 通知可能会在无提示的情况下没有目标。请选择兼容的渠道，或直接添加人员/设备。","aut_search":"搜索自动化…","aut_all":"全部","aut_none":"无匹配项","aut_err":"未找到自动化列表 — 请按卡片文档配置传感器 (tools/genera_vista_automazioni.py)","aut_updated":"列表已更新","aut_count":"个自动化","aut_count_1":"个自动化","never":"从不","ago_now":"刚刚","ago_min":"分钟前","ago_h":"小时前","ago_d":"天前","aut_disabled_only":"仅已禁用","grp_active":"活动","repeat":"重复","skipped_n":"已跳过","left":"剩余","missed_n":"未发出","snz_all":"全部","snz_nc":"非紧急","snz_prio":"优先级","snz_transport":"传输方式","snz_for":"时长","snz_choose":"选择内容和时长","snz_title":"暂停通知","snz_what":"内容","snz_nc_l":"非紧急","snz_all_l":"全部","snz_ch":"一个渠道","snz_pr":"一个优先级","snz_who":"对象","snz_everyone":"所有人","snz_me":"仅我","snz_len":"时长","snz_forever":"直到我恢复","snz_go":"暂停","snz_close":"关闭","rs_hand":"手动","rs_voice":"通过语音","rs_assist":"通过助手","snz_voice_info":"你的暂停通过 SuperNotify 的语音命令执行：只对你生效。","snz_voice_off":"SuperNotify 的语音命令已关闭：请在集成选项中开启。","snz_resume_mine":"恢复我的","go_open":"显示","dl_probe":"试用此渠道","probe_msg":"来自仪表板的渠道测试","sc_why":"原因","sc_yes":"当前适用","sc_no":"当前不适用","sc_manual_why":"手动场景：手动应用","sc_no_cond":"无条件","sc_off_sw":"已关闭","sc_not_eval":"未检查","sc_now":"现在","sc_diff_btn_on":"如果适用会有什么变化","sc_diff_btn_off":"没有它会有什么变化","sc_diff_on":"如果它适用，对于现在的一条中优先级通知：","sc_diff_off":"没有它，对于现在的一条中优先级通知：","sc_diff_add":"还会发送","sc_diff_rem":"将不再发送","sc_diff_none":"没有区别","c_state":"{e} 为 {s}","c_template":"模板条件","c_time":"时间","c_after":"晚于","c_before":"早于","c_numeric":"{e}","c_above":"高于","c_below":"低于","c_and":"以下全部","c_or":"以下至少一项","c_not":"以下均不","c_or_join":" 或 ","sim_hint_dry":"SuperNotify 自己的回答（演练，不会发送任何内容）：现在的一条通知，使用上方选择的优先级，且仅包含上方选择的场景。","sim_msg":"模拟器测试","sim_prio":"优先级","sa_snooze":"{what}已暂停 {len}。","sa_silence":"{what}已静音，直到另行通知。","sa_resume":"{what}已恢复。","sa_resume_one":"暂停结束：{x}。","sa_resume_all":"通知已恢复。","sa_w_nc":"非紧急通知","sa_w_all":"所有通知","sa_w_ch":"渠道 {x}","sa_w_pr":"{x}优先级通知","sa_w_mine":"你的通知","sa_for":"给 {x}","sa_min":"{n} 分钟","sa_hour":"一小时","sa_hours":"{n} 小时","occ_title":"谁在家","occ_home_l":"在家","occ_ALL_HOME":"所有人在家","occ_ALL_AWAY":"所有人外出","occ_LONE_HOME":"只有一人在家","occ_MULTI_HOME":"部分人在家","occ_UNDEFINED_OCCUPANTS":"无人被跟踪","h_repairs":"个 SuperNotify 修复","h_repairs_1":"个 SuperNotify 修复","det_more":"所有属性","det_yes":"是","det_no":"否","det_action":"操作","det_target":"固定目标","det_target_req":"需要目标","det_target_use":"目标使用","det_inclusion":"使用时机","det_prio":"优先级","det_occ":"谁必须在家","det_transport":"传输方式","det_data":"数据","det_debug":"调试","det_err_last":"最后错误","det_err_in":"位置","det_err_n":"启动以来的错误","det_select":"选择","adv_html":"电子邮件文本（HTML）","adv_clip":"来自 URL 的视频片段","adv_actions":"通知上的按钮","adv_act_id":"操作 ID","adv_act_title":"按钮文字","adv_act_add":"+ 按钮","adv_groups":"按钮组（逗号分隔）","adv_dc":"此通知的渠道设置","adv_dc_ph":"键: 值，每行一个","adv_dc_add":"+ 渠道","snz_active":"当前已暂停","snz_resume":"恢复","snz_resume_all":"全部恢复","snz_until_resumed":"直到恢复","snz_done":"已暂停","snz_resumed":"已恢复","no_notif":"还没有通知","st_title":"使用情况","st_days_short":"天","st_total":"通知","st_avg":"每天","st_today":"今天","st_vs_avg":"与平均相比","st_peak_hour":"高峰时段","st_top_channel":"最常用渠道","st_errors":"渠道错误","st_of_sends":"的渠道发送","st_daily":"每天","st_hourly":"按一天中的时段","st_weekday":"按星期","st_channels":"渠道 — 最常用","st_priority":"优先级","st_period":"时段","st_insights":"洞察","st_no_data":"暂无历史 — 发送第一批通知后会显示数据。","st_loading":"正在加载…","st_installed":"已安装","st_latest":"最新","st_uptodate":"已是最新","st_update":"有可用更新","st_restart":"需要重启","st_logged":"已记录","st_from_archive":"来自 SuperNotify 存档","st_archive_err":"存档仅部分读取","st_wd":["周一","周二","周三","周四","周五","周六","周日"],"st_i_share":"所有渠道发送中有 {p}% 通过 {c}。","st_i_peak":"最忙的时段是 {h}:00（{d} 天内 {n} 条通知）。","st_i_night":"{p}% 的通知在 23:00 到 07:00 之间到达 — 如果不希望这样，可以考虑设置一个勿扰场景。","st_i_night_ok":"只有 {p}% 的通知在夜间（23–07）到达：安静时段运作良好。","st_i_weekend":"周末的通知比工作日{dir} {p}%。","st_i_errors":"{d} 天内有 {n} 次渠道错误，主要发生在 {c}。","st_i_noerr":"最近 {d} 天没有渠道错误。","st_i_prio":"{p}% 的通知为{prio}优先级。","st_i_trend":"最近 7 天：{n}/天，比之前 7 天{dir} {p}%。","st_more":"多","st_less":"少","st_up":"增加","st_down":"减少","snz_go_all":"全部静音，包括紧急通知","snz_go_forever":"暂停直到我恢复","snz_confirm":"再次点按以确认","snz_warn_all":"警报和紧急通知也不会发给任何人。","snz_warn_all_me":"警报和紧急通知也不会发给你。","snz_warn_forever":"此暂停不会自动结束：用完后请恢复。","alert_all":"已全部静音，包括紧急通知","alert_forever":"通知已暂停，没有结束时间","sn_down":"SuperNotify 无响应：暂停状态和最新通知可能不是最新的。","sn_retry":"重试","err_generic":"操作未成功。","err_perm":"此用户无权执行此操作：请联系管理员。","err_missing":"SuperNotify 不可用：请检查是否已安装并加载。","err_timeout":"Home Assistant 没有响应：请检查连接后重试。","err_announce":"无法在 {x} 上播报。","err_toggle":"无法更改 {x}。","st_notif":"通知","st_normal":"正常","st_unreach":"可能无法送达","hd_ok":"通知正常送达","hd_down":"通知可能无法送达","hd_down_why":"通知系统没有响应","hd_all":"已全部静音","hd_all_sub":"包括紧急警报","hd_paused":"通知已暂停","hd_paused_sub":"紧急警报仍会送达","hd_dnd":"勿扰模式已开启","hd_quiet":"通知已设为静音","st_all":"全部静音","st_quiet":"安静","st_paused":"已暂停","st_part_1":"正常 · 1 个暂停","st_part":"正常 · {n} 个暂停","st_dnd":"勿扰","adm_only":"仅限管理员","adm_archive":"SuperNotify 的存档仅对管理员开放：请向管理员询问发送了什么、何时以及原因。","adm_tools":"清理存档和图片、配置以及最近一条通知：仅限管理员。","adm_stats":"渠道、错误、优先级和时段来自存档：仅限管理员。","adm_fail":"失败的渠道：仅限管理员","st_from_counters":"来自 SuperNotify 的计数器","vau_title":"以普通用户身份查看卡片","vau_hint":"仅在此浏览器中生效：对其他人没有任何影响。","vau_on":"以用户身份查看","vau_off":"返回管理员","vau_chip":"正在以普通用户身份查看卡片"},"SN_ARCH_STRINGS":{"search":"搜索标题或消息…","f_all":"全部","f_today":"今天","f_whisper":"低语播报","wh":"低语","said":"Alexa 说","said_by":"{ch} 说","none":"没有匹配的通知","loading":"正在读取存档…","recent":"最新通知","read_at":"读取于","today":"今天","yesterday":"昨天","failed":"失败","missed":"未发出","reasons":{"doppione":"重复","nessun target":"无目标","errore":"错误","condizione":"条件","scenario":"场景","presenza":"在家情况","priorita":"优先级","spento":"已关闭","pausa":"已暂停","transport spento":"传输方式已关闭","nessuna azione":"无操作","dati non validi":"数据无效","sconosciuto":"未知"},"f_appliance":"家电","ap_scope":"仅限完整读取的最近 {n} 条，更早的无法识别"},"SN_WHY_STRINGS":{"pick":"选择一条通知，查看它为何这样发送。","loading":"正在加载…","none":"无通知","gone":"这条通知已不在存档中","priority":"优先级","dupe":"重复","outcomes":{"success":"已送达","partial_delivery":"部分送达","dupe":"重复","failed":"失败","error":"失败","fallback_delivery":"由备用渠道送达","no_delivery":"未送达"},"step_call":"调用","step_scen":"场景","step_people":"人员","step_ch":"渠道","call_auto":"未指定渠道：正常路由","call_named":"调用中指定：","call_debug":"带调试","nobody":"无人在家","ch_sent":"已发送","ch_problems":"需查看","ch_skipped":"已跳过","pb_failed":"失败","pb_missed":"已请求但未发送","grp_skipped":"被规则跳过：正常","grp_not":"未涉及","trace_title":"完整选择追踪","fix":{"NO_TARGET":"没有接收人拥有此渠道的地址：为某个接收人添加地址，为渠道设置固定目标，或在此调用中不使用它。","ERROR":"此渠道背后的集成返回了错误：请查看它自己的日志条目。","NO_ACTION":"该渠道没有可调用的操作：请在推送上设置 `action:`。","INVALID_ACTION_DATA":"传给操作的数据被拒绝：请检查调用或推送的 `data:`。"},"no_scenarios":"没有生效的场景","applied":"由调用强制","required":"调用要求","constrain":"调用限制为","home":"在家","away":"外出","no_channels":"未选择任何渠道","st_ok":"已送达","st_err":"失败","st_skip":"已跳过","calls":"次调用","calls_1":"次调用","target_required":"需要目标：","started_by":"选择者","scen_would_off":"被关闭（已被否决）","src_default":"始终开启（默认）","src_scen":"场景","src_call":"调用本身","src_recipient":"接收人","r_off_by":"关闭者","call_targets":"调用中的目标","cats":{"entity_id":"实体","mobile_app_id":"设备","person_id":"人员","email":"电子邮件","phone":"电话","device_id":"设备"},"r_call_off":"被调用排除","r_scen_off":"被生效的场景关闭","r_disabled":"已关闭","r_transport_off":"其传输方式已关闭","r_only_scen":"仅在场景开启它时启动","r_only_fallback":"仅作备用","r_only_explicit":"仅在按名称请求时启动","r_priority":"不适用于此优先级","r_unknown":"没有追踪无法还原","from_config":"未启动渠道的原因是根据当前的配置还原的，而不是当时的配置。","from_trace":"原因来自随通知存档的选择追踪。","st_time":"耗时","st_slow":"最慢","st_rate":"的渠道成功","ua_title":"没有渠道接收的目标","ua_hint":"它们在调用中，但没有选中的渠道接受这类目标。","un_title":"不存在的名称","sent_by":"发送者","sent_auto":"自动化","sent_script":"脚本","sent_person":"","sent_unknown":"发送者未知（其上下文中没有自动化或人员）","no_trace":"只有当通知调用带有 debug: true 时才会记录完整的选择追踪，并在存档诊断包含它时存档。","reasons":{"NO_TARGET":"无可用目标","DUPE":"与最近的通知重复","PRIORITY":"不适用于此优先级","SNOOZE":"已暂停","SNOOZED":"已暂停","DELIVERY_CONDITION":"推送条件为假","OCCUPANCY":"在家规则","ERROR":"错误","DELIVERY_DISABLED":"已关闭","SCENARIO":"场景","TRANSPORT_DISABLED":"其传输方式已关闭","NO_SCENARIO":"所需场景未生效","NO_ACTION":"无可调用的操作","INVALID_ACTION_DATA":"操作数据无效","UNKNOWN":"未知原因"}},"SN_TOOLS_STRINGS":{"maint":"维护","enq":"询问 SuperNotify","refresh":"重新发布所有实体","refresh_btn":"刷新","resume_btn":"恢复","refreshed":"实体已重新发布。","resume_all":"恢复所有暂停","cleared_n":"个暂停已恢复","purge_arch":"清理存档","purge_media":"清理图片","older":"早于","days":"天","purge_btn":"清理","confirm":"再次点按以确认","purged":"已删除","remaining":"剩余","reset":"撤销手动所做的更改","reset_btn":"重置","reset_none":"无需重置：一切与配置一致。","reset_done":"已恢复为配置：","k_all":"全部","k_scenario":"场景","k_delivery":"渠道","k_recipient":"人员","k_transport":"传输方式","q_config":"配置","q_scen":"场景","q_active":"活动场景","q_by_scen":"按场景的渠道","q_implicit":"默认渠道","q_recipients":"接收人","q_occupancy":"谁在家","q_snoozes":"暂停","q_last":"最后一条通知","copy":"复制 JSON","copied":"已复制","close":"关闭","empty":"（空）","err":"SuperNotify 返回了错误：","settings":"集成设置","running":"处理中…","more":"更多"},"SN_FORM_LABELS":{"_common":"外观和文字","style":"颜色","icons":"图标","show_version":"显示卡片版本","intro":"顶部的介绍文字","title":"标题","dnd_entity":"勿扰开关","quiet_entity":"计算得出的安静状态（可选）","presence_entity":"状态栏中的人员","archive_days":"存档清理：早于（天）","media_days":"图片清理：早于（天）","occupancy":"谁在家（来自 SuperNotify）","repairs":"在健康列表中显示 SuperNotify 修复","snooze_announce":"大声播报暂停（播报渠道）","snooze_via":"暂停的执行方式","o_event":"推送按钮事件（管理员）","o_voice":"语音命令","snooze_minutes":"暂停时长（分钟）","snooze_panel":"暂停磁贴打开暂停面板","announce_delivery":"播报渠道","last_notification":"显示最后一条通知","last_channels":"最后一条通知中每个渠道一个标签","repeat_entity":"重复上一条按钮（可选）","tile_layout":"磁贴","tile_columns":"磁贴列数（留空 = 自动）","update_entity":"SuperNotify 更新实体","cards_update_entity":"卡片更新实体","health":"顶部显示健康状况","poll_seconds":"刷新间隔（秒）","group":"按渠道启动方式分组","hide_defaults":"隐藏自动的 DEFAULT_ 渠道","limit":"列表中的通知数","expand":"展开折叠部分","max_height":"最大高度（CSS，例如 70vh）","trigger_entity":"此项变化时刷新","dry_run":"显示“试一下，不发送”","dry_run_dupe_check":"同时模拟重复检查","days":"默认显示天数","manifest_entity":"包含自动化列表的传感器","o_supernotify":"SuperNotify","o_theme":"Home Assistant 主题","o_mdi":"Home Assistant 图标","o_emoji":"Emoji","o_row":"图标在左侧","o_stacked":"高型，图标在上方","o_auto":"自动"},"SN_NATIVE_STR":{"all_good":"一切正常","paused":"已暂停","resume":"恢复","test":"发送测试","sure":"再次点按以发送","sent":"已发送","last":"最后","none":"还没有通知","ago":"前","h":"小时","err":"个传输方式出错","off":"个渠道已关闭"},"SN_STRATEGY_TITLES":{"home":"主页","archive":"归档","send":"发送","setup":"设置","stats":"统计","tools":"工具","title":"SuperNotify","appliances":"家电"},"SN_APPL_STRINGS":{"title":"家电","loading":"读取中…","none":"没有家电：请在 Appliance Autonotify 中添加（设置 → 设备与服务）。","st_run":"运行中","st_cleaning":"清扫中","st_done":"已完成 · 待取出","st_done_other":"已完成","st_err":"需要帮助","m_switch_on":"打开插座","done_switch_on":"插座已打开。","done_action":"完成：{n}","confirm_action":"执行「{n}」？","open_entity":"打开以修改","chip_notifs":"通知","chip_device":"设备","not_found":"没有名为「{n}」的设备。","last7":"最近 7 天","col_day":"日期","col_cycles":"周期","col_time":"时间","col_energy":"能耗","source_h":"来源","manual_src":"手动添加:高于 {w} 时为运行中","tab_info":"概览","tab_stats":"能耗与周期","tab_cleans":"清扫","tab_prints":"打印","last_run":"上次周期","avg_run":"平均","reminders_h":"通知","plug":"插座","plug_on":"开","plug_off":"关","error_h":"错误","open_device":"Home Assistant 中的设备","prints":"次打印","print1":"次打印","per_print":"本月每次打印","last_prints":"最近的打印","no_print_month":"本月尚无打印","no_print":"尚无打印","col_fil":"耗材","failed":"失败","per_run":"本月每个周期","dev_hist":"每一项来自 Home Assistant 的历史记录(最近 {n} 天);小时数来自设备自身的计数器(如有)。","cleans":"次清扫","clean1":"次清扫","per_clean":"本月每次清扫","avg_clean":"平均 {d}","col_area":"面积","last_cleans":"最近的清扫","no_clean_month":"本月尚无清扫","no_clean":"尚无清扫","vac_hist":"总计来自机器人的计数器;每次清扫来自 Home Assistant 的历史记录(最近 {n} 天)。","st_paused":"已暂停","st_returning":"正在返回基座","st_charging":"充电中","st_docked_w":"在基座上","st_idle":"空闲","st_off":"已关闭","stopped":"空闲","yesterday":"昨天","u_min":"分钟","u_h":"小时","start":"开始","so_far":"目前","no_cycle":"尚无周期","last_cycle":"上次周期 {d}","ended_at":"{t} 完成","reminders":"+{n} 次提醒，直到 {t}","reminder1":"{t} +1 次提醒","end_est":"预计结束","left":"还剩 {d}","almost":"即将完成","est_from_avg":"根据相似周期估计","running_for":"已运行 {d}","btn_empty":"已取出","btn_seen":"完成","btn_resume":"继续清扫","m_switch_off":"关闭插座","m_remind":"稍后提醒","details":"详情","settings":"设置","more":"更多","details_link":"详情、能耗和周期","done_empty":"完成：提醒已停止。","done_remind":"稍后会再提醒。","done_switch":"插座已关闭。","done_resume":"已继续清扫。","err":"错误","new_dev":"{n} 个新设备","new_dev1":"1 个新设备","battery":"电量","consumable":"{n} {p}%","maint_in":"还有 {c} 个周期","maint_next":"下个周期","maint_due":"现在需要","maint_of":"{d} / {e}","maint_done":"完成","confirm_maint":"将「{n}」标记为完成?计数将重新开始。","conn_lost":"连接中断:最后已知状态","cons_h":"耗材","commands":"命令","tap_again":"再点一次以确认","empty_since":"待取出已","done_since":"已完成","avg_cycle":"平均周期","maint_tab":"保养","tab_stats_short":"能耗","read_failed":"无法读取历史记录 ({e}),稍后重试。","retry":"重试","see_chart":"查看图表","back":"返回","avg_line":"平均 {v}","tap_bar":"点按柱形查看该周期","k_station":"基站","off_since":"已关闭","close":"关闭","power_now":"当前","p_today":"今天","p_week":"本周","p_month":"本月","p_year":"今年","cycles":"个周期","cycle1":"个周期","per_cycle":"本月每个周期的能耗","short":"短","long":"长","anomalous":"异常","avg":"平均 {d}，{k}","last_cycles":"最近的周期","col_start":"开始","col_dur":"时长","col_cost":"费用","no_cycle_month":"本月尚无周期","coarse":"10 天前的周期按小时统计。","open_notifs":"该家电的通知","no_power":"未找到功率传感器：请在 `appliances:` 中用 `power_entity` 指定。","no_power_vac":"扫地机器人没有功率传感器：不统计能耗和周期。"}},"hi":{"SN_STRINGS":{"presence":"उपस्थिति","time_band":"समय खंड","quiet":"शांत","act_scen":"सक्रिय परिदृश्य","on":"चालू","off":"बंद","active":"सक्रिय","dnd":"परेशान न करें","tap_silence":"शांत करने के लिए टैप करें","snooze":"विराम","min":"मिनट","pause_nc":"गैर-गंभीर रोकें","snoozed":"रुका हुआ","until":"तक","tap_clear":"हटाने के लिए टैप करें","announce":"घोषणा","intercom":"इंटरकॉम","announce_ph":"सभी स्पीकर पर घोषणा करें…","send":"भेजें","announced":"घोषित","cleared":"स्नूज़ हटाए गए","snoozed_for":"गैर-गंभीर सूचनाएँ स्नूज़ की गईं:","sent":"भेजी गईं","yesterday":"कल","deliveries":"डिलीवरी","last_notif":"अंतिम सूचना","transports":"परिवहन","delivered":"पहुँचाई गई","failed":"विफल","channels":"चैनल","none":"कोई नहीं","no_transports":"कोई परिवहन entity नहीं मिली","tr_used":"इसके द्वारा उपयोग","tr_unused":"कोई चैनल इसका उपयोग नहीं करता","start":"शुरुआत","volume":"वॉल्यूम","now":"अभी","crosses":"आधी रात पार करता है","no_voice":"आवाज़ नहीं","mute_hint":"<b>0%</b> वाला खंड बिल्कुल <b>कोई आवाज़ घोषणा नहीं</b> भेजता (Alexa और TTS बंद, पुश और डैशबोर्ड फिर भी पहुँचते हैं)। गंभीर और उच्च प्राथमिकता वाली चेतावनियाँ हमेशा बोलती हैं।","enabled":"सक्षम","grp_auto":"अपने आप शुरू होते हैं","grp_named":"केवल जब कॉल में नाम हो","grp_scen":"केवल किसी परिदृश्य के साथ","grp_fallback":"बैकअप, जब बाकी विफल हों","ch_title":"चैनल","ch_count":"{tot} में से {on} चालू","off_manual":"बंद किया गया","paused_by":"अभी रोका गया:","on_by":"अभी चालू, इसके ज़रिए:","fixed_targets":"निश्चित लक्ष्य","no_deliveries":"कोई डिलीवरी entity नहीं मिली","home":"घर पर","away":"बाहर","devices":"डिवाइस","devices_1":"डिवाइस","rc_test":"परीक्षण भेजें","rc_test_confirm":"भेजने के लिए फिर टैप करें","rc_test_sent":"परीक्षण भेजा गया","rc_test_title":"SuperNotify परीक्षण","rc_test_msg":"डैशबोर्ड से परीक्षण संदेश,","overrides":"डिलीवरी ओवरराइड","overrides_1":"डिलीवरी ओवरराइड","no_contact":"कोई संपर्क बिंदु नहीं","no_recipients":"कोई प्राप्तकर्ता entity नहीं मिली","details":"विवरण","h_update":"अपडेट उपलब्ध:","h_restart":"अपडेट पूरा करने के लिए Home Assistant रीस्टार्ट करें","h_uptodate":"अद्यतित","h_transport_err":"त्रुटियों वाले परिवहन","h_channels_off":"चैनल बंद","h_all_good":"सब ठीक है","h_failures":"विफलताएँ","h_failures_1":"विफलता","h_transport_err_1":"त्रुटि वाला परिवहन","h_channels_off_1":"चैनल बंद","channels_1":"चैनल","band_early_morning":"सुबह-सवेरे","band_morning":"सुबह","band_afternoon":"दोपहर","band_evening":"शाम","band_night":"रात","band_late_night":"देर रात","h_look_1":"1 चीज़ देखनी है","h_look_n":"{n} चीज़ें देखनी हैं","h_rest_ok":"बाकी सब काम कर रहा है","h_ch_on":"{tot} में से {on} चैनल चालू","h_open":"खोलें","ln_delivered":"पहुँचाई गई","ln_failed":"विफल","ln_why":"क्यों","tgt_loading":"चयनकर्ता लोड हो रहा है…","bands_empty_t":"अभी कोई समय खंड नहीं","bands_empty":"दिन के हर हिस्से के लिए एक खंड जोड़ें: उसकी शुरुआत के लिए एक input_datetime और आवाज़ के वॉल्यूम के लिए एक input_number।","active_now":"अभी सक्रिय","disabled":"अक्षम","other":"अन्य","manual":"मैनुअल","apply_now":"अभी लागू करें","applied":"लागू","apply_off":"लागू करना रोकने के लिए टैप करें","enabled_lbl":"सक्षम","reset_overrides":"ओवरराइड रीसेट करें","reset_done":"ओवरराइड रीसेट हुए","transport_off":"परिवहन बंद","last_notified":"अंतिम सूचना","never_notified":"कभी सूचना नहीं","media":"मीडिया","no_scenarios":"कोई परिदृश्य entity नहीं मिली","sim_pick":"🎬 परिदृश्य — सिम्युलेट करने के लिए टैप करें","sim_fire":"📤 चैनल","sim_hint":"इंजन का वास्तविक डेटा (enquire सेवाएँ)। प्राथमिकता के आधार पर डिलीवरी फ़िल्टरिंग इंजन में होती है और यहाँ सिम्युलेट नहीं की जाती। रनटाइम मर्ज की तरह, अक्षम सक्षम पर भारी पड़ता है।","sim_none":"कोई डिलीवरी नहीं चलेगी","sim_go":"भेजी जाएगी","sim_stop":"नहीं भेजी जाएगी","sim_r_default":"अपने आप शुरू होती है","sim_r_on":"चालू की गई:","sim_r_off":"बंद की गई:","sim_r_named":"केवल जब कॉल में नाम हो","sim_r_scen":"केवल ऐसे परिदृश्य के साथ जो इसे चालू करे","sim_r_fallback":"बैकअप, जब बाकी विफल हों","sim_r_switched":"बंद किया गया","title":"शीर्षक","message":"संदेश","priority":"प्राथमिकता","channels_lbl":"चैनल — कोई न चुना = सामान्य रूटिंग","camera_lbl":"कैमरा स्नैपशॉट","preview":"पूर्वावलोकन","no_title":"(कोई शीर्षक नहीं)","no_message":"(कोई संदेश नहीं)","default_prio":"डिफ़ॉल्ट (मध्यम)","comp_hint":"चुने गए चैनल delivery_selection: fixed के साथ भेजे जाते हैं (केवल वही चलते हैं)। गंभीर सचमुच गंभीर है — सायरन सहित।","critical_confirm":"गंभीर सूचना भेजें? सायरन और अधिकतम वॉल्यूम सहित।","sent_toast":"भेजी गई","write_or_pick":"एक संदेश लिखें, या कोई कैमरा या चैनल चुनें","send_err":"नहीं भेजी गई","dry_btn":"बिना भेजे आज़माएँ","dry_title":"अगर आप इसे अभी भेजते","dry_err":"ड्राई रन विफल","dry_nobody":"कोई प्राप्तकर्ता नहीं, केवल सीधे लक्ष्य","dry_none":"कोई चैनल नहीं चुना गया","dry_scen":"सक्रिय परिदृश्य","dry_raw":"कच्चा उत्तर","dry_prio":"प्राथमिकता","dry_would_n":"चैनल भेजेंगे","dry_nothing":"कुछ नहीं भेजा जाएगा","dry_dupe":"हाल की सूचना का डुप्लिकेट: इसे छोड़ दिया जाएगा","dry_no_dupe":"डुप्लिकेट जाँच सिम्युलेट नहीं हुई, इसलिए ठीक बाद का असली भेजना अवरुद्ध नहीं होगा।","dry_home":"घर पर","dry_empty":"SuperNotify ने कोई उत्तर नहीं दिया: क्या यह 2.12 या नया है?","prio_minimum":"न्यूनतम","prio_low":"कम","prio_medium":"मध्यम","prio_high":"उच्च","prio_critical":"गंभीर","target_lbl":"लक्ष्य — लोग, डिवाइस, क्षेत्र, मंज़िलें, लेबल","custom_target_lbl":"कस्टम लक्ष्य (ईमेल, Telegram ID, …) — कॉमा से अलग","adv_title":"उन्नत विकल्प","adv_spoken":"बोला जाने वाला संदेश (Alexa, TTS)","adv_spoken_ph":"स्पीकर क्या बोलें, अगर टेक्स्ट से अलग हो","adv_apply":"ये परिदृश्य लागू करें","adv_require":"केवल तभी भेजें जब ये परिदृश्य सक्रिय हों","adv_constrain":"केवल इन परिदृश्यों पर विचार करें","adv_snapshot":"URL से चित्र","adv_debug":"डीबग: पूरा चयन ट्रेस दर्ज करें (\"क्यों\" कार्ड में दिखता है)","custom_target_ph":"जैसे user@example.com, 123456789","native_target_tag":"🎯 नेटिव क्षेत्र/मंज़िल/लेबल","target_warn":"⚠️ क्षेत्र, मंज़िलें और लेबल केवल notify_entity, alexa_devices, html5, ntfy, kodi, media_player, tts और chime द्वारा हल किए जाते हैं। किसी अन्य चैनल के साथ — या ऊपर कोई चैनल न चुनने पर डिफ़ॉल्ट रूटिंग के साथ — सूचना चुपचाप बिना लक्ष्य के रह सकती है। कोई संगत चैनल चुनें, या सीधे कोई व्यक्ति/डिवाइस जोड़ें।","aut_search":"स्वचालन खोजें…","aut_all":"सभी","aut_none":"कोई मेल नहीं","aut_err":"स्वचालन सूची नहीं मिली — कार्ड के दस्तावेज़ में बताया गया सेंसर सेट करें (tools/genera_vista_automazioni.py)","aut_updated":"सूची अपडेट हुई","aut_count":"स्वचालन","aut_count_1":"स्वचालन","never":"कभी नहीं","ago_now":"अभी","ago_min":"मिनट पहले","ago_h":"घंटे पहले","ago_d":"दिन पहले","aut_disabled_only":"केवल अक्षम","grp_active":"सक्रिय","repeat":"दोहराएँ","skipped_n":"छोड़ी गईं","left":"शेष","missed_n":"छूटी","snz_all":"सब कुछ","snz_nc":"गैर-गंभीर","snz_prio":"प्राथमिकता","snz_transport":"परिवहन","snz_for":"के लिए","snz_choose":"क्या और कितनी देर चुनें","snz_title":"सूचनाएँ रोकें","snz_what":"क्या","snz_nc_l":"गैर-गंभीर","snz_all_l":"सब कुछ","snz_ch":"एक चैनल","snz_pr":"एक प्राथमिकता","snz_who":"किसके लिए","snz_everyone":"सभी","snz_me":"केवल मैं","snz_len":"कितनी देर","snz_forever":"जब तक मैं फिर शुरू न करूँ","snz_go":"रोकें","snz_close":"बंद करें","rs_hand":"हाथ से","rs_voice":"आवाज़ से","rs_assist":"सहायक द्वारा","snz_voice_info":"आपके विराम SuperNotify के वॉइस कमांड से जाते हैं: वे केवल आपके हैं।","snz_voice_off":"SuperNotify के वॉइस कमांड बंद हैं: उन्हें इंटीग्रेशन विकल्पों में चालू करें।","snz_resume_mine":"मेरे फिर शुरू करें","go_open":"दिखाएँ","dl_probe":"यह चैनल आज़माएँ","probe_msg":"डैशबोर्ड से चैनल परीक्षण","sc_why":"क्यों","sc_yes":"अभी लागू","sc_no":"अभी लागू नहीं","sc_manual_why":"मैनुअल परिदृश्य: हाथ से लागू किया गया","sc_no_cond":"कोई शर्त नहीं","sc_off_sw":"बंद किया गया","sc_not_eval":"जाँचा नहीं गया","sc_now":"अभी","sc_diff_btn_on":"लागू होने पर क्या बदलेगा","sc_diff_btn_off":"इसके बिना क्या बदलेगा","sc_diff_on":"अगर यह लागू होता, अभी एक मध्यम सूचना के लिए:","sc_diff_off":"इसके बिना, अभी एक मध्यम सूचना के लिए:","sc_diff_add":"यह भी भेजेगा","sc_diff_rem":"अब नहीं भेजेगा","sc_diff_none":"कोई अंतर नहीं","c_state":"{e} {s} है","c_template":"टेम्पलेट शर्त","c_time":"समय","c_after":"के बाद","c_before":"से पहले","c_numeric":"{e}","c_above":"से ऊपर","c_below":"से नीचे","c_and":"ये सभी","c_or":"इनमें से कम से कम एक","c_not":"इनमें से कोई नहीं","c_or_join":" या ","sim_hint_dry":"SuperNotify का अपना उत्तर (ड्राई रन, कुछ नहीं भेजा जाता): अभी एक सूचना, ऊपर चुनी गई प्राथमिकता और केवल चुने गए परिदृश्यों के साथ।","sim_msg":"सिम्युलेटर परीक्षण","sim_prio":"प्राथमिकता","sa_snooze":"{what} {len} के लिए रोकी गईं।","sa_silence":"{what} अगली सूचना तक शांत।","sa_resume":"{what} फिर से चालू।","sa_resume_one":"विराम समाप्त: {x}।","sa_resume_all":"सूचनाएँ फिर से चालू।","sa_w_nc":"गैर-गंभीर सूचनाएँ","sa_w_all":"सभी सूचनाएँ","sa_w_ch":"चैनल {x}","sa_w_pr":"{x} प्राथमिकता की सूचनाएँ","sa_w_mine":"आपकी सूचनाएँ","sa_for":"{x} के लिए","sa_min":"{n} मिनट","sa_hour":"एक घंटा","sa_hours":"{n} घंटे","occ_title":"कौन घर पर है","occ_home_l":"घर पर","occ_ALL_HOME":"सभी घर पर","occ_ALL_AWAY":"सभी बाहर","occ_LONE_HOME":"केवल एक घर पर","occ_MULTI_HOME":"कुछ घर पर","occ_UNDEFINED_OCCUPANTS":"कोई ट्रैक नहीं","h_repairs":"SuperNotify मरम्मत","h_repairs_1":"SuperNotify मरम्मत","det_more":"सभी विशेषताएँ","det_yes":"हाँ","det_no":"नहीं","det_action":"क्रिया","det_target":"निश्चित लक्ष्य","det_target_req":"लक्ष्य चाहिए","det_target_use":"लक्ष्य उपयोग","det_inclusion":"कब उपयोग","det_prio":"प्राथमिकताएँ","det_occ":"किसे घर पर होना चाहिए","det_transport":"परिवहन","det_data":"डेटा","det_debug":"डीबग","det_err_last":"अंतिम त्रुटि","det_err_in":"में","det_err_n":"शुरू से त्रुटियाँ","det_select":"चयन","adv_html":"ईमेल के लिए टेक्स्ट (HTML)","adv_clip":"URL से वीडियो क्लिप","adv_actions":"सूचना पर बटन","adv_act_id":"क्रिया id","adv_act_title":"बटन टेक्स्ट","adv_act_add":"+ बटन","adv_groups":"बटन समूह (कॉमा)","adv_dc":"इस सूचना के लिए चैनल सेटिंग्स","adv_dc_ph":"key: value, हर पंक्ति में एक","adv_dc_add":"+ चैनल","snz_active":"अभी रुका हुआ","snz_resume":"फिर शुरू करें","snz_resume_all":"सब फिर शुरू करें","snz_until_resumed":"फिर शुरू होने तक","snz_done":"रोका गया","snz_resumed":"फिर शुरू हुआ","no_notif":"अभी कोई सूचना नहीं","st_title":"उपयोग","st_days_short":"दि","st_total":"सूचनाएँ","st_avg":"प्रति दिन","st_today":"आज","st_vs_avg":"औसत की तुलना में","st_peak_hour":"सबसे व्यस्त घंटा","st_top_channel":"शीर्ष चैनल","st_errors":"चैनल त्रुटियाँ","st_of_sends":"चैनल भेजे गए में से","st_daily":"प्रति दिन","st_hourly":"दिन के घंटे के अनुसार","st_weekday":"सप्ताह के दिन के अनुसार","st_channels":"चैनल — सबसे अधिक उपयोग","st_priority":"प्राथमिकता","st_period":"दिन का समय","st_insights":"जानकारियाँ","st_no_data":"अभी कोई इतिहास नहीं — पहली सूचनाओं के बाद डेटा दिखेगा।","st_loading":"लोड हो रहा है…","st_installed":"इंस्टॉल","st_latest":"नवीनतम","st_uptodate":"अद्यतित","st_update":"अपडेट उपलब्ध","st_restart":"रीस्टार्ट आवश्यक","st_logged":"दर्ज","st_from_archive":"SuperNotify के संग्रह से","st_archive_err":"संग्रह आंशिक रूप से पढ़ा गया","st_wd":["सोम","मंगल","बुध","गुरु","शुक्र","शनि","रवि"],"st_i_share":"सभी चैनल भेजे गए में से {p}% {c} से जाते हैं।","st_i_peak":"सबसे व्यस्त घंटा {h}:00 है ({d} दिनों में {n} सूचनाएँ)।","st_i_night":"{p}% सूचनाएँ 23:00 और 07:00 के बीच आती हैं — अगर यह नहीं चाहिए तो DND परिदृश्य पर विचार करें।","st_i_night_ok":"केवल {p}% सूचनाएँ रात में (23–07) आती हैं: शांत घंटे काम कर रहे हैं।","st_i_weekend":"सप्ताहांत के दिनों में कार्यदिवसों की तुलना में {p}% {dir} सूचनाएँ आती हैं।","st_i_errors":"{d} दिनों में {n} चैनल त्रुटियाँ, ज़्यादातर {c} पर।","st_i_noerr":"पिछले {d} दिनों में कोई चैनल त्रुटि नहीं।","st_i_prio":"{p}% सूचनाएँ {prio} प्राथमिकता की हैं।","st_i_trend":"पिछले 7 दिन: {n}/दिन, पहले के 7 दिनों की तुलना में {p}% {dir}।","st_more":"अधिक","st_less":"कम","st_up":"ऊपर","st_down":"नीचे","snz_go_all":"सब कुछ म्यूट करें, गंभीर भी","snz_go_forever":"जब तक मैं फिर शुरू न करूँ, रोकें","snz_confirm":"पुष्टि के लिए फिर से टैप करें","snz_warn_all":"अलार्म और गंभीर अलर्ट भी किसी तक नहीं पहुँचेंगे।","snz_warn_all_me":"अलार्म और गंभीर अलर्ट भी आप तक नहीं पहुँचेंगे।","snz_warn_forever":"यह विराम अपने आप खत्म नहीं होगा: काम हो जाने पर फिर शुरू करें।","alert_all":"सब कुछ म्यूट है, गंभीर अलर्ट भी","alert_forever":"सूचनाएँ बिना समय-सीमा के रुकी हैं","sn_down":"SuperNotify जवाब नहीं दे रहा: विराम और आखिरी सूचना पुरानी हो सकती है।","sn_retry":"फिर से कोशिश करें","err_generic":"यह नहीं हो पाया।","err_perm":"इस उपयोगकर्ता को इसकी अनुमति नहीं है: किसी व्यवस्थापक से पूछें।","err_missing":"SuperNotify उपलब्ध नहीं है: जाँचें कि यह इंस्टॉल और लोड है।","err_timeout":"Home Assistant ने जवाब नहीं दिया: कनेक्शन जाँचें और फिर कोशिश करें।","err_announce":"{x} पर घोषणा नहीं हो सकी।","err_toggle":"{x} बदला नहीं जा सका।","st_notif":"सूचनाएँ","st_normal":"सामान्य","st_unreach":"शायद न पहुँचें","hd_ok":"सूचनाएँ पहुँच रही हैं","hd_down":"सूचनाएँ शायद न पहुँचें","hd_down_why":"सूचना प्रणाली जवाब नहीं दे रही है","hd_all":"सब कुछ मौन है","hd_all_sub":"गंभीर अलर्ट भी","hd_paused":"सूचनाएँ रुकी हुई हैं","hd_paused_sub":"गंभीर अलर्ट फिर भी पहुँचेंगे","hd_dnd":"परेशान न करें चालू है","hd_quiet":"सूचनाएँ शांत हैं","st_all":"सब म्यूट","st_quiet":"शांत","st_paused":"रुकी हुई","st_part_1":"सामान्य · 1 विराम","st_part":"सामान्य · {n} विराम","st_dnd":"परेशान न करें","adm_only":"केवल व्यवस्थापकों के लिए","adm_archive":"SuperNotify अपना संग्रह केवल व्यवस्थापकों को दिखाता है: क्या, कब और क्यों भेजा गया, यह किसी व्यवस्थापक से पूछें।","adm_tools":"संग्रह और तस्वीरों की सफ़ाई, कॉन्फ़िगरेशन और अंतिम सूचना: केवल व्यवस्थापकों के लिए।","adm_stats":"चैनल, त्रुटियाँ, प्राथमिकता और दिन का समय संग्रह से आते हैं: केवल व्यवस्थापकों के लिए।","adm_fail":"विफल चैनल: केवल व्यवस्थापकों के लिए","st_from_counters":"SuperNotify के काउंटर से","vau_title":"कार्ड को एक उपयोगकर्ता की तरह देखें","vau_hint":"केवल इस ब्राउज़र में: बाकी किसी के लिए कुछ नहीं बदलता।","vau_on":"उपयोगकर्ता की तरह देखें","vau_off":"व्यवस्थापक पर लौटें","vau_chip":"आप कार्ड को एक उपयोगकर्ता की तरह देख रहे हैं"},"SN_ARCH_STRINGS":{"search":"शीर्षक या संदेश खोजें…","f_all":"सभी","f_today":"आज","f_whisper":"फुसफुसाई गईं","wh":"फुसफुसाई गई","said":"Alexa ने कहा","said_by":"{ch} ने कहा","none":"कोई सूचना मेल नहीं खाती","loading":"संग्रह पढ़ा जा रहा है…","recent":"नवीनतम सूचनाएँ","read_at":"पढ़ा गया","today":"आज","yesterday":"कल","failed":"विफल","missed":"छूटी","reasons":{"doppione":"डुप्लिकेट","nessun target":"कोई लक्ष्य नहीं","errore":"त्रुटि","condizione":"शर्त","scenario":"परिदृश्य","presenza":"उपस्थिति","priorita":"प्राथमिकता","spento":"बंद","pausa":"स्नूज़ किया गया","transport spento":"परिवहन बंद","nessuna azione":"कोई क्रिया नहीं","dati non validi":"अमान्य डेटा","sconosciuto":"अज्ञात"},"f_appliance":"उपकरण","ap_scope":"पूरी पढ़ी गई पिछली {n} सूचनाओं में से - पुरानी पहचानी नहीं जातीं"},"SN_WHY_STRINGS":{"pick":"कोई सूचना चुनें यह देखने के लिए कि वह जहाँ गई वहाँ क्यों गई।","loading":"लोड हो रहा है…","none":"कोई सूचना नहीं","gone":"यह सूचना अब संग्रह में नहीं है","priority":"प्राथमिकता","dupe":"डुप्लिकेट","outcomes":{"success":"पहुँचाई गई","partial_delivery":"आंशिक रूप से पहुँचाई गई","dupe":"डुप्लिकेट","failed":"विफल","error":"विफल","fallback_delivery":"फ़ॉलबैक चैनल से पहुँचाई गई","no_delivery":"नहीं पहुँचाई गई"},"step_call":"कॉल","step_scen":"परिदृश्य","step_people":"लोग","step_ch":"चैनल","call_auto":"कोई चैनल नामित नहीं: सामान्य रूटिंग","call_named":"कॉल में नामित:","call_debug":"डीबग के साथ","nobody":"घर पर कोई नहीं","ch_sent":"भेजे गए","ch_problems":"देखने योग्य","ch_skipped":"छोड़े गए","pb_failed":"विफल","pb_missed":"माँगा गया पर भेजा नहीं गया","grp_skipped":"किसी नियम से छोड़े गए: सामान्य","grp_not":"शामिल नहीं","trace_title":"पूरा चयन ट्रेस","fix":{"NO_TARGET":"किसी प्राप्तकर्ता के पास इस चैनल का पता नहीं है: किसी प्राप्तकर्ता में एक जोड़ें, चैनल को निश्चित लक्ष्य दें, या इसे इस कॉल से हटा दें।","ERROR":"इस चैनल के पीछे के इंटीग्रेशन ने त्रुटि लौटाई: उसकी अपनी लॉग प्रविष्टि देखें।","NO_ACTION":"चैनल के पास कॉल करने के लिए कोई क्रिया नहीं है: डिलीवरी पर `action:` सेट करें।","INVALID_ACTION_DATA":"क्रिया को दिया गया डेटा अस्वीकार कर दिया गया: कॉल या डिलीवरी का `data:` जाँचें।"},"no_scenarios":"कोई परिदृश्य लागू नहीं","applied":"कॉल द्वारा बाध्य","required":"कॉल द्वारा आवश्यक","constrain":"कॉल द्वारा सीमित:","home":"घर पर","away":"बाहर","no_channels":"कोई चैनल नहीं चुना गया","st_ok":"पहुँचाई गई","st_err":"विफल","st_skip":"छोड़ी गई","calls":"कॉल","calls_1":"कॉल","target_required":"लक्ष्य आवश्यक:","started_by":"इसके द्वारा चुना गया:","scen_would_off":"बंद करता (रद्द किया गया):","src_default":"हमेशा चालू (डिफ़ॉल्ट)","src_scen":"परिदृश्य","src_call":"कॉल स्वयं","src_recipient":"प्राप्तकर्ता","r_off_by":"बंद किया गया:","call_targets":"कॉल में लक्ष्य","cats":{"entity_id":"entities","mobile_app_id":"डिवाइस","person_id":"लोग","email":"ईमेल","phone":"फ़ोन","device_id":"डिवाइस"},"r_call_off":"कॉल द्वारा बाहर रखा गया","r_scen_off":"लागू परिदृश्य द्वारा बंद किया गया","r_disabled":"बंद किया गया","r_transport_off":"इसका परिवहन बंद है","r_only_scen":"केवल तब शुरू होता है जब कोई परिदृश्य इसे चालू करे","r_only_fallback":"केवल फ़ॉलबैक","r_only_explicit":"केवल नाम से माँगने पर शुरू होता है","r_priority":"इस प्राथमिकता के लिए नहीं","r_unknown":"ट्रेस के बिना पुनर्निर्मित नहीं किया जा सकता","from_config":"शुरू न हुए चैनलों के कारण कॉन्फ़िगरेशन से पुनर्निर्मित किए जाते हैं जैसा वह अभी है, न कि जैसा तब था।","from_trace":"कारण सूचना के साथ संग्रहीत चयन ट्रेस से आते हैं।","st_time":"लगा समय","st_slow":"सबसे धीमा","st_rate":"चैनल सफल हुए","ua_title":"लक्ष्य जिन्हें किसी चैनल ने नहीं लिया","ua_hint":"वे कॉल में थे, पर कोई चुना गया चैनल इस प्रकार का लक्ष्य स्वीकार नहीं करता।","un_title":"नाम जो मौजूद नहीं हैं","sent_by":"भेजने वाला","sent_auto":"स्वचालन","sent_script":"स्क्रिप्ट","sent_person":"","sent_unknown":"भेजने वाला अज्ञात (इसके संदर्भ में कोई स्वचालन या व्यक्ति नहीं)","no_trace":"पूरा चयन ट्रेस केवल तभी दर्ज होता है जब notify कॉल में debug: true हो, और तभी संग्रहीत होता है जब संग्रह डायग्नोस्टिक्स में यह शामिल हो।","reasons":{"NO_TARGET":"कोई उपयोगी लक्ष्य नहीं","DUPE":"हाल की सूचना का डुप्लिकेट","PRIORITY":"इस प्राथमिकता के लिए नहीं","SNOOZE":"स्नूज़ किया गया","SNOOZED":"स्नूज़ किया गया","DELIVERY_CONDITION":"डिलीवरी शर्त असत्य","OCCUPANCY":"उपस्थिति नियम","ERROR":"त्रुटि","DELIVERY_DISABLED":"बंद किया गया","SCENARIO":"परिदृश्य","TRANSPORT_DISABLED":"इसका परिवहन बंद है","NO_SCENARIO":"एक आवश्यक परिदृश्य लागू नहीं है","NO_ACTION":"कॉल करने के लिए कोई क्रिया नहीं","INVALID_ACTION_DATA":"अमान्य क्रिया डेटा","UNKNOWN":"अज्ञात कारण"}},"SN_TOOLS_STRINGS":{"maint":"रखरखाव","enq":"SuperNotify से पूछें","refresh":"हर entity फिर से प्रकाशित करें","refresh_btn":"रीफ़्रेश","resume_btn":"फिर शुरू करें","refreshed":"Entities फिर से प्रकाशित हुईं।","resume_all":"हर विराम फिर शुरू करें","cleared_n":"विराम फिर शुरू हुए","purge_arch":"संग्रह साफ़ करें","purge_media":"चित्र साफ़ करें","older":"इससे पुराने","days":"दिन","purge_btn":"साफ़ करें","confirm":"पुष्टि के लिए फिर टैप करें","purged":"हटाए गए","remaining":"शेष","reset":"हाथ से किए गए बदलाव पूर्ववत करें","reset_btn":"रीसेट","reset_none":"रीसेट करने को कुछ नहीं: सब कुछ कॉन्फ़िगरेशन के अनुसार है।","reset_done":"कॉन्फ़िगरेशन पर वापस:","k_all":"सब कुछ","k_scenario":"परिदृश्य","k_delivery":"चैनल","k_recipient":"लोग","k_transport":"परिवहन","q_config":"कॉन्फ़िगरेशन","q_scen":"परिदृश्य","q_active":"सक्रिय परिदृश्य","q_by_scen":"परिदृश्य के अनुसार चैनल","q_implicit":"डिफ़ॉल्ट चैनल","q_recipients":"प्राप्तकर्ता","q_occupancy":"कौन घर पर है","q_snoozes":"विराम","q_last":"अंतिम सूचना","copy":"JSON कॉपी करें","copied":"कॉपी हुआ","close":"बंद करें","empty":"(खाली)","err":"SuperNotify ने त्रुटि के साथ उत्तर दिया:","settings":"इंटीग्रेशन सेटिंग्स","running":"काम चल रहा है…","more":"और"},"SN_FORM_LABELS":{"_common":"रूप और टेक्स्ट","style":"रंग","icons":"आइकन","show_version":"कार्ड संस्करण दिखाएँ","intro":"ऊपर परिचय टेक्स्ट","title":"शीर्षक","dnd_entity":"परेशान-न-करें स्विच","quiet_entity":"गणना की गई शांत स्थिति (वैकल्पिक)","presence_entity":"स्थिति पट्टी के लिए व्यक्ति","archive_days":"संग्रह सफ़ाई: इससे पुराने (दिन)","media_days":"चित्र सफ़ाई: इससे पुराने (दिन)","occupancy":"कौन घर पर है (SuperNotify से)","repairs":"स्वास्थ्य सूची में SuperNotify मरम्मत","snooze_announce":"विराम ज़ोर से बोलें (घोषणा चैनल)","snooze_via":"विराम इसके ज़रिए जाते हैं","o_event":"पुश बटन इवेंट (व्यवस्थापक)","o_voice":"वॉइस कमांड","snooze_minutes":"स्नूज़ अवधि (मिनट)","snooze_panel":"स्नूज़ टाइल विराम पैनल खोलती है","announce_delivery":"घोषणाओं के लिए चैनल","last_notification":"अंतिम सूचना दिखाएँ","last_channels":"अंतिम सूचना में हर चैनल के लिए एक चिप","repeat_entity":"अंतिम-दोहराएँ बटन (वैकल्पिक)","tile_layout":"टाइलें","tile_columns":"टाइल कॉलम (खाली = स्वचालित)","update_entity":"SuperNotify अपडेट entity","cards_update_entity":"कार्ड अपडेट entity","health":"ऊपर स्वास्थ्य","poll_seconds":"हर इतने में रीफ़्रेश (सेकंड)","group":"चैनल कैसे शुरू होता है उसके अनुसार समूह","hide_defaults":"स्वचालित DEFAULT_ चैनल छिपाएँ","limit":"सूची में सूचनाएँ","expand":"मुड़े हुए हिस्से खोलें","max_height":"अधिकतम ऊँचाई (CSS, जैसे 70vh)","trigger_entity":"इसके बदलने पर रीफ़्रेश करें","dry_run":"\"बिना भेजे आज़माएँ\" दिखाएँ","dry_run_dupe_check":"डुप्लिकेट जाँच भी सिम्युलेट करें","days":"डिफ़ॉल्ट रूप से दिखाए गए दिन","manifest_entity":"स्वचालन सूची वाला सेंसर","o_supernotify":"SuperNotify","o_theme":"Home Assistant थीम","o_mdi":"Home Assistant आइकन","o_emoji":"इमोजी","o_row":"बाईं ओर आइकन","o_stacked":"ऊँची, ऊपर आइकन","o_auto":"स्वचालित"},"SN_NATIVE_STR":{"all_good":"सब ठीक है","paused":"रुका हुआ","resume":"फिर शुरू करें","test":"परीक्षण भेजें","sure":"भेजने के लिए फिर टैप करें","sent":"भेजी गईं","last":"अंतिम","none":"अभी कोई सूचना नहीं","ago":"पहले","h":"घं","err":"त्रुटियों वाले परिवहन","off":"चैनल बंद"},"SN_STRATEGY_TITLES":{"home":"होम","archive":"संग्रह","send":"भेजें","setup":"सेटअप","stats":"आँकड़े","tools":"टूल","title":"SuperNotify","appliances":"उपकरण"},"SN_APPL_STRINGS":{"title":"उपकरण","loading":"पढ़ा जा रहा है…","none":"कोई उपकरण नहीं: Appliance Autonotify में जोड़ें (सेटिंग्स → डिवाइस और सेवाएँ)।","st_run":"चल रहा है","st_cleaning":"सफ़ाई कर रहा है","st_done":"पूरा · खाली करें","st_done_other":"पूरा","st_err":"मदद चाहिए","m_switch_on":"प्लग चालू करें","done_switch_on":"प्लग चालू हो गया।","done_action":"हो गया: {n}","confirm_action":"«{n}» चलाएँ?","open_entity":"बदलने के लिए खोलें","chip_notifs":"सूचनाएँ","chip_device":"डिवाइस","not_found":"«{n}» नाम का कोई उपकरण नहीं।","last7":"पिछले 7 दिन","col_day":"दिन","col_cycles":"चक्र","col_time":"समय","col_energy":"खपत","source_h":"स्रोत","manual_src":"हाथ से जोड़ा गया: {w} से ऊपर चालू","tab_info":"सारांश","tab_stats":"खपत और चक्र","tab_cleans":"सफ़ाइयाँ","tab_prints":"प्रिंट","last_run":"पिछला चक्र","avg_run":"औसत","reminders_h":"सूचनाएँ","plug":"प्लग","plug_on":"चालू","plug_off":"बंद","error_h":"त्रुटि","open_device":"Home Assistant में डिवाइस","prints":"प्रिंट","print1":"प्रिंट","per_print":"इस महीने का हर प्रिंट","last_prints":"पिछले प्रिंट","no_print_month":"इस महीने अभी कोई प्रिंट नहीं","no_print":"अभी कोई प्रिंट नहीं","col_fil":"फ़िलामेंट","failed":"विफल","per_run":"इस महीने का हर चक्र","dev_hist":"हर एक Home Assistant के इतिहास से आता है (पिछले {n} दिन); घंटे उपकरण के अपने काउंटर से, अगर हो।","cleans":"सफ़ाइयाँ","clean1":"सफ़ाई","per_clean":"इस महीने की हर सफ़ाई","avg_clean":"औसत {d}","col_area":"क्षेत्रफल","last_cleans":"पिछली सफ़ाइयाँ","no_clean_month":"इस महीने अभी कोई सफ़ाई नहीं","no_clean":"अभी कोई सफ़ाई नहीं","vac_hist":"कुल योग रोबोट के काउंटर से आते हैं; हर सफ़ाई Home Assistant के इतिहास से (पिछले {n} दिन)।","st_paused":"रुका हुआ","st_returning":"डॉक पर लौट रहा है","st_charging":"चार्ज हो रहा है","st_docked_w":"डॉक पर","st_idle":"रुका हुआ","st_off":"बंद","stopped":"रुके हुए","yesterday":"कल","u_min":"मिनट","u_h":"घंटे","start":"शुरू","so_far":"अब तक","no_cycle":"अभी कोई चक्र नहीं","last_cycle":"पिछला चक्र {d}","ended_at":"{t} पर पूरा","reminders":"{t} तक +{n} रिमाइंडर","reminder1":"{t} पर +1 रिमाइंडर","end_est":"अनुमानित अंत","left":"{d} बाकी","almost":"बस पूरा होने वाला है","est_from_avg":"मिलते-जुलते चक्रों से अनुमान","running_for":"{d} से चल रहा है","btn_empty":"खाली किया","btn_seen":"हो गया","btn_resume":"सफ़ाई फिर शुरू करें","m_switch_off":"प्लग बंद करें","m_remind":"बाद में याद दिलाएँ","details":"विवरण","settings":"सेटिंग्स","more":"और","details_link":"विवरण, खपत और चक्र","done_empty":"हो गया: रिमाइंडर बंद।","done_remind":"बाद में याद दिलाएगा।","done_switch":"प्लग बंद किया गया।","done_resume":"सफ़ाई फिर शुरू हुई।","err":"त्रुटि","new_dev":"{n} नए डिवाइस","new_dev1":"1 नया डिवाइस","battery":"बैटरी","consumable":"{n} {p}%","maint_in":"{c} चक्र बाकी","maint_next":"अगले चक्र पर","maint_due":"अभी करना है","maint_of":"{e} में से {d}","maint_done":"हो गया","confirm_maint":"«{n}» को हो गया मानें? गिनती फिर से शुरू होगी।","conn_lost":"कनेक्शन टूटा: आख़िरी ज्ञात स्थिति","cons_h":"उपभोग्य सामग्री","commands":"आदेश","tap_again":"पुष्टि के लिए फिर से टैप करें","empty_since":"खाली करना बाकी","done_since":"पूरा हुए","avg_cycle":"औसत चक्र","maint_tab":"रखरखाव","tab_stats_short":"खपत","read_failed":"इतिहास नहीं पढ़ा जा सका ({e}); थोड़ी देर में फिर कोशिश करेंगे।","retry":"फिर कोशिश करें","see_chart":"चार्ट देखें","back":"वापस","avg_line":"औसत {v}","tap_bar":"उस चक्र को देखने के लिए बार पर टैप करें","k_station":"डॉक","off_since":"बंद है","close":"बंद करें","power_now":"अभी","p_today":"आज","p_week":"सप्ताह","p_month":"महीना","p_year":"साल","cycles":"चक्र","cycle1":"चक्र","per_cycle":"इस महीने प्रति चक्र खपत","short":"छोटे","long":"लंबे","anomalous":"असामान्य","avg":"औसत {d}, {k}","last_cycles":"हाल के चक्र","col_start":"शुरू","col_dur":"अवधि","col_cost":"लागत","no_cycle_month":"इस महीने अभी कोई चक्र नहीं","coarse":"10 दिन से पुराने चक्र घंटे के हिसाब से गिने जाते हैं।","open_notifs":"उपकरण की सूचनाएँ","no_power":"पावर सेंसर नहीं मिला: `appliances:` में `power_entity` से बताएँ।","no_power_vac":"रोबोट वैक्यूम में पावर सेंसर नहीं होता: खपत और चक्र नहीं गिने जाते।"}}};
(() => {
  const dicts = { SN_STRINGS, SN_ARCH_STRINGS, SN_WHY_STRINGS, SN_TOOLS_STRINGS, SN_FORM_LABELS, SN_APPL_STRINGS,
    SN_NATIVE_STR, SN_STRATEGY_TITLES };
  for (const [lang, byDict] of Object.entries(SN_I18N_EXTRA)) {
    for (const [name, d] of Object.entries(dicts)) {
      if (d && d.en && byDict[name] && !d[lang]) d[lang] = { ...d.en, ...byDict[name] };
    }
  }
  // 1.0.0: one table for what is said twice - the skip reasons (the why texts, also in dry runs and in a channel's
  // last send), the priorities (the archive's badges), "until" and "min" of the tile features
  for (const [lang, S] of Object.entries(SN_STRINGS)) {
    S.dry_reasons = (SN_WHY_STRINGS[lang] || SN_WHY_STRINGS.en).reasons;
    const A = SN_ARCH_STRINGS[lang], N = SN_NATIVE_STR[lang];
    if (A) A.prio = Object.fromEntries(["critical", "high", "low", "minimum", "medium"].map((p) => [p, S["prio_" + p]]));
    if (N) Object.assign(N, { until: S.until, min: S.min });
  }
})();
