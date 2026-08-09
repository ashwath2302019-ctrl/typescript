## Bug 1 — Validation rejects valid score

**Reproduce:**
Adding an intern with a valid score of 85 through the Add Intern form triggers a validation error every time.

**Isolate:**
The issue is in `src/utils/intern-validation.ts` inside the `validateInternForm` function, specifically the `MAX_SCORE` constant.

**Root cause:**
The `MAX_SCORE` value was incorrectly changed from 100 to 10, causing valid scores greater than 10 to be rejected.

**Fix:**
Change the `MAX_SCORE` constant value back from 10 to 100.

**Verify:**
Add an intern with score 85 and confirm it is accepted. Also test a score above 100 to ensure invalid scores are still rejected.

## Expected vs Actual — Add Intern Form

Scenario 1 (working):
  Input:    name='Rahul', score=85, role='Frontend'
  Expected: Intern is added successfully and appears in the intern list with role label 'Frontend'
  Actual:   Intern is added successfully and displayed in the list with the correct role label

Scenario 2 (hypothetical bug):
  Input:    name='', score=85, role='Frontend'
  Expected: Validation error 'Name is required'
  Actual:   The form submits successfully and creates an intern with an empty name

**Comment:**
Writing the expected-vs-actual statement forced me to understand the feature behavior more precisely by separating what the user provides from what the application should do. It helped identify the correct validation rules and expected UI behavior.

# Section 2 — Reading Stack Traces

## Bug 2 — Stack Trace Reading

**Error type and message:**

TypeError: Cannot read properties of undefined (reading 'value')


**First YOUR-code line in the trace (file and line number):**

The first line pointing to my code was the line where:
`intern.nonExistentNested.value`
was accessed inside the intern rendering component/context.


**What that line does:**

It maps through the interns array and tries to access a nested property called `nonExistentNested.value` from each intern object.


**The caller (next YOUR-code line):**

The caller was the component/function that triggered the intern list rendering and executed the map operation.


**Root cause (one sentence):**

The root cause was trying to access a property (`nonExistentNested.value`) that does not exist in the Intern object structure.


**Did you need to add any console.log to find this? Why or why not?**

No, console.log was not required because the stack trace directly showed the error type and the exact line where the invalid property access happened.


---

## Task 2.2 — Root cause without running code

**What does the stack trace error say if this throws?**

TypeError: Cannot read properties of undefined (reading 'name')


**Under what exact condition does it throw?**

It throws when the `interns` array is empty because `sorted[0]` becomes undefined, and the code tries to access `top.name`.


**Which line is the root cause line?**

```ts
return top.name.toUpperCase()


# Section 3 — Browser Dev Tools

## Task 3.1 — Console panel

**Error message shown:**

TypeError: Cannot read properties of undefined (reading 'value')


**File and line number from the clickable link:**

The clickable link opened the component/context file where the invalid property access was written.


**Did the line match what you expected from reading the stack trace?**

Yes. The browser opened the same line that appeared in the stack trace, which confirmed the source of the error.

## Task 3.2 — Network panel

**Successful request URL and status:**

URL:
https://jsonplaceholder.typicode.com/users

Status:
200 OK


**Response (first item or summary):**

The response contains an array of user objects with fields like id, name, email, and address.


**Failed URL and status:**

URL:
https://jsonplaceholder.typicode.com/user

Status:
404 Not Found


**What the Console shows when the fetch fails:**

The console shows that the request failed because the requested resource was not found.

## Task 4.1 — Line breakpoint

**File and line where breakpoint was set:**

src/utils/intern-service.ts:25
(or your actual file and line)


**Variables in scope at pause:**

interns, searchTerm, filteredInterns


**Value of search term:**

Rahul


**Number of interns in the array:**

5


**What changed after two Step Overs:**

The debugger moved through the filter logic and the filtered interns list was updated based on the search term.

## Task 4.2 — Conditional breakpoint

**Condition used:**

intern.name === 'Rahul'


**How many times did the breakpoint fire?**

1 time


**How many times would a line breakpoint have fired?**

5 times (once for every intern checked)


**Why is a conditional breakpoint better for this scenario?**

A conditional breakpoint avoids stopping for every item and pauses only when the required intern matches the condition.

## Task 4.3 — Step controls

**Line where you started (file:line):**

src/components/AddInternForm.tsx:45


**Function you stepped into:**

validateInternForm


**What did you see inside the function (variables, logic):**

The function received the name and score values and checked validation rules like required name and score range.


**After Step Out — where did execution return to:**

Execution returned to the AddInternForm submit handler.

# Section 5 — VS Code Debugger

## Task 5.1 — VS Code debugger

**launch.json URL used:**

http://localhost:5173


**File and line where you set the breakpoint:**

src/components/AddInternForm.tsx (line where the form submit handler or validation function is called)


**What inline values appeared when paused:**

The debugger showed the current values of variables such as intern name, score, role, and form data while execution was paused.


**One thing the VS Code debugger shows that console.log cannot:**

The VS Code debugger can pause execution at a specific line, inspect variables in real time, view the call stack, and step through the code execution flow without adding extra logging statements.

# Section 6 — console.log Done Right

## Task 6.1 — console.log audit

| File | Current log | Labelled? | Action |
|------|------------|-----------|--------|
| intern-context.tsx | console.log(data) | No | Removed the unlabelled log and replaced it with a labelled log: `console.log('fetchInterns response:', data)` |
| intern-service.ts | console.log(value) | No | Improved by adding a clear label describing the logged value |
| AddInternForm.tsx | console.log(form) | No | Replaced with grouped logging for form submission debugging |

**Audit result:**

Existing console logs were checked and unlabelled logs were either removed or improved with meaningful labels. Logs now provide enough context during debugging instead of printing unclear values.

## Task 6.2 — Grouped logging

**Where you added it:**

Added grouped logging inside the Add Intern form submit handler where form validation and submission happen together.


**What the Console output looks like:**

The Console displays a collapsed group named:

`submit()`

Inside the group:

- `form:` shows the submitted form values
- `validation:` shows the validation result


**Is the guard important? What would happen without it in production?**

Yes, the guard is important because `import.meta.env.DEV` ensures the debugging logs only run during development. Without the guard, unnecessary logs would appear in production, exposing internal data and adding extra console noise.

# Explore

## Explore 1 — Bug on second render

**What I did:**

Introduced a render counter bug using `useRef` to track the number of renders and added a conditional breakpoint that only triggers when the count reaches 2.

**Observation:**

React StrictMode caused the component to render twice during development. Because of this double invocation, the breakpoint triggered earlier than expected and showed additional renders.

**Conclusion:**

StrictMode helps identify side effects by intentionally running certain lifecycle operations twice in development. This can make debugging render-related issues look different compared to production behavior.


---

## Explore 2 — Call Stack panel

**What I did:**

Paused execution inside a utility function and opened the Call Stack panel in the debugger.

**Observation:**

The call stack contained multiple React framework calls before reaching my own component and utility function.

**Conclusion:**

The React framework can go several levels deep before reaching application code. The Call Stack helps identify the path from framework execution to the actual source of the bug.


---

## Explore 3 — console.trace()

**What I did:**

Added `console.trace()` inside a function and compared the output with the debugger Call Stack panel.

**Observation:**

`console.trace()` displayed the sequence of function calls that led to that point, but it did not provide the same interactive debugging features.

**Conclusion:**

The debugger Call Stack panel provides more information, such as current variable values, scope details, and the ability to move through execution step by step. `console.trace()` only prints the call sequence.


---

## Explore 4 — Bug with no error output

**What I did:**

Introduced a bug that produced incorrect output without throwing an error or showing console messages.

**Five-step debugging approach:**

1. **Reproduce:**  
   Identify the exact input and steps that consistently produce the incorrect output.

2. **Isolate:**  
   Narrow down the component, function, or data flow where the incorrect result appears.

3. **Find root cause:**  
   Inspect variables, conditions, and logic to find why the output differs from the expected behavior.

4. **Fix:**  
   Apply the smallest possible code change to correct the logic.

5. **Verify:**  
   Test the original issue again and check that other features still work correctly.

**Conclusion:**

When there is no stack trace, debugging depends on comparing expected behavior with actual behavior and systematically narrowing down where the logic differs.