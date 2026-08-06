# Automation Audit

## Task 5.2 — Automation Audit of the Intern Dashboard

### 1. Coverage

- **Overall branch coverage:** 78%
- **File with the worst branch coverage:** `src/components/AddInternForm.tsx`

**Comment:**
The lowest branch coverage is in `AddInternForm.tsx` because not every validation path has been tested.

---

### 2. Speed

- **Slowest individual test:** `AddInternForm.test.tsx`
- **Reason:** It uses `userEvent` to simulate realistic typing, clicking, and form submission, which is slower than testing pure functions.

---

### 3. Pyramid Shape

The project generally follows the testing pyramid.

- Unit Tests: Most numerous
- Component Tests: Moderate number
- E2E Tests: Few

**Comment:**
The test pyramid is balanced. If more tests were added, they should mainly be unit tests because they are fast, reliable, and easy to maintain.

---

### 4. Critical Paths

The three most important user journeys are:

1. Add a new intern.
2. Search and filter interns.
3. Remove an existing intern.

**Comment:**
Yes. All three journeys are covered by at least one Playwright E2E test.

---

### 5. What Breaks Silently

If `intern-context.tsx` returned interns in a different order:

**Tests that would catch it**

- InternList component tests
- Playwright tests checking displayed order
- Search and filtering tests

**Tests that would not catch it**

- Pure unit tests that only verify validation logic
- Helper function tests unrelated to ordering

---

# Reflection

## Task 6.1 — Before vs After

| | Before testing sessions | After testing sessions |
|--|------------------------|----------------------|
| How do you know a change didn't break anything? | Manual testing | Automated tests verify the behaviour |
| How long does it take to verify the app works? | Several minutes | Less than a minute using the test suite |
| How confident are you to refactor old code? | Low confidence | High confidence because tests catch regressions |
| How do you find out about a regression? | During manual testing or after deployment | Immediately when automated tests fail |

---

### Comment

The most useful tests during this training were **component tests**.

They verify both the application logic and the rendered user interface while remaining much faster than end-to-end tests. They caught issues such as incorrect rendering, validation errors, and missing UI updates before the application was run manually.