import {
  QUICK_SHEET_GROUPS,
  QuickDefinitionSubItem,
} from '../data/quickSheetDefinitions';
import { ModuleId } from '../types/study';

export interface SheetQuizQuestion {
  id: string;
  moduleId: ModuleId;
  lessonId: string;
  lessonNumber: number;
  lessonTitle: string;
  parentTopic?: string;
  rawWord: string;
  canonicalAnswer: string;
  acceptedAnswers: string[];
  definitionDetailed: string;
  definitionShort: string;
  hint: string;
}

export function normalizeSheetText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[–—-]/g, ' ')
    .replace(/[·•.,/#!$%^*;:{}=_`~()'’"“”?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const GENERIC_WORDS = new Set([
  'conflict',
  'violence',
  'power',
  'peace',
  'action',
  'factors',
  'factor',
  'system',
  'systems',
  'theory',
  'level',
  'levels',
  'step',
  'steps',
  'type',
  'types',
  'form',
  'forms',
  'mode',
  'modes',
  'rule',
  'rules',
  'trait',
  'traits',
  'skill',
  'skills',
  'cause',
  'causes',
  'process',
  'law',
  'laws',
  'agreement',
  'treaty',
  'period',
  'regime',
  'province',
  'war',
  'mind',
  'self',
  'others',
  'god',
  'move',
  'head',
  'heart',
  'hands',
  'legs',
  'feet',
  'human',
  'needs',
  'change',
  'changes',
  'personal',
  'structural',
  'direct',
  'cultural',
  'positive',
  'negative',
  'effective',
  'active',
  'social',
  'political',
  'tradition',
  'order',
  'custom',
  'method',
  'methods',
  'dimension',
  'dimensions',
  'context',
  'structure',
  'actor',
  'issue',
  'healing',
  'dialogue',
  'communication',
  'listening',
  'mediation',
  'negotiation',
  'mindanao',
  'philippine',
  'traditional',
  'conventional',
  'analysis',
  'triangle',
  'principles',
  'features',
  'qualities',
  'dispositions',
  'cautions',
  'faculties',
  'drivers',
  'elements',
  'benefits',
  'commitments',
  'mechanisms',
  'categories',
  'strategies',
  'expressions',
  'vocabulary',
  'timeline',
  'milestones',
  'sequence',
  'paradox',
  'concept',
  'definitions',
  'definition',
  'core',
  'key',
  'full',
  'practical',
  'six',
  'seven',
  'four',
  'three',
  'five',
  'eight',
  'nine',
  'ten',
  'two',
  'one',
]);

function stripLeadingMarker(raw: string): string {
  return raw
    .replace(/^\d+\.\s*/, '')
    .replace(/^[a-h]\.\s*/i, '')
    .trim();
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function maskTextTargets(text: string, maskCandidates: string[]): string {
  if (!text) return text;
  let result = text;
  const sorted = Array.from(new Set(maskCandidates.filter((c) => c.length >= 4))).sort(
    (a, b) => b.length - a.length
  );

  for (const candidate of sorted) {
    const cleanCand = candidate.trim();
    if (!cleanCand || cleanCand.length < 4) continue;
    const words = cleanCand.toLowerCase().split(/\s+/);
    if (words.length === 1 && GENERIC_WORDS.has(words[0])) continue;

    const pattern = new RegExp(`\\b${escapeRegExp(cleanCand)}\\b`, 'gi');
    result = result.replace(pattern, '______');
  }
  return result;
}

function extractParentheticalParts(raw: string): string[] {
  const parts: string[] = [];
  const regex = /\(([^)]+)\)/g;
  let match = regex.exec(raw);
  while (match) {
    const inner = match[1].trim();
    if (inner && !/^\d{4}$/.test(inner) && !/^pp?\.\s*\d+/i.test(inner)) {
      parts.push(inner);
    }
    match = regex.exec(raw);
  }
  return parts;
}

function buildAcceptedAndCanonical(rawWord: string): {
  canonical: string;
  accepted: string[];
  maskTerms: string[];
} {
  const noPrefix = stripLeadingMarker(rawWord).replace(/[“”"]/g, '');
  const withoutParens = noPrefix.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const parenParts = extractParentheticalParts(noPrefix);

  const candidates = new Set<string>();
  const maskTerms = new Set<string>();

  const addCandidate = (val: string) => {
    const norm = normalizeSheetText(val);
    if (norm.length >= 2) {
      candidates.add(norm);
    }
    const cleanMask = val.replace(/[“”"]/g, '').trim();
    if (cleanMask.length >= 4) {
      maskTerms.add(cleanMask);
    }
  };

  addCandidate(rawWord);
  addCandidate(noPrefix);
  addCandidate(withoutParens);

  // Handle "Date · Milestone" or "A — Label"
  for (const sep of ['·', '—', ':']) {
    if (withoutParens.includes(sep)) {
      withoutParens.split(sep).forEach((seg) => {
        const t = seg.trim();
        if (t.length >= 2) addCandidate(t);
      });
    }
  }

  // Handle split pairs across "&" or "/" or "vs."
  for (const base of [withoutParens]) {
    if (/[&/]|\bvs\.?\b/i.test(base)) {
      base.split(/[&/]|\bvs\.?\b/i).forEach((seg) => {
        const t = seg.trim();
        if (t.length >= 3 && !/^\d+$/.test(t)) {
          addCandidate(t);
        }
      });
    }
  }

  // Handle parenthetical items (e.g., Latin: conflictus, Tarsila, Step g, PD 1618, UNSC Res. 1566, BOL / BARMM)
  for (const p of parenParts) {
    if (/^step\s+[a-h]/i.test(p) || /figure\s+\d/i.test(p)) continue;
    if (p.includes(':')) {
      p.split(':').forEach((s) => {
        const t = s.trim();
        if (t && !/^(latin|arabic)$/i.test(t)) addCandidate(t);
      });
    } else if (/[&/]/.test(p)) {
      p.split(/[&/]/).forEach((s) => addCandidate(s.trim()));
    } else if (!/^\d{4}$/.test(p)) {
      addCandidate(p);
    }

    // Handle "WHO, Marx & Minimum Peace" or "Fisher & Ury, 1983"
    if (/^[A-Za-z\s.&]+,\s*\d{4}/.test(p)) {
      const authorPart = p.split(',')[0].trim();
      if (authorPart.length >= 3) addCandidate(authorPart);
    }
  }

  // Special scholar surnames & common aliases
  const normMain = normalizeSheetText(withoutParens);
  const words = normMain.split(' ').filter(Boolean);
  // If looks like a scholar name (e.g., "lewis coser", "johan galtung", "karl marx on violence")
  if (rawWord.match(/\(\d{4}\)/) && words.length >= 2 && words.length <= 4 && !words.includes('and')) {
    const lastWord = words[words.length - 1];
    if (!GENERIC_WORDS.has(lastWord) && lastWord.length >= 4) {
      addCandidate(lastWord);
    }
  }
  if (normMain.startsWith('karl marx')) {
    addCandidate('karl marx');
    addCandidate('marx');
  }
  if (normMain.startsWith('who definition')) {
    addCandidate('who');
    addCandidate('world health organization');
  }

  // Plural / singular slight normalization for multi-word answers
  Array.from(candidates).forEach((c) => {
    if (c.endsWith('s') && c.length >= 6 && !c.endsWith('ss')) {
      candidates.add(c.slice(0, -1));
    }
  });

  // Clean canonical display
  const canonical = stripLeadingMarker(rawWord);
  return {
    canonical,
    accepted: Array.from(candidates),
    maskTerms: Array.from(maskTerms),
  };
}

function buildHint(canonical: string): string {
  const clean = canonical.replace(/\([^)]*\)/g, '').replace(/[“”"]/g, '').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const initials = words
    .slice(0, 4)
    .map((w) => w[0]?.toUpperCase() || '')
    .join(' ');
  const countLabel = words.length === 1 ? '1 word' : `${words.length} words`;
  return `Starts with "${initials}" · ${countLabel}`;
}

export function gradeSheetQuizAnswer(
  rawInput: string,
  question: SheetQuizQuestion
): boolean {
  const norm = normalizeSheetText(rawInput);
  if (!norm) return false;

  for (const ans of question.acceptedAnswers) {
    if (norm === ans) return true;
    if (ans.length >= 5 && norm.includes(ans)) return true;
    if (norm.length >= 5 && ans.includes(norm)) {
      // Allow clean partial phrase only when input has at least 2 words or matches an entire distinct term
      const inputTokens = norm.split(' ').filter(Boolean);
      const ansTokens = ans.split(' ').filter(Boolean);
      if (inputTokens.length >= Math.max(1, Math.ceil(ansTokens.length * 0.6))) {
        return true;
      }
    }
  }

  // Distinctive token overlap check for multi-word answers
  const primary = normalizeSheetText(question.canonicalAnswer.replace(/\([^)]*\)/g, ''));
  const primaryTokens = primary
    .split(' ')
    .filter((t) => t.length >= 3 && !['and', 'the', 'for', 'with', 'into'].includes(t));
  const inputTokens = new Set(norm.split(' ').filter((t) => t.length >= 3));

  if (primaryTokens.length >= 2 && inputTokens.size >= 2) {
    let matched = 0;
    for (const pt of primaryTokens) {
      if (
        inputTokens.has(pt) ||
        Array.from(inputTokens).some(
          (it) => it.startsWith(pt.slice(0, 5)) || pt.startsWith(it.slice(0, 5))
        )
      ) {
        matched += 1;
      }
    }
    if (matched / primaryTokens.length >= 0.75) {
      return true;
    }
  }

  return false;
}

export const QUICK_SHEET_QUIZ_QUESTIONS: SheetQuizQuestion[] = (() => {
  const items: SheetQuizQuestion[] = [];

  const pushSubItems = (
    subs: QuickDefinitionSubItem[],
    group: (typeof QUICK_SHEET_GROUPS)[number],
    idPrefix: string,
    parentWord: string
  ) => {
    subs.forEach((sub, idx) => {
      const id = `${idPrefix}-s${idx}`;
      const { canonical, accepted, maskTerms } = buildAcceptedAndCanonical(sub.word);
      const maskedParent = maskTextTargets(parentWord, maskTerms);
      items.push({
        id,
        moduleId: group.moduleId,
        lessonId: group.lessonId,
        lessonNumber: group.lessonNumber,
        lessonTitle: group.lessonTitle,
        parentTopic: maskedParent,
        rawWord: sub.word,
        canonicalAnswer: canonical,
        acceptedAnswers: accepted,
        definitionDetailed: maskTextTargets(sub.meaning, maskTerms),
        definitionShort: maskTextTargets(sub.shortMeaning, maskTerms),
        hint: buildHint(canonical),
      });

      if (sub.subItems && sub.subItems.length > 0) {
        pushSubItems(sub.subItems, group, id, sub.word);
      }
    });
  };

  for (const group of QUICK_SHEET_GROUPS) {
    for (const entry of group.entries) {
      const id = `qs-quiz-${entry.id}`;
      const { canonical, accepted, maskTerms } = buildAcceptedAndCanonical(entry.word);
      items.push({
        id,
        moduleId: group.moduleId,
        lessonId: group.lessonId,
        lessonNumber: group.lessonNumber,
        lessonTitle: group.lessonTitle,
        rawWord: entry.word,
        canonicalAnswer: canonical,
        acceptedAnswers: accepted,
        definitionDetailed: maskTextTargets(entry.meaning, maskTerms),
        definitionShort: maskTextTargets(entry.shortMeaning, maskTerms),
        hint: buildHint(canonical),
      });

      if (entry.subItems && entry.subItems.length > 0) {
        pushSubItems(entry.subItems, group, id, entry.word);
      }
    }
  }

  return items;
})();
