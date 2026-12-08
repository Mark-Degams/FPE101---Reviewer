export interface InlineOrderedListResult {
  lead: string;
  items: { marker: string; text: string }[];
  after?: string;
  isSequence?: boolean;
}

export interface ColonSublistResult {
  lead: string;
  items: string[];
}

export interface LabelSplitResult {
  label?: string;
  separator?: string;
  rest: string;
}

const VALID_PREFIX_CHARS = /^[\s:;,\-—→·.]$/;

function findSequentialMarker(
  str: string,
  marker: string,
  fromIndex: number
): number {
  let idx = str.indexOf(marker, fromIndex);
  while (idx !== -1) {
    const charBefore = idx === 0 ? ' ' : str[idx - 1];
    const afterPos = idx + marker.length;
    const charAfter = afterPos < str.length ? str[afterPos] : '';
    if (VALID_PREFIX_CHARS.test(charBefore) && /\s/.test(charAfter)) {
      return idx;
    }
    idx = str.indexOf(marker, idx + 1);
  }
  return -1;
}

function cleanItemEnding(raw: string): string {
  return raw
    .trim()
    .replace(/\s*(?:→|·)\s*$/, '')
    .replace(/(?:,|;)\s*(?:and|or)?\s*$/i, '')
    .trim();
}

function extractTrailingSentence(lastRaw: string): { itemText: string; after?: string } {
  const trimmed = lastRaw.trim();

  // Case 1: Semicolon followed by a broad summary clause referring back to the list
  const semiMatch = trimmed.match(/^(.*?);\s+((?:their|its|these|however|meanwhile|such)\b[\s\S]+)$/i);
  if (semiMatch && semiMatch[1].trim().length >= 3) {
    const rest = semiMatch[2].trim();
    const capitalizedRest = rest.charAt(0).toUpperCase() + rest.slice(1);
    return { itemText: semiMatch[1].trim(), after: capitalizedRest };
  }

  // Case 2: Period followed by a distinct new sentence (capitalized word >= 3 chars)
  const periodSentenceRe = /\.\s+([A-Z][a-z]{2,}\b[\s\S]*)$/;
  const match = trimmed.match(periodSentenceRe);
  if (match && match.index !== undefined && match.index >= 12) {
    const beforePeriod = trimmed.slice(0, match.index + 1).trim();
    // Avoid false splits on common abbreviations
    if (!/(?:et al|e\.g|i\.e|vs|Dr|Mr|Ms|St|Fig|Res|No)\.$/.test(beforePeriod)) {
      return {
        itemText: beforePeriod,
        after: match[1].trim(),
      };
    }
  }

  return { itemText: trimmed };
}

export function parseInlineOrderedList(text: string): InlineOrderedListResult | null {
  // Try numeric sequential markers: (1) ... (2) ...
  const firstNumIdx = findSequentialMarker(text, '(1)', 0);
  const secondNumIdx = firstNumIdx !== -1 ? findSequentialMarker(text, '(2)', firstNumIdx + 3) : -1;

  if (firstNumIdx !== -1 && secondNumIdx !== -1) {
    const positions: { num: number; idx: number; len: number }[] = [];
    let searchFrom = firstNumIdx;
    for (let n = 1; n <= 20; n++) {
      const m = `(${n})`;
      const found = findSequentialMarker(text, m, searchFrom);
      if (found === -1) break;
      positions.push({ num: n, idx: found, len: m.length });
      searchFrom = found + m.length;
    }

    if (positions.length >= 2) {
      const lead = text.slice(0, positions[0].idx).trim();
      const rawSpan = text.slice(positions[0].idx);
      const isSequence = rawSpan.includes('→');

      const items: { marker: string; text: string }[] = [];
      let after: string | undefined;

      for (let i = 0; i < positions.length; i++) {
        const start = positions[i].idx + positions[i].len;
        const end = i + 1 < positions.length ? positions[i + 1].idx : text.length;
        const chunk = text.slice(start, end);

        if (i === positions.length - 1) {
          const split = extractTrailingSentence(chunk);
          items.push({ marker: `${positions[i].num}.`, text: split.itemText });
          after = split.after;
        } else {
          items.push({ marker: `${positions[i].num}.`, text: cleanItemEnding(chunk) });
        }
      }

      return { lead, items, after, isSequence };
    }
  }

  // Try alphabetic sequential markers: (a) ... (b) ...
  const firstAlphaIdx = findSequentialMarker(text, '(a)', 0);
  const secondAlphaIdx = firstAlphaIdx !== -1 ? findSequentialMarker(text, '(b)', firstAlphaIdx + 3) : -1;

  if (firstAlphaIdx !== -1 && secondAlphaIdx !== -1) {
    const letters = 'abcdefghijkl';
    const positions: { letter: string; idx: number; len: number }[] = [];
    let searchFrom = firstAlphaIdx;
    for (let i = 0; i < letters.length; i++) {
      const m = `(${letters[i]})`;
      const found = findSequentialMarker(text, m, searchFrom);
      if (found === -1) break;
      positions.push({ letter: letters[i], idx: found, len: m.length });
      searchFrom = found + m.length;
    }

    if (positions.length >= 2) {
      const lead = text.slice(0, positions[0].idx).trim();
      const items: { marker: string; text: string }[] = [];
      let after: string | undefined;

      for (let i = 0; i < positions.length; i++) {
        const start = positions[i].idx + positions[i].len;
        const end = i + 1 < positions.length ? positions[i + 1].idx : text.length;
        const chunk = text.slice(start, end);

        if (i === positions.length - 1) {
          const split = extractTrailingSentence(chunk);
          items.push({ marker: `${positions[i].letter}.`, text: split.itemText });
          after = split.after;
        } else {
          items.push({ marker: `${positions[i].letter}.`, text: cleanItemEnding(chunk) });
        }
      }

      return { lead, items, after };
    }
  }

  return null;
}

export function parseColonDotSublist(text: string): ColonSublistResult | null {
  const colonIdx = text.indexOf(': ');
  if (colonIdx === -1 || colonIdx > 80) return null;

  const lead = text.slice(0, colonIdx + 1).trim();
  const rest = text.slice(colonIdx + 2).trim();
  const parts = rest.split(/\s+·\s+/).map((p) => p.trim()).filter(Boolean);

  if (parts.length >= 3) {
    return { lead, items: parts };
  }
  return null;
}

export function classifyBullet(text: string): { orderedMarker?: string; body: string } {
  const numMatch = text.match(/^(\d+\.)\s+([\s\S]+)$/);
  if (numMatch) {
    return { orderedMarker: numMatch[1], body: numMatch[2] };
  }

  const rangeOrParenMatch = text.match(/^(\d+(?:[–-]\d+)?(?:\s*\([^)]+\))?):\s+([\s\S]+)$/);
  if (rangeOrParenMatch) {
    return { orderedMarker: `${rangeOrParenMatch[1]}:`, body: rangeOrParenMatch[2] };
  }

  const stepMatch = text.match(/^(Step\s+[a-z0-9]+)\s*[—:-]\s*([\s\S]+)$/i);
  if (stepMatch) {
    return { orderedMarker: stepMatch[1], body: stepMatch[2] };
  }

  const driverMatch = text.match(/^(Driver\s+\d+)\s*[—:-]\s*([\s\S]+)$/i);
  if (driverMatch) {
    return { orderedMarker: driverMatch[1], body: driverMatch[2] };
  }

  return { body: text };
}

export function splitLabelAndBody(text: string): LabelSplitResult {
  // Match "Label — rest"
  const emDashIdx = text.indexOf(' — ');
  if (emDashIdx >= 2 && emDashIdx <= 70) {
    return {
      label: text.slice(0, emDashIdx).trim(),
      separator: ' — ',
      rest: text.slice(emDashIdx + 3).trim(),
    };
  }

  // Match "Label: rest" (avoid URLs)
  const colonIdx = text.indexOf(': ');
  if (colonIdx >= 2 && colonIdx <= 65 && !/^https?$/i.test(text.slice(0, colonIdx))) {
    return {
      label: text.slice(0, colonIdx).trim(),
      separator: ': ',
      rest: text.slice(colonIdx + 2).trim(),
    };
  }

  // Match "Term = definition"
  const eqIdx = text.indexOf(' = ');
  if (eqIdx >= 2 && eqIdx <= 45) {
    return {
      label: text.slice(0, eqIdx).trim(),
      separator: ' = ',
      rest: text.slice(eqIdx + 3).trim(),
    };
  }

  return { rest: text };
}
