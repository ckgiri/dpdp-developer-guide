// When may personal data be erased? See guide/05-retention-and-erasure.md.
// This follows our reading of Section 8(7) and Rule 8. Confirm it with a lawyer.

const HOUR = 60 * 60 * 1000;

export function addYears(date, years) {
  const result = new Date(date);
  const month = result.getUTCMonth();
  result.setUTCFullYear(result.getUTCFullYear() + years);
  // 29 February plus one year becomes 1 March, so the full period has passed.
  if (result.getUTCMonth() !== month) result.setUTCDate(1);
  return result;
}

const latest = (...dates) => new Date(Math.max(...dates.filter(Boolean).map(Number)));

// Call this when consent is withdrawn, or when the purpose is over.
// otherLawUntil: the date another law, such as tax law, makes you keep the data until.
export function erasurePlan({ endedAt, lastProcessedAt, otherLawUntil }) {
  return {
    stopUsingAt: endedAt,
    eraseAt: latest(endedAt, addYears(lastProcessedAt, 1), otherLawUntil),
  };
}

// Only for the large platforms in the Third Schedule.
// rulesCommencedAt: ask your lawyer which date applies to you.
export function inactivityErasure({ lastContactAt, rulesCommencedAt }) {
  const eraseAt = addYears(latest(lastContactAt, rulesCommencedAt), 3);
  return { warnUserBy: new Date(eraseAt.getTime() - 48 * HOUR), eraseAt };
}
