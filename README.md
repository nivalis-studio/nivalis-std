# @nivalis/std

Small helpers shared by Nivalis projects. No dependencies, ESM only.

For arrays, objects, functions and string cases, use [es-toolkit](https://es-toolkit.dev). This package only holds what it does not cover, plus the null checks our projects share.

```sh
pnpm add @nivalis/std
```

```ts
import { httpStatus, parseMs, slugify } from '@nivalis/std';

parseMs(90_000); // '1m30s'
slugify("Œuvre d'été"); // 'oeuvre-dete'
httpStatus.notFound; // 404
```

## What is inside

| Topic | Exports |
| --- | --- |
| HTTP (also `@nivalis/std/http-status`) | `httpStatus` |
| Null checks (also `@nivalis/std/is`) | `nonNullable` |
| Durations (also `@nivalis/std/time`) | `parseMs`, `since` |
| Strings | `slugify` |
| Random ids | `generateId`, `generateRandomChar` |
| Geography | `deg2rad`, `haversin`, `EARTH_RADIUS_IN_METERS` |

## Migrating from v2

Replace the removed helpers:

| v2 | v3 |
| --- | --- |
| `group` | `groupBy` from `es-toolkit` |
| `chunk`, `shuffle`, `union`, `uniq`, `omit`, `debounce`, `once`, `isEqual`… | same name in `es-toolkit` |
| `remove(array, item)` | `without` from `es-toolkit` (removes every match, not only the first; es-toolkit's own `remove` changes the array in place) |
| `difference`, `intersection` with more than two arrays | chain the `es-toolkit` calls, which take two arrays |
| `sleep` | `delay` from `es-toolkit` |
| `memo` | `memoize` from `es-toolkit`, only for functions with one argument; objects are compared by reference |
| `deepMerge` | `toMerged` from `es-toolkit` (merges arrays by index, `deepMerge` replaced them) |
| `pick(array)`, `sample(array, size)` | `sample`, `sampleSize` from `es-toolkit` |
| `camel`, `snake`, `dash`, `pascal` | `camelCase`, `snakeCase`, `kebabCase`, `pascalCase` from `es-toolkit` (for `helloWorld`, v2 returned `HelloWorld`, `_hello_world`, `-hello-world`, `Helloworld`) |
| `Mutex`, `Semaphore` | same name in `es-toolkit`, different API: `await acquire()`, then `release()` in a `finally` |
| `Result`, `ok`, `err` | [neverthrow](https://github.com/supermacro/neverthrow) |
| `formatPrice`, `toHumanCount` | `Intl.NumberFormat` with `style: 'currency'` or `notation: 'compact'` |
| `getDateFromDeltaDays`, `getDaysSince`, `isInThisMonth`, `isToday`, `fieldNonNullable`, `isHttpStatusOk`, `isHttpStatusError`, `Exception`, `SafeJson`, `List`, `Future` | removed, no replacement |

Only the `/http-status`, `/is` and `/time` subpaths remain. Import everything else from `@nivalis/std`.

Behaviour changes in the helpers that stay:

- `slugify` converts `œ`, `æ`, `ß`, `ø` and `ł` instead of dropping them.
- `generateId` and `generateRandomChar` use a cryptographically secure source, up to 16 384 characters.
- CommonJS builds are gone. `require()` needs Node 20.19 or later.

## Development

```sh
bun install
bun run lint && bun run ts && bun run test && bun run build
```
