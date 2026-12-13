# roc-date

Convert between ROC (Minguo, 民國) and Gregorian dates, with the weekday
in Traditional Chinese. No network, no dependencies.

```js
import { rocToGregorian, gregorianToRoc, parseRocDate } from 'roc-date';
rocToGregorian(113, 1, 1);
// { year: 2024, month: 1, day: 1, iso: '2024-01-01', weekday: '星期一' }
gregorianToRoc(2024, 2, 29).text; // '民國113年2月29日'
parseRocDate('113/01/01').iso;    // '2024-01-01'
```

Invalid calendar dates (for example ROC 112-02-29) throw a `RangeError`.

## Test

```bash
npm test
```

## License

MIT
