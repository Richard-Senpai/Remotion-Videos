import type { Caption } from "@remotion/captions";

type SentenceSpec = {
  readonly startMs: number;
  readonly endMs: number;
  readonly text: string;
};

const buildWordCaptions = (sentences: readonly SentenceSpec[]): Caption[] => {
  const result: Caption[] = [];

  for (const sentence of sentences) {
    const words = sentence.text.trim().split(/\s+/);
    const totalWeight = words.reduce(
      (sum, word) => sum + Math.max(3, word.length),
      0,
    );
    let cursorMs = sentence.startMs;
    const spanMs = sentence.endMs - sentence.startMs;

    words.forEach((word, index) => {
      const weight = Math.max(3, word.length);
      const isLast = index === words.length - 1;
      const wordDuration = isLast
        ? sentence.endMs - cursorMs
        : Math.round((weight / totalWeight) * spanMs);
      const startMs = Math.round(cursorMs);
      const endMs = Math.round(cursorMs + wordDuration);

      result.push({
        text: index === 0 ? word : ` ${word}`,
        startMs,
        endMs,
        timestampMs: Math.round((startMs + endMs) / 2),
        confidence: 1,
        pageBreakAfter: isLast,
      });

      cursorMs += wordDuration;
    });
  }

  return result;
};

export const BRAND_PROMO_CAPTIONS: Caption[] = buildWordCaptions([
  {
    startMs: 300,
    endMs: 4900,
    text: "Craft motion that moves — built with editorial precision and deterministic code.",
  },
  {
    startMs: 5550,
    endMs: 10450,
    text: "Deterministic frame timing. Reusable React components. Automated studio-grade renders.",
  },
  {
    startMs: 11100,
    endMs: 15450,
    text: "Every frame behaves like a print poster in motion — built for flagship launches.",
  },
  {
    startMs: 16050,
    endMs: 19650,
    text: "Remotion Studio. Design systems in motion — start building today.",
  },
]);
