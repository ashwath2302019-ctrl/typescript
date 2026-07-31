/*
Snippet A

Pattern:
Hard-coded dependencies and nondeterministic values.

Problem:
Date.now() and Math.random() return changing values. The caller cannot control
the time or random number, so the exact output is difficult to predict.

FIRST principles violated:

Repeatable:
The function can produce a different result every time it is called.

Independent:
The function depends directly on global time and random-number sources.

Fix:
Accept the time source and random source as parameters. Tests can then inject
fixed functions that return predictable values.
*/

function generateInternId(): string {
  return `intern-${Date.now()}-${Math.random()}`
}

/*
Snippet B

Pattern:
Hard-coded dependency and side effect.

Problem:
The function directly imports analyticsClient and calls its log() method.
A unit test depends on the real imported analytics service unless the module
is mocked.

FIRST principles violated:

Independent:
The function is directly connected to an external analytics dependency.

Fast:
A real analytics service may involve slow network communication.

Repeatable:
The result may depend on whether the analytics service is available.

Fix:
Pass the analytics client as a function parameter. During testing, provide
a controlled fake analytics client.
*/

import { analyticsClient } from '../services/analytics'

function trackPageView(page: string): void {
  analyticsClient.log(page)
}

/*
Snippet C

Pattern:
Does too many things, has side effects, and uses hard-coded dependencies.

Problem:
The function performs several unrelated responsibilities:

1. It sends an HTTP request.
2. It redirects the browser.
3. It writes to localStorage.
4. It reads the current date and time.
5. It writes a message to the console.

FIRST principles violated:

Fast:
A real fetch request can be slow.

Independent:
The function depends on fetch, window, localStorage, Date, and console.

Repeatable:
The request result and current date may change between runs.

Self-validating:
When the function fails, it may be difficult to identify which responsibility
caused the failure.

Fix:
Separate payload preparation from side effects. Make payload preparation a
pure function. Inject fetch into the request function. Keep browser navigation
and localStorage inside the component or caller.
*/

async function saveAndRedirect(
  data: InternFormState
): Promise<void> {
  await fetch('/api/interns', {
    method: 'POST',
    body: JSON.stringify(data),
  })

  window.location.href = '/dashboard'
  localStorage.setItem(
    'lastSaved',
    new Date().toISOString()
  )
  console.log('Saved successfully')
}

/*
Snippet D

Pattern:
Global mutable state and side effects.

Problem:
errorLog is declared at module level. Every function call and every test shares
the same array. logError() also writes directly to console.error().

FIRST principles violated:

Independent:
One test can add an error that remains for another test.

Repeatable:
The result depends on which functions or tests ran previously.

Fix:
Pass the errors array into the function and return a new array instead of
modifying shared state. Inject the logging function when logging is required.
*/

let errorLog: string[] = []

function logError(message: string): void {
  errorLog.push(message)
  console.error(message)
}

function getErrors(): string[] {
  return errorLog
}


/*
The tests that benefited most from refactoring were the useInternForm
tests and the SummaryBar tests.

Previously, useInternForm depended directly on InternContext. Tests had
to provide a context wrapper or mock useInterns(). After dependency
injection, addIntern and generateId can be passed directly as controlled
functions.

SummaryBar previously read context directly. After splitting it into a
container and a presentational component, the presentational tests need
only ordinary props and no vi.mock() or InternProvider.

The pure validation and filtering tests are the simplest tests because
they require no React rendering or mocking at all.

The useInternForm hook tests still have some room for improvement because
they require renderHook() and act(). This is unavoidable while testing
React state behaviour, but more business logic could be moved into pure
functions if the hook becomes more complicated.

The SummaryBarContainer also still requires context-based integration
testing. That is acceptable because its responsibility is specifically
to connect context data to the presentational component.
*/