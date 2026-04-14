/**
 * Parse date strings in various formats to a UTC Date object.
 */
export function parseDate(dateStr: string): Date | null {
  if (!dateStr) return null;

  // DD/MM/YYYY or DD-MM-YYYY
  const dmy = dateStr.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/);
  if (dmy) {
    let [, d, m, y] = dmy;
    let yearNum = parseInt(y);
    if (yearNum < 100) yearNum += 2000;
    const dayNum = parseInt(d);
    const monthNum = parseInt(m);
    if (monthNum < 1 || monthNum > 12 || dayNum < 1 || dayNum > 31) return null;
    const result = new Date(Date.UTC(yearNum, monthNum - 1, dayNum));
    if (result.getUTCDate() !== dayNum || result.getUTCMonth() !== monthNum - 1) return null;
    return result;
  }

  // ISO with time (2012-10-05T00:00:00 or 2012-10-05T00:00:00.000Z)
  const isoWithTime = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})T/);
  if (isoWithTime) {
    const result = new Date(Date.UTC(+isoWithTime[1], +isoWithTime[2] - 1, +isoWithTime[3]));
    if (result.getUTCDate() !== +isoWithTime[3] || result.getUTCMonth() !== +isoWithTime[2] - 1) return null;
    return result;
  }

  // ISO date only (YYYY-MM-DD)
  const iso = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) {
    const result = new Date(Date.UTC(+iso[1], +iso[2] - 1, +iso[3]));
    if (result.getUTCDate() !== +iso[3] || result.getUTCMonth() !== +iso[2] - 1) return null;
    return result;
  }

  return null;
}

/** Format a Date to DD/MM/YYYY for display */
export function formatDateDisplay(dateStr: string): string {
  const date = parseDate(dateStr);
  if (!date) return dateStr;
  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const year = date.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

/** Convert a YYYY-MM-DD (from input[type=date]) to ISO 8601 for the API */
export function toISODateString(dateStr: string): string {
  const date = parseDate(dateStr);
  if (!date) return dateStr;
  return date.toISOString();
}

/** Extract YYYY-MM-DD from any date string (for input[type=date] value) */
export function toInputDateValue(dateStr: string): string {
  const date = parseDate(dateStr);
  if (!date) return dateStr;
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
