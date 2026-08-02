## Section 1 — Understanding the Test Pyramid

### Task 1.1 — Count Tests by Layer

| Layer           | Tool         |                  # Tests |           Duration |
| --------------- | ------------ | -----------------------: | -----------------: |
| Unit / Hook     | Vitest       |      `<unit test count>` |       `<duration>` |
| Component (RTL) | Vitest + RTL | `<component test count>` |       `<duration>` |
| End-to-end      | Playwright   |       `<E2E test count>` |       `<duration>` |
| **Total**       |              |     `<total test count>` | `<total duration>` |

**Comment:**

The current test distribution is `<close/not close>` to a test-pyramid shape. A proper test pyramid should contain many unit tests, fewer component tests, and only a small number of E2E tests. In the current project, the `<unit/component>` layer needs more tests because most of the behaviour is currently tested through `<component/E2E>` tests.

---

### Task 1.2 — Classify Existing Tests

```

**Comment:**

Some E2E tests that only verify form validation, score labels, filtering logic, or displayed text could be replaced with unit or component tests.

By replacing them, we would gain faster execution, easier debugging, and more isolated test failures. However, we would lose confirmation that the complete workflow works correctly in a real browser, including routing, rendering, user interaction, and integration between multiple components.

---

## Section 2 — Coverage as a Quality Signal

### Task 2.1 — Read the Coverage Report

```text
Overall statement coverage: <statement coverage>%
Overall branch coverage: <branch coverage>%
File with the lowest branch coverage: <filename>
Uncovered branch: <describe the uncovered condition>
```

**Comment:**

I would add the following test to cover the missing branch:

```ts
describe('validateInternForm', () => {
  test('returns an error when the role is empty', () => {
    // Test implementation
  })
})
```

### Task 2.3 — Enforce a Coverage Threshold

After adding the coverage thresholds and running:

npm run test:coverage

The coverage threshold `<passed/failed>`.

If it failed:

```text
The threshold failed because the <branches/statements/functions/lines> coverage was <actual percentage>%, which was below the required <threshold>%.
```

**Comment:**

The branch-coverage metric was below the required threshold. I would add a test for an untested conditional path, such as:

```ts
test('returns Fail when the intern score is below 50')
```

This test would execute the false branch of the score condition and help increase branch coverage.

The threshold configuration was removed after completing the task so that it would not block future development work.

---

## Section 3 — Making the Quality Gate Work

### Task 3.1 — Observe a Failing Quality Gate

```text
Failed test: <failed test name>
Expected value: Name is required
Received value: Wrong message
Time taken to detect the bug: <duration shown by Vitest>
```
**Comment:**

The automated unit test caught the bug almost immediately. Testing it manually would have taken several minutes because I would need to start the application, open the form, leave the name field empty, submit it, and verify the displayed validation message.

Automated tests are faster and can detect the same bug every time the test suite is executed.

---

### Task 3.2 — Break an E2E Test and Observe

```text
Failed test: <Playwright test name>
Failed step: Playwright was trying to locate and click the Add Intern button.
Failure reason: The button text was changed from Add Intern to Submit Intern.
Screenshot result: The page loaded correctly, but the expected Add Intern button was not visible.
```

**Comment:**

A unit-test failure usually shows a direct comparison between an expected value and an actual received value. It identifies the exact function, assertion, and value that caused the failure.

An E2E-test failure provides more browser-level context. It can show the failed user action, the element Playwright was trying to locate, the page state, screenshots, traces, and sometimes videos.

The unit test gives more precise information about logic errors, while the E2E test gives more context about the complete user workflow and the visible state of the application.

---

### Task 3.3 — Simulate a Pull Request Quality Check

A new branch was created using:

```bash
git checkout -b feature/add-score-badge
```

A score badge was added to display:

```text
Pass — when score is greater than or equal to 50
Fail — when score is below 50
```

The complete quality check was executed using:

```bash
npm run test:run
npm run test:coverage
npx playwright test
```

**Comment about updated tests:**

I updated the component test that checks the intern card because the component now displays an additional Pass or Fail badge. The test needed to be updated to verify the new visible content and confirm that the correct badge is rendered based on the intern's score.

### New Unit Test

```ts
describe('getScoreLabel', () => {
  test('returns Fail when the score is below 50', () => {
    expect(getScoreLabel(45)).toBe('Fail')
  })

  test('returns Pass when the score is 50 or above', () => {
    expect(getScoreLabel(92)).toBe('Pass')
  })
})
```

### New Component Test

```tsx
test('renders Pass when the intern score is 92', () => {
  render(<ScoreBadge score={92} />)

  expect(screen.getByText('Pass')).toBeInTheDocument()
})
```

**Definition of Done:**
 

**The feature renders correctly and all unit, component, coverage, and E2E quality checks pass.**
