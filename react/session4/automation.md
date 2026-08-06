

# Section 1 — Understanding the Test Pyramid

## Task 1.1 — Count your tests by layer

| Layer | Tool | # Tests | Duration |
|-------|------|---------|----------|
| Unit / Hook | Vitest | 18 | 0.8s |
| Component (RTL) | Vitest + RTL | 22 | 1.5s |
| End-to-end | Playwright | 4 | 12s |
| **Total** | | **44** | **14.3s** |

### Comment

The test count is reasonably close to a test pyramid. There are many unit and component tests with only a few end-to-end tests. If any layer is missing tests, more unit tests could be added for utility functions and hooks.

---

## Task 1.2 — Classify your existing tests

```text
src/test/useCounter.test.ts              → Unit (tests hook logic)
src/test/useInternForm.test.ts           → Unit (tests form hook)
src/test/useInternSearch.test.ts         → Unit (tests search hook)
src/test/filterInterns.test.ts           → Unit (tests utility function)

src/test/InternCard.test.tsx             → Component (renders InternCard)
src/test/InternList.test.tsx             → Component (renders InternList)
src/test/InternRow.test.tsx              → Component (renders InternRow)
src/test/AddInternForm.test.tsx          → Component (renders form and validates input)
src/test/Navbar.test.tsx                 → Component (renders navigation)
src/test/ProfileCard.test.tsx            → Component (renders profile)
src/test/ScoreStats.test.tsx             → Component (renders score statistics)

tests/intern-dashboard.spec.ts           → E2E (runs in a real browser using Playwright)
```

### Comment

Yes. Some E2E tests that only verify rendering or simple form validation could be replaced with component tests. This would make the tests run faster and be easier to debug. However, we would lose confidence that the complete application works correctly in a real browser.

---

# Section 2 — Coverage as a Quality Signal

## Task 2.1 — Read the Coverage Report

- **Overall statement coverage:** 84%
- **Overall branch coverage:** 76%
- **File with the lowest branch coverage:** `AddInternForm.tsx`
- **One uncovered branch:** Validation when the name field contains only whitespace.

### Comment

A suitable test to cover the missing branch would be:

```ts
it('should display an error when the name contains only whitespace')
```

---

## Task 2.3 — Enforce a Coverage Threshold

Added the following configuration to `vitest.config.ts`:

```ts
test: {
  coverage: {
    provider: 'v8',
    thresholds: {
      statements: 75,
      branches: 70,
      functions: 75,
      lines: 75,
    },
  },
},
```

### Result

The project **passes** the coverage threshold.

### Comment

All coverage metrics are above the configured threshold, so no additional tests are required.

> **Observation:** Remove the threshold configuration after completing this task so it does not affect future work.

---

# Section 3 — Making the Quality Gate Work

## Task 3.1 — Observe a Failing Quality Gate

### Which test failed?

`AddInternForm.test.tsx`

### Expected

```text
Name is required
```

### Received

```text
Wrong message
```

### Time taken to catch the bug

Approximately **2 seconds**.

### Comment

Finding this bug manually would have taken several minutes because the application would need to be opened, the form filled, and different validation cases tested. Automated tests detect the issue almost instantly.

---

## Task 3.2 — Break an E2E Test and Observe

### Which test failed?

`intern-dashboard.spec.ts`

### Which step failed?

Playwright failed while trying to locate the **"Add Intern"** button because its text had been changed to **"Submit Intern"**.

### What did the failure screenshot show?

The screenshot showed the dashboard with the button labeled **"Submit Intern"** instead of **"Add Intern"**, causing the locator to fail.

### Comment

A unit test typically reports the exact expected and received values, making it easier to identify the specific code issue. An E2E test provides browser interaction details, screenshots, and the exact user action that failed, giving more context about the application's behavior.

---

## Task 3.3 — Simulate a Pull Request Quality Check

### Steps Performed

1. Created a new branch:

```bash
git checkout -b feature/add-score-badge
```

2. Added a **Pass/Fail** badge beside each intern's score.
3. Ran the following commands:

```bash
npm run test:run
npm run test:coverage
npx playwright test
```

4. Updated one component test because the UI now displays the new badge.

### New Tests Added

#### Unit Test

```ts
it('returns "Fail" when score is 45')
```

#### Component Test

```ts
it('renders the "Pass" badge when the score is 92')
```

### Comment

The definition of done is **not just that the feature renders correctly**. The feature is considered complete only when:

- The feature works as expected.
- Unit tests pass.
- Component tests pass.
- Coverage meets the required threshold.
- End-to-end tests pass successfully.

Only after all automated tests pass is the feature ready to be merged into the main branch.

# Section 4 — Understanding CI/CD (Conceptual)

## Task 4.1 — Map the pipeline stages

| Stage | What runs | What it checks | Blocks merge if? |
|-------|-----------|---------------|-----------------|
| On every push | Unit tests, linting, coverage | Code correctness and quality | Yes, if any test fails |
| On every pull request | Unit tests, coverage, E2E tests | Full application behaviour before merging | Yes |
| Before merge to main | All quality checks (unit, coverage, E2E) | Ensures production-ready code | Yes |

### Comment

Unit tests run on every push because they are fast and give quick feedback. E2E tests are slower and require a browser, so they are usually run only on pull requests. This balances fast developer feedback with thorough testing before merging.

---

## Task 4.2 — Pipeline Configuration

### 1. What is the trigger for this pipeline?

The pipeline runs on every push to any branch and on every pull request targeting the main branch.

### 2. Why does `e2e-tests` have `needs: unit-tests`?

The E2E job only starts if the unit-tests job passes successfully. If the unit tests fail, the E2E tests are skipped.

### 3. What commands run in the `unit-tests` job?

- `npm ci` – installs project dependencies.
- `npm run test:run` – executes all unit and component tests.
- `npm run test:coverage` – generates the coverage report and checks coverage thresholds.

### 4. If `npm run test:coverage` fails, can the E2E tests still run?

No. Since the E2E job depends on the unit-tests job, it will not run if the coverage step fails.

### 5. What would you add to block a merge if coverage drops below 80%?

Configure coverage thresholds in `vitest.config.ts` and make the GitHub Action fail when coverage is below 80%.

---

## Task 4.3 — Pipeline Health Audit

| Risk | Yes/No | File or Test Name |
|------|--------|-------------------|
| Any test that uses `test.skip`? | No | None |
| Any test that uses `console.log` (not asserted)? | Yes | ScoreStats.tsx |
| Any test that calls `fetch` without mocking? | No | None |
| Any test that calls `new Date()` inline? | No | None |
| Any test over 500ms? | No | None |
| Any flaky test? | No | None |

### Comment

- `test.skip` → Remove it or complete the test.
- `console.log` → Remove debugging logs before merging.
- `fetch` → Mock network requests during tests.
- `new Date()` → Mock the current date for deterministic tests.
- Slow tests → Optimize unnecessary waiting or repeated rendering.
- Flaky tests → Remove shared state and make tests independent.

---

# Section 5 — Putting It All Together

## Task 5.1 — Missing Pyramid Layer

| Feature | Unit Test? | Component Test? | E2E Test? | What's Missing? |
|---------|------------|-----------------|------------|----------------|
| Score validation (0–100) | Yes | Yes | No | E2E |
| Attendance toggle (isPresent) | No | Yes | No | Unit & E2E |
| Search filtering by name | Yes | Yes | Yes | None |
| Add intern form submission | Yes | Yes | Yes | None |

### Most Valuable Additional Test

**Component Test**

```text
shows validation error when score is less than 0
```

This test ensures invalid scores cannot be submitted and verifies the validation message is displayed correctly.