# Engineering Principles --- Separation of Concerns (Session 1)

## Task 1.1

``` ts
// src/contexts/intern-context.tsx
// Job: "This file manages the intern state and provides it through React Context."
// Concerns mixed (if any): State management, business logic, validation, filtering, object creation.

// src/hooks/useInternForm.ts
// Job: "This hook manages the intern form state and submission."
// Concerns mixed (if any): Form state and validation.

// src/hooks/useInternSearch.ts
// Job: "This hook manages the search query and returns filtered interns."
// Concerns mixed (if any): Search state and filtering logic.

// src/components/SummaryBar.tsx
// Job: "This component displays summary information about interns."
// Concerns mixed (if any): None.

// src/components/AddInternForm.tsx
// Job: "This component renders the UI for adding a new intern."
// Concerns mixed (if any): UI rendering and event handling.
```

**Comment:**

`intern-context.tsx` mixes the most concerns.

Concerns identified: - React Context management - State management -
Business logic - Validation - Object creation - ID generation - Score
rounding - Filtering logic

------------------------------------------------------------------------

## Task 1.2

### Snippet A

  ------------------------------------------------------------------------------------------------------------
  Code                                     Current Layer                Should Be             Why
  ---------------------------------------- ---------------------------- --------------------- ----------------
  `if (!form.name.trim())`                 Context                      Service               Validation is
                                                                                              business logic.

  `const id = Date.now()`                  Context                      Service               Entity creation
                                                                                              belongs in the
                                                                                              service layer.

  `const score = Math.round(form.score)`   Context                      Service               Data
                                                                                              transformation
                                                                                              belongs in the
                                                                                              service layer.

  `setInterns(...)`                        Context                      Repository            State updates
                                                                                              belong in the
                                                                                              repository
                                                                                              layer.
  ------------------------------------------------------------------------------------------------------------

### Snippet B

  Question         Answer
  ---------------- ----------------------------------------------
  Current layer    UI Component
  Should live in   Repository/Data layer
  Why              Components should render UI, not fetch data.

### Snippet C

  Question         Answer
  ---------------- ----------------------------------------------------------
  Current layer    Utility
  Should live in   UI/Presentational layer
  Why              Returning JSX is presentation logic, not business logic.

### Snippet D

  Question         Answer
  ---------------- ---------------------------------------
  Current layer    Context
  Should live in   Service layer
  Why              Filtering is reusable business logic.

**Comment:**

There are **4 distinct concerns** in Snippet A: 1. Validation 2. ID
generation 3. Data transformation (score rounding) 4. State management

The concern requiring the most setup when testing is the **state update
(`setInterns`)**, since it depends on React.

------------------------------------------------------------------------

## Task 2.1

### Observation

Each service-layer test needs only a few lines of Arrange because the
functions are pure.

None of the tests require: - `vi.mock` - `renderHook` - `render`

------------------------------------------------------------------------

## Task 2.2

**Comment:**

The service layer should have no React imports because it should contain
only pure business logic. This keeps it reusable, independent of React,
and easy to test. If it imported React, the tests would require
React-specific setup and become more complex.

------------------------------------------------------------------------

## Task 3.1

**Comment:**

No, none of the tests in `intern-repository.test.ts` use `vi.mock`
because the repository only manages local React state and has no
external dependencies to mock.

**Comment:**

The repository tests verify React state management using hooks, while
the service tests verify pure business logic. The service layer is
simpler to test because it doesn't depend on React or hooks.

Comment:

A presentational component should not import from the service layer directly. The container component should call the service and pass the computed data to the presentational component through props.

Comment:

If the presentational component imports the service directly, its tests must also verify business logic. If the container calls the service and passes the result as props, the presentational component can be tested with simple props, making it easier to test.

Task 5.2

Comment:

useInternForm now belongs to the coordination hook layer. It is neither a service nor a repository because it coordinates form state, validation, and submission between the UI and the service layer.

# Section 6 — Architecture Map

## Task 6.1 — Draw the dependency diagram

```text
AddInternForm.tsx
└── calls useInternForm
    ├── calls validateInternForm (service)
    └── calls addIntern (injected)

InternProvider
├── calls createIntern (service)
├── calls calculateAverageScore (service)
└── calls useInternRepository
    └── manages React state

SummaryBarContainer
├── calls calculateAverageScore (service)
└── passes props to SummaryBar

SummaryBar
└── renders UI from props
```

**Comment:**

No. All dependencies point downward from the UI layer to the wiring, service, and repository layers. There are no circular dependencies.

---

## Task 6.2 — The one-sentence test (revisited)

```ts
// src/contexts/intern-context.tsx
// AFTER: "This file wires the service and repository layers together and provides the context."

// src/hooks/useInternForm.ts
// AFTER: "This hook coordinates form state, validation, and submission."

// src/hooks/useInternSearch.ts
// AFTER: "This hook manages the search query and delegates filtering to the service layer."

// src/components/SummaryBar.tsx
// AFTER: "This component displays summary information provided through props."

// src/components/AddInternForm.tsx
// AFTER: "This component renders the form UI and delegates logic to the form hook."
```

**Comment:**

Yes. Every file has a clearer single responsibility after the refactor. The hardest file to describe in one sentence is `useInternForm.ts` because it coordinates interactions between the UI and the service layer while remaining separate from both.