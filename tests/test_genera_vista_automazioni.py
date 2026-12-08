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


def test_entity_id_from_alias_without_registry(monkeypatch, tmp_path):
    pytest.importorskip("slugify")
    monkeypatch.setattr(g, "ENTITY_REGISTRY", tmp_path / "missing")
    autos = g.resolve_entity_ids([{"alias": "Temperatura > 30°C", "id": None, "source": "automations.yaml"}])
    assert autos[0]["entity_id"] == "automation.temperatura_30degc"
