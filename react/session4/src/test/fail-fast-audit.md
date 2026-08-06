# Silent Failure Priority List

1. Empty catch block in intern-context.tsx — risk: failed API requests appear as an empty intern list. Users cannot know whether there are no interns or the system failed.

2. Empty array fallback in useInternSearch.ts — risk: search failures appear as "no results found", causing incorrect UI behaviour and difficult debugging.

3. Default values (|| '', ?? 0) in intern-validation.ts — risk: missing required values become valid-looking data and create invalid intern records.

---

# Guard Clause Order — validateInternForm

Before:

1. Check field format after creating intermediate values
2. Check score range
3. Check required values

After:

1. null/undefined check
2. type check
3. range/format check
4. business rule check

Reason for reordering:

Guard clauses should execute from cheapest to most expensive. Basic existence
and type checks require almost no processing, while business rules such as
duplicate checking may require additional computation. Moving guards to the top
prevents unnecessary work and makes failures happen immediately.

## Guard Clause Order — validateInternForm

Before:

1. Format/range validation
2. Required field validation
3. Business validation

After:

1. null/undefined check
2. type check
3. range/format check
4. business rule check

Reason for reordering:

Guards are ordered from cheapest to most expensive.
Checking whether a value exists and its type requires minimal processing.
Range and format checks happen next.
Expensive checks such as duplicate validation should run only after basic
validation passes.

## Guard Clause Order — validateInternForm

Before:

1. Check name empty
2. Check score range

After:

1. null/undefined check
2. type check
3. range/format check
4. business rule check

Reason for reordering:

Basic existence and type checks are cheaper than range and business rules.
The function now fails immediately when required data is missing instead of
performing further validation on invalid input.

## 2am Test — validateInternForm

Error message:
"validateInternForm: score must be 0-100, got: -5"

What I know from this message alone:

- Which function failed: validateInternForm
- What rule failed: score must be between 0 and 100
- What value was received: -5

What I would do next without reading any code:

- Find the caller passing -5
- Check whether it came from user input, API data, or incorrect state

Would the original message "Score must be 0–100" have been enough?

No. It explains the rule but does not show the received value or function
where the error happened.

## API Boundary Validation

Not applicable currently.

The intern dashboard does not receive intern data from an API.
Intern data enters through local form submission, where validation is already
performed before adding data to state.

If an API layer is added later, validateInternResponse should run immediately
after parsing the response and before updating state.