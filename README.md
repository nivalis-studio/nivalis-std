# @nivalis/std

Small helpers shared by Nivalis projects. No dependencies, ESM only.

For arrays, objects, functions and string cases, use [es-toolkit](https://es-toolkit.dev). This package only holds what it does not cover, plus the null checks our projects share.

```sh
pnpm add @nivalis/std
```

```ts
import { formatPrice, httpStatus, slugify } from '@nivalis/std';

formatPrice({ amount: '10.5', currencyCode: 'EUR' }); // '10,50 €'
slugify("Œuvre d'été"); // 'oeuvre-dete'
httpStatus.notFound; // 404
```

## What is inside

| Topic | Exports |
| --- | --- |
| HTTP (also `@nivalis/std/http-status`) | `httpStatus`, `isHttpStatusOk`, `isHttpStatusError` |
| Null checks (also `@nivalis/std/is`) | `nonNullable`, `fieldNonNullable` |
| Durations (also `@nivalis/std/time`) | `parseMs`, `since` |
| Dates | `getDateFromDeltaDays`, `getDaysSince`, `isInThisMonth`, `isToday` |
| Formatting | `formatPrice`, `slugify`, `toHumanCount` |
| Random ids | `generateId`, `generateRandomChar` |
| Geography | `deg2rad`, `haversin`, `EARTH_RADIUS_IN_METERS` |

## Migrating from v2

Replace the removed helpers:

| v2 | v3 |
| --- | --- |
| `group` | `groupBy` from `es-toolkit` |
| `chunk`, `shuffle`, `union`, `uniq`, `omit`, `debounce`, `once`, `isEqual`… | same name in `es-toolkit` |
| `remove(array, item)` | `without` from `es-toolkit` (its `remove` changes the array in place) |
| `difference`, `intersection` with more than two arrays | chain the `es-toolkit` calls, which take two arrays |
| `sleep`, `memo`, `deepMerge` | `delay`, `memoize`, `toMerged` from `es-toolkit` |
| `pick(array)`, `sample(array, size)` | `sample`, `sampleSize` from `es-toolkit` |
| `camel`, `snake`, `dash`, `pascal` | `camelCase`, `snakeCase`, `kebabCase`, `pascalCase` from `es-toolkit` |
| `Mutex`, `Semaphore` | same name in `es-toolkit` |
| `Result`, `ok`, `err` | [neverthrow](https://github.com/supermacro/neverthrow) |
| `Exception`, `SafeJson`, `List`, `Future` | removed, no replacement |

Behaviour changes in the helpers that stay:

- `getDateFromDeltaDays` moves by calendar days, so the local time no longer shifts when the clocks change.
- `slugify` converts `œ`, `æ`, `ß`, `ø` and `ł` instead of dropping them.
- `formatPrice` uses the currency's own number of decimals (none for JPY).
- `toHumanCount(999_999)` returns `1.00 M` instead of `1.00e+3 K`.
- `generateId` and `generateRandomChar` use a cryptographically secure source, up to 16 384 characters.
- CommonJS builds are gone. `require()` needs Node 20.19 or later.

## Development

```sh
bun install
bun run lint && bun run ts && bun run test && bun run build
```
