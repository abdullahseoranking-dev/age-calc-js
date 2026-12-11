/**
 * age-calc-js: exact age in years, months and days (like Excel's DATEDIF).
 * Zero dependencies. Works in browsers and Node.js.
 * Live demo: https://toolsprobe.com/age-calculator
 * License: MIT
 */

function toDate(value) {
  if (value instanceof Date) return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [y, m, d] = value.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  const d = new Date(value);
  if (isNaN(d)) throw new TypeError('Invalid date: ' + value);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

/**
 * Exact age between two dates.
 * @param {Date|string} birthDate  e.g. '1990-07-04'
 * @param {Date|string} [onDate]   defaults to today
 * @returns {{years:number, months:number, days:number, totalDays:number}}
 */
function age(birthDate, onDate = new Date()) {
  const start = toDate(birthDate);
  const end = toDate(onDate);
  if (start > end) throw new RangeError('Birth date is after the comparison date');

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    // borrow the days of the month before the end month
    const prevMonth = (end.getMonth() + 11) % 12;
    const prevYear = prevMonth === 11 ? end.getFullYear() - 1 : end.getFullYear();
    days += daysInMonth(prevYear, prevMonth);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.round((end - start) / 86400000);
  return { years, months, days, totalDays };
}

/** Day of the week a date fell on, e.g. 'Sunday'. */
function weekday(date, locale = 'en-US') {
  return toDate(date).toLocaleDateString(locale, { weekday: 'long' });
}

/** Date of the next birthday on or after `fromDate`. 29 Feb birthdays use 28 Feb in common years. */
function nextBirthday(birthDate, fromDate = new Date()) {
  const b = toDate(birthDate);
  const from = toDate(fromDate);
  const make = (y) => {
    const d = Math.min(b.getDate(), daysInMonth(y, b.getMonth()));
    return new Date(y, b.getMonth(), d);
  };
  let next = make(from.getFullYear());
  if (next < from) next = make(from.getFullYear() + 1);
  return next;
}

const api = { age, weekday, nextBirthday };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.AgeCalc = api;
