/**
 * Final practice-widget snippets + detection mappings (US-037).
 *
 * These are the FINAL, illustrative, defensively-framed code samples for the
 * `practiceType: 'codemirror'` research chapters (manual §9.5 / P2 / N5):
 * each shows what a concept *looks like*, never an operational exploit payload,
 * malware, or copy-paste attack tooling. Each pairs the offensive concept with
 * its DETECTION MAPPING — ≥1 MITRE ATT&CK/ATLAS technique ID and ≥1 paired
 * detection rule (Sysmon/SPL/KQL/Sigma) — so the purple-team posture in
 * cv.json.competencies.purpleTeam is demonstrated, not claimed. (This module
 * replaced the US-034 interim slot.)
 *
 * Localization split (US-003 convention): the snippet `code`, technique `id`/
 * `name`/`url`, and detection `format`/`rule` are LANGUAGE-AGNOSTIC — code,
 * official MITRE terms of art, and tool/query syntax repeat unchanged in both
 * locales (like "Burp Suite" / "MITRE ATT&CK" in cv.json). Only the human
 * `note` glue is bilingual `{es,en}`, read through `pick(locale, …)` in PageBody
 * so the ES view shows Spanish. The standalone `gate:i18n` walks only the
 * `src/data` collections + site-strings, so this component-level content is not
 * parity-gated; both `note` halves are kept filled by construction.
 *
 * No `{{TODO}}` literal appears here — these are real samples, so they reach the
 * DOM honestly (P1; gate:todo stays green). No internal story IDs (US-0xx)
 * appear in any rendered string (`code`/`rule`/`name`/`note`) — they would leak
 * into user-facing DOM; such references stay in source comments only.
 */
import type { Localized } from '../../i18n';

/** A CodeMirror language id the client widget can resolve to a language pack. */
export type SnippetLang = 'python' | 'json' | 'markdown';

/** A MITRE ATT&CK (Enterprise) or ATLAS (AI) technique the concept maps to. */
export interface AttackTechnique {
  /** Technique ID, e.g. "T1059" (ATT&CK) or "AML.T0051.001" (ATLAS). */
  id: string;
  /** Canonical technique name — an official English term of art (language-agnostic). */
  name: string;
  /** The official technique page (rendered as an external link). */
  url: string;
}

/** One paired blue-team detection artifact (Sysmon/SPL/KQL/Sigma). */
export interface DetectionRule {
  /** The rule's format/source — a language-agnostic label, e.g. "Sigma (Sysmon EID 1)". */
  format: string;
  /** The illustrative detection rule body (language-agnostic query/rule code). */
  rule: string;
}

/** The purple-team pairing rendered beneath a chapter's offensive-concept snippet. */
export interface DetectionMapping {
  /** ≥1 MITRE ATT&CK/ATLAS technique IDs the offensive concept maps to (P2). */
  techniques: AttackTechnique[];
  /** ≥1 paired detection rule(s) — the blue-team side of the pairing (P2). */
  detections: DetectionRule[];
  /** One-line bilingual glue: what the detection catches / why it pairs (content). */
  note: Localized;
}

export interface PracticeSnippet {
  /** Drives the lazily-loaded CodeMirror language extension + the lang badge. */
  lang: SnippetLang;
  /** The editable buffer's initial content (illustrative + defensive, §9.5). */
  code: string;
  /** The MITRE technique IDs + paired detection rule(s) shown below the editor (P2). */
  detection: DetectionMapping;
}

/**
 * Final CodeMirror snippets + detection mappings, keyed by research-chapter id.
 * Empty since 2026-12-26 (owner call): the last chapter was removed from the
 * site; adding a chapter back is one entry here.
 */
export const codemirrorSnippets: Record<string, PracticeSnippet> = {};
