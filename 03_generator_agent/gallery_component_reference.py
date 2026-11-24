"""Read the built-in complete-experiment scene catalog.

The catalog is a delivery artifact generated during development from the
teammate's gallery.  Runtime generation deliberately reads only the local JSON
snapshot, so the delivered system has no dependency on the original gallery
HTML or on the teammate's desktop path.
"""

from __future__ import annotations

import json
from pathlib import Path
import re
from typing import Any

_CACHE: dict[str, Any] | None = None
_CATALOG_PATH = Path(__file__).resolve().parent / "scene_catalog" / "gallery_catalog.json"
_CURRICULUM_PATH = Path(__file__).resolve().parent / "scene_catalog" / "curriculum_experiment_assemblies.json"


def _load() -> dict[str, Any]:
    global _CACHE
    if _CACHE is not None:
        return _CACHE
    try:
        with _CATALOG_PATH.open("r", encoding="utf-8") as handle:
            data = json.load(handle)
        if not isinstance(data, dict) or not isinstance(data.get("plans"), dict):
            raise ValueError("场景库格式无效")
        # 143 个已有完整场景之外，合并教材实验的器材装配预注册方案。
        # 这些条目可以先走 COMPONENTS3D.mountForScene 的器材组装回退，
        # 但在没有 scene.js/model.js 前，不宣称已经完成过程仿真。
        try:
            curriculum = json.loads(_CURRICULUM_PATH.read_text(encoding="utf-8"))
            if isinstance(curriculum, dict) and isinstance(curriculum.get("plans"), dict):
                data["plans"] = {**data["plans"], **curriculum["plans"]}
                data["curriculumExperimentCount"] = len(curriculum["plans"])
        except (OSError, ValueError, TypeError, json.JSONDecodeError):
            data["curriculumExperimentCount"] = 0
        _CACHE = data
    except (OSError, ValueError, TypeError, json.JSONDecodeError):
        _CACHE = {
            "schemaVersion": 1,
            "totalExperiments": 0,
            "totalApparatus": 0,
            "plans": {},
        }
    return _CACHE


def gallery_plan(scene_id: str) -> tuple[str, ...]:
    """Return apparatus ids referenced by a gallery experiment scene."""
    plan = _load().get("plans", {}).get(scene_id) or {}
    return tuple(plan.get("components") or ())


def gallery_experiment(scene_id: str) -> dict[str, Any] | None:
    """Return one complete-experiment reference record by scene id."""
    plan = _load().get("plans", {}).get(scene_id)
    return dict(plan) if plan else None


def gallery_title(scene_id: str) -> str:
    plan = _load().get("plans", {}).get(scene_id) or {}
    return str(plan.get("title") or "")


def gallery_stats() -> tuple[int, int]:
    data = _load()
    return int(data.get("totalExperiments") or 0), int(data.get("totalApparatus") or 0)


def match_gallery_experiment(text: str, subject: str = "") -> dict[str, Any] | None:
    """Match a natural-language request to a complete gallery experiment."""
    raw = str(text or "")
    normalized = re.sub(r"[\s\-—_,，。；;：:、/\\（）()【】\[\]<>《》！？!?。]", "", raw).lower()
    subject_aliases = {
        "物理": "physics", "化学": "chemistry", "生物": "biology", "地理": "geography",
        "physics": "physics", "chemistry": "chemistry", "biology": "biology", "geography": "geography",
    }
    wanted_subject = subject_aliases.get(str(subject or "").strip(), "")
    candidates = []
    for scene_id, record in (_load().get("plans") or {}).items():
        if wanted_subject and record.get("subject") != wanted_subject:
            continue
        names = [str(record.get("title") or "")] + [str(alias) for alias in (record.get("aliases") or ())]
        title_norms = [re.sub(r"[\s\-—_,，。；;：:、/\\（）()【】\[\]<>《》！？!?。]", "", name).lower()
                       for name in names if name]
        title_norms = [name for name in title_norms if name]
        if not title_norms:
            continue
        for title_norm in title_norms:
            if title_norm in normalized:
                candidates.append((100000 + len(title_norm), scene_id, record))
                break
            chunks = [title_norm[i:i + 2] for i in range(0, max(0, len(title_norm) - 1), 2)]
            hits = sum(1 for chunk in chunks if len(chunk) >= 2 and chunk in normalized)
            coverage = hits / max(1, len(chunks))
            if hits >= 3 and coverage >= 0.6:
                candidates.append((hits * 1000 + int(coverage * 100) + len(title_norm), scene_id, record))
                break
    if not candidates:
        return None
    _, scene_id, record = max(candidates, key=lambda item: item[0])
    return {"scene_id": scene_id, **dict(record)}
