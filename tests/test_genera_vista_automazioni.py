# CHANGELOG
# 2026-12-08 - first version: the entity ids that tools/genera_vista_automazioni.py derives from an
#   automation's alias must be the ones Home Assistant makes (homeassistant.util.slugify, i.e.
#   python-slugify with "_"): otherwise the automations card finds no entity and shows the row off.
#   Run with: python -m pytest tests/test_genera_vista_automazioni.py (needs pyyaml).
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
import genera_vista_automazioni as g

# alias -> what homeassistant.util.slugify gives (python-slugify 9, separator "_")
HA_SLUGS = {
    "Avviso dell'allarme": "avviso_dell_allarme",
    "Café ouvert": "cafe_ouvert",
    "Lavatrice finita 🧺": "lavatrice_finita",
    "AC/DC": "ac_dc",
    "Temperatura > 30°C": "temperatura_30degc",
    "Prezzo € alto": "prezzo_eur_alto",
    "Straße offen": "strasse_offen",
    "Æble": "aeble",
    "💡": "unknown",
}


@pytest.mark.parametrize("alias,slug", sorted(HA_SLUGS.items()))
def test_slugify_like_home_assistant(alias, slug):
    pytest.importorskip("slugify")  # installed with Home Assistant
    assert g.slugify(alias) == slug


def test_slugify_without_python_slugify(monkeypatch):
    # where python-slugify is missing the script keeps its own ASCII slug
    monkeypatch.setattr(g, "unicode_slug", None)
    assert g.slugify("Avviso dell'allarme") == "avviso_dell_allarme"
    assert g.slugify("Café ouvert") == "cafe_ouvert"


def test_numeric_alias_is_text(monkeypatch, tmp_path):
    # Home Assistant takes `alias: 2024` as the text "2024" (cv.string); the script stopped on .lower()
    (tmp_path / "automations.yaml").write_text(
        "- alias: 2024\n  actions: [{action: notify.supernotify}]\n"
        "- alias: Porta\n  actions: [{action: notify.supernotify}]\n", encoding="utf-8")
    monkeypatch.setattr(g, "HA_CONFIG_DIR", tmp_path)
    monkeypatch.setattr(g, "ENTITY_REGISTRY", tmp_path / "missing")
    monkeypatch.setattr(g, "MANIFEST", tmp_path / "supernotify" / "automations.json")
    monkeypatch.setattr(g, "OLD_MANIFEST", tmp_path / "www" / "automations.json")
    autos = g.resolve_entity_ids(g.collect_automations())
    g.write_manifest(autos)
    assert [a["entity_id"] for a in autos] == ["automation.2024", "automation.porta"]
    assert '"n": "2024"' in (tmp_path / "supernotify" / "automations.json").read_text(encoding="utf-8")


def test_numeric_id_found_in_registry(monkeypatch, tmp_path):
    # `id: 1700000000000` unquoted is an int in YAML; Home Assistant keeps it as the text "1700000000000"
    # (cv.string) and that is the unique_id in the registry: the renamed entity must be found
    (tmp_path / "automations.yaml").write_text(
        "- id: 1700000000000\n  alias: Porta\n  actions: [{action: notify.supernotify}]\n", encoding="utf-8")
    reg = tmp_path / "core.entity_registry"
    reg.write_text('{"data": {"entities": [{"platform": "automation", "unique_id": "1700000000000",'
                   ' "entity_id": "automation.porta_ingresso"}]}}', encoding="utf-8")
    monkeypatch.setattr(g, "HA_CONFIG_DIR", tmp_path)
    monkeypatch.setattr(g, "ENTITY_REGISTRY", reg)
    autos = g.resolve_entity_ids(g.collect_automations())
    assert autos[0]["entity_id"] == "automation.porta_ingresso"


def test_entity_id_from_alias_without_registry(monkeypatch, tmp_path):
    pytest.importorskip("slugify")
    monkeypatch.setattr(g, "ENTITY_REGISTRY", tmp_path / "missing")
    autos = g.resolve_entity_ids([{"alias": "Temperatura > 30°C", "id": None, "source": "automations.yaml"}])
    assert autos[0]["entity_id"] == "automation.temperatura_30degc"
