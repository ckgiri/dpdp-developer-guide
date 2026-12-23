// Breach reporting under Rule 7. See guide/07-breaches.md.

const HOUR = 60 * 60 * 1000;

const REQUIRED = {
  user: ["description", "consequences", "measuresTaken", "safetySteps", "contact"],
  boardFirst: ["description", "extent", "timing", "location", "likelyImpact"],
  boardDetailed: [
    "updatedDescription", "causes", "measuresTaken",
    "findingsOnCause", "preventionSteps", "userNoticeReport",
  ],
};

// The 72 hours start when you become aware of the breach.
export function detailedReportDueBy(awareAt) {
  return new Date(awareAt.getTime() + 72 * HOUR);
}

// Returns the fields that are still empty for a report type.
export function missingFields(type, report) {
  if (!REQUIRED[type]) throw new Error(`Unknown report type: ${type}`);
  return REQUIRED[type].filter((field) => !report[field]);
}
