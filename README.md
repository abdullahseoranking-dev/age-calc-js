# age-calc-js

Tiny, zero-dependency JavaScript helper to calculate **exact age in years, months and days**, like Excel's `DATEDIF`. Works in the browser and in Node.js.

It handles the awkward cases:

- birthdays later in the year (no "off by one year" bug from `YEAR(today) - YEAR(dob)`)
- month-end dates (31st to 30th)
- 29 February birthdays

## Install

Copy `age.js` into your project. No build step, no dependencies.

## Usage

```js
const { age, weekday, nextBirthday } = require('./age');

age('2000-01-15', '2026-12-11');
// { years: 26, months: 10, days: 26, totalDays: 9827 }

weekday('1951-04-22');            // 'Sunday'
nextBirthday('1990-12-25');       // Date of the next 25 December
```

In the browser, include the script and use `window.AgeCalc.age(...)`.

## API

| Function | Returns |
| --- | --- |
| `age(birthDate, onDate = today)` | `{ years, months, days, totalDays }` |
| `weekday(date, locale = 'en-US')` | Day name, e.g. `'Saturday'` |
| `nextBirthday(birthDate, fromDate = today)` | `Date` of the next birthday (29 Feb uses 28 Feb in common years) |

Dates can be `Date` objects or `YYYY-MM-DD` strings.

## Tests

```bash
node test.js
```

## Live demo

The same logic powers the free [Age Calculator](https://toolsprobe.com/age-calculator) on [ToolsProbe](https://toolsprobe.com), a set of free browser tools with no sign-up.

## License

MIT
