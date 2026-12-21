import type { Teaching } from "../content/types";

const romanDigits: readonly (readonly [number, string])[] = [
  [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
  [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
  [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];

const numberedFamilies: Record<string, RegExp> = {
  "superiority-of-prayer": /^(?:The Superiority of Prayer|The Relevance of Pain in Prayer|Fulfilling Your Destiny through Prayer|Activating the System of Preservation through Prayer|Prayers that Move Mountains|Activating the Ministry of Angels through Prayer) \d+$/i,
  "discipleship-manual-series": /^(?:Introduction to Biblical Discipleship|The Goals of Discipleship|Principles of Effective Discipleship) \d+$/i,
  "purpose-series": /^Becoming like Christ pt \d+\.?$/i,
  "priesthood-series": /^(?:The Elements of Priesthood|Features of a Stronger Priesthood|The Place of Sacrifice) \d+$/i,
  "financial-freedom-series": /^The Journey to Financial Freedom \d+ - .+ \d+$/i,
  "the-believers-foundation": /^(?:Laying a Good Foundation|The Purpose of Foundation|Avoiding Foundational Errors|The Imperative of Laying a Righteous Foundation|The Believer’s Foundation – Christ Foundation) \d+$/i,
  "basic-doctrine-series": /^Understanding (?:Redemption|Substitution|Forgiveness) part \d+$/i,
  "wisdom-series": /^(?:Get Wisdom|The Three Types of Wisdom|The Qualities of a Wise Man) \d+$/i,
};

function toRoman(value: number): string {
  if (!Number.isInteger(value) || value < 1 || value > 3999) return String(value);
  let remaining = value;
  let result = "";
  for (const [amount, numeral] of romanDigits) {
    while (remaining >= amount) {
      result += numeral;
      remaining -= amount;
    }
  }
  return result;
}

/** Editorial display only: retain PRM's supplied title in the content record. */
export function displayTeachingTitle({ title, seriesId }: Pick<Teaching, "title" | "seriesId">): string {
  if (!numberedFamilies[seriesId]?.test(title)) return title;
  let display = title;

  // Financial Freedom has both a journey number and an individual part number.
  if (seriesId === "financial-freedom-series") {
    display = display.replace(
      /^The Journey to Financial Freedom (\d+) - /,
      (_, part: string) => `The Journey to Financial Freedom (${toRoman(Number(part))}) - `,
    );
  }

  return display.replace(/\s+(?:(?:part|pt)\s+)?(\d+)\.?$/i, (_, part: string) => ` (${toRoman(Number(part))})`);
}
