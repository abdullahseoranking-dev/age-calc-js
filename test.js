const assert = require('assert');
const { age, weekday, nextBirthday } = require('./age');

assert.deepStrictEqual(age('2000-01-15', '2026-12-11'), { years: 26, months: 10, days: 26, totalDays: 9827 });
assert.deepStrictEqual(age('1990-07-31', '1990-08-30').months, 0);
assert.strictEqual(age('2004-02-29', '2026-02-28').years, 21);
assert.strictEqual(age('2004-02-29', '2026-03-01').years, 22);
assert.strictEqual(age('1990-12-11', '2026-12-11').years, 36);
assert.strictEqual(age('1990-12-12', '2026-12-11').years, 35);
assert.strictEqual(weekday('1951-04-22'), 'Sunday');
assert.strictEqual(weekday('2000-01-01'), 'Saturday');
assert.strictEqual(nextBirthday('1990-12-25', '2026-12-11').toDateString(), new Date(2026, 11, 25).toDateString());
assert.strictEqual(nextBirthday('1990-01-05', '2026-12-11').toDateString(), new Date(2027, 0, 5).toDateString());
assert.throws(() => age('2030-01-01', '2026-01-01'), RangeError);
console.log('All tests passed');
