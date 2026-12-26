/** A small scheduling model behind the batching demo on the homepage. */

export type BatchingMode = "static" | "continuous";

export interface RequestBar {
  label: string;
  slot: number;
  start: number;
  prompt: number;
  output: number;
  /** Steps the slot stays occupied after the request has finished. */
  held: number;
}

export interface Schedule {
  bars: RequestBar[];
  steps: number;
}

export const SLOTS = 4;
export const PROMPT_STEPS = 2;
const OUTPUT_STEPS = [3, 12, 5, 7, 4, 6, 13, 3, 10, 4, 5, 8];

export const REQUEST_COUNT = OUTPUT_STEPS.length;

const labelFor = (index: number) => String.fromCharCode(65 + index);

/** Four requests start together; nobody new joins until the longest one ends. */
function scheduleStatic(): Schedule {
  const bars: RequestBar[] = [];
  let start = 0;

  for (let i = 0; i < OUTPUT_STEPS.length; i += SLOTS) {
    const batch = OUTPUT_STEPS.slice(i, i + SLOTS);
    const longest = Math.max(...batch);
    batch.forEach((output, slot) => {
      bars.push({ label: labelFor(i + slot), slot, start, prompt: PROMPT_STEPS, output, held: longest - output });
    });
    start += PROMPT_STEPS + longest;
  }

  return { bars, steps: start };
}

/** A waiting request takes a slot on the step after it frees up. */
function scheduleContinuous(): Schedule {
  const freeAt = Array<number>(SLOTS).fill(0);
  const bars = OUTPUT_STEPS.map((output, index) => {
    const start = Math.min(...freeAt);
    const slot = freeAt.indexOf(start);
    freeAt[slot] = start + PROMPT_STEPS + output;
    return { label: labelFor(index), slot, start, prompt: PROMPT_STEPS, output, held: 0 };
  });

  return { bars, steps: Math.max(...freeAt) };
}

export const schedules: Record<BatchingMode, Schedule> = {
  static: scheduleStatic(),
  continuous: scheduleContinuous(),
};

export function statsAt(schedule: Schedule, step: number) {
  let worked = 0;
  let done = 0;
  for (const bar of schedule.bars) {
    const length = bar.prompt + bar.output;
    worked += Math.max(0, Math.min(step - bar.start, length));
    if (step >= bar.start + length) done += 1;
  }
  return { done, busy: step === 0 ? 0 : Math.round((worked / (SLOTS * step)) * 100) };
}

export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
