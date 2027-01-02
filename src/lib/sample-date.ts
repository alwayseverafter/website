/**
 * Wedding dates for the sample couples.
 *
 * They used to be written out in full, and a full date expires: from 15
 * December 2026 the homepage was inviting people to a wedding that had already
 * happened. Only the day and month are written down now, and the year follows
 * from the day the site was built.
 *
 * The build day, not the visitor's clock. These pages are prerendered, so a
 * year worked out in the browser could disagree with the HTML it hydrates.
 * `next.config.ts` inlines one value into both. The fallback is for tests,
 * which do not go through Next.
 */
export const BUILD_DAY = process.env.AEA_BUILD_DAY ?? new Date().toISOString().slice(0, 10);

/** How long a deploy can sit before a sample date could pass. */
const LEAD_DAYS = 180;
const DAY = 86_400_000;

/** The first "MM-DD" that falls at least `LEAD_DAYS` after `from`, as an ISO date. */
export function upcoming(monthDay: string, from: string = BUILD_DAY): string {
  const earliest = new Date(Date.parse(`${from}T12:00:00Z`) + LEAD_DAYS * DAY)
    .toISOString()
    .slice(0, 10);
  const year = Number(earliest.slice(0, 4));
  const candidate = `${year}-${monthDay}`;
  return candidate >= earliest ? candidate : `${year + 1}-${monthDay}`;
}
