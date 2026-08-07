# Encapsulation Activity Answers

## Section 1 --- Answers

### 1. Which fields would a caller legitimately need to read? Which should never be visible?

-   Legitimately read: None directly; callers should use public methods
    such as `getAll()` and `getById()`.
-   Never visible: `interns`, `apiUrl`, `lastFetchedAt`, `_localCache`.

### 2. Which methods are internal helpers?

-   `_buildUrl()`
-   `_updateCache()`

### 3. Which module-level exports should not be exported?

-   `API_KEY`
-   `DEFAULT_LIMIT`

### 4. If moving from REST API to local JSON?

-   Change API URL, `fetch()` logic, and `_buildUrl()`.
-   Callers would not break because they use the public interface.

### Description

-   Identified encapsulation violations.
-   Recommended private fields and helper methods.
-   Explained how encapsulation protects callers from implementation
    changes.

------------------------------------------------------------------------

## Section 2 --- Summary

-   Refactored to use `#` private fields.
-   Public API: `loadAll()`, `getAll()`, `getById()`.
-   Helper methods made private.
-   `getAll()` returns `readonly Intern[]`.

### Description

-   Used `#` private fields.
-   Exposed only required methods.
-   Prevented mutation through `readonly` return type.

------------------------------------------------------------------------

## Section 3 --- Answers

### updateScore Requirements

-   Throws `RangeError` if score is outside 0--100.
-   Throws `Error("Intern not found")` if ID does not exist.
-   Updates score without exposing internal state.

### Test Requirements

-   Verify invalid scores throw `RangeError`.
-   Verify missing intern throws `Error`.
-   Verify behavior using only `updateScore()`, `getById()`, and
    `getAll()`.

### Description

-   Added validated score updates.
-   Preserved encapsulation.
-   Tests use only the public interface.

------------------------------------------------------------------------

## Section 4 --- Answers

### Task 4.1

-   Internal helpers in `utils.ts` should not be exported.

### Task 4.2

Created a barrel file:

``` ts
export {
  validateInternForm,
  createIntern,
  getRoleLabel,
  calculateAverageScore,
  getScoreLabel,
  filterInterns,
  sortInternsByScore,
} from './intern-service';

export { InternTracker } from './intern-tracker';

export type {
  Intern,
  InternFormState,
} from '../types/intern';
```

### Task 4.3

Updated imports from:

``` ts
import { validateInternForm } from '../services/intern-service';
```

to:

``` ts
import { validateInternForm } from '../services';
```

### Description

-   Created a barrel file.
-   Updated imports to use the barrel.
-   Kept internal helpers private.

------------------------------------------------------------------------

## Section 5 --- Answers

### 1. Could Set be replaced with Map without changing the interface?

Yes. The implementation can change without affecting callers because
they rely only on the public interface.

### 2. What if the raw Set were exposed?

Callers could add, delete, or clear attendees directly, bypassing
validation and breaking encapsulation.

### Description

-   Designed the interface first.
-   Used private storage.
-   Allowed implementation changes without affecting callers.
