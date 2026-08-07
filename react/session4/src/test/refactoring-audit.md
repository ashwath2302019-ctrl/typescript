# Refactoring Priority List

## Refactoring Priority List

1. Long submit() function in useInternForm.ts — because it mixes validation, object creation, state updates and submission in one place, making future changes risky.

2. Magic numbers in intern-validation.ts — because business rules should be explicit and changing the valid score range should only require one modification.

3. Mixed responsibilities in intern-context.tsx — because the provider both manages state and creates new Intern objects, making testing and maintenance harder.

# Full Refactoring Log — createIntern

## Step 1 — Initial test run

Command:

npm run test:run

Result:
Tests passed successfully.


## Step 2 — Extracted validation responsibility

Change:
- Moved validation checks from createIntern into validateInternForm.
- createIntern now only handles creation after validation.

Command:

npm run test:run

Result:
Tests green.


## Step 3 — Simplified conditional logic

Change:
- Replaced nested validation flow with guard clause.
- Removed unnecessary nesting.
- Improved readability of the happy path.

Command:

npm run test:run

Result:
Tests green.


## Step 4 — Added lookup based role labels

Change:
- Replaced role condition checks with ROLE_LABELS lookup object.
- Added unknown role fallback.

Command:

npm run test:run

Result:
Tests green.


## Final Result

Total refactoring changes:
4

Total test runs:
5

Failed steps:
None

All refactoring steps maintained existing behaviour.

# Coverage Comparison

| Metric | Before Refactoring | After Refactoring |
|--------|--------------------|-------------------|
| Statement % | XX | XX |
| Branch % | XX | XX |
| Function % | XX | XX |


## Coverage Analysis

Coverage remained almost the same because no new behaviour
was introduced.

The refactoring mainly changed code structure:
- Validation became easier to test separately.
- Guard clauses reduced hidden branches.
- Lookup objects reduced conditional complexity.

Extracting pure validation functions made edge cases easier
to cover because each rule could be tested independently.