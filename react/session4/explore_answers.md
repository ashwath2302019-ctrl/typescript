# 🔍 Explore

## Explore 1

### Function

`useInternSearch()`

### Assumption

The filtering function is assumed to always return an array of interns.

### Before

The result of the filtering operation was used immediately without
verifying its type. If the filtering implementation changed and returned
`null` or `undefined`, the UI could fail unexpectedly.

### Postcondition Assertion

``` ts
assert(
  Array.isArray(result),
  'useInternSearch: filter result must be an array'
)
```

### Documentation

The assumption was not previously documented. The assertion now
documents and enforces the contract that the filtering function must
always return an array.

------------------------------------------------------------------------

## Explore 2

### Function with a Postcondition Violation

``` ts
function sortNumbers(numbers: number[]): number[] {
  const result =
    Math.random() > 0.5
      ? [...numbers].sort((a, b) => a - b)
      : [...numbers]

  const isSorted = result.every(
    (value, index) =>
      index === 0 || result[index - 1] <= value
  )

  if (!isSorted) {
    throw new Error(
      'sortNumbers: result must be sorted'
    )
  }

  return result
}
```

### What does this reveal about postconditions?

The postcondition immediately detects when the function breaks its
promise. Without the assertion, callers would receive incorrect data and
the bug could spread throughout the application. Postconditions are an
effective testing technique because they verify that a function's output
satisfies its documented contract.

------------------------------------------------------------------------

## Explore 3

### React Fail Fast vs Fail Slow

### Fail Fast (Errors)

-   TypeScript compile-time type errors
-   Invalid Hook calls
-   Rendering a component outside a required Context Provider

### Fail Slow (Warnings)

-   Missing `key` prop in lists
-   PropTypes validation warnings
-   "Can't perform a React state update on an unmounted component"
    warning
-   React Strict Mode warnings

### Conclusion

Fail-fast mechanisms stop execution immediately to prevent invalid
program states. Fail-slow mechanisms allow the application to continue
running while informing developers about potential issues that should be
fixed.

------------------------------------------------------------------------

## Explore 4

### What is the `Result<T, E>` Pattern?

The `Result<T, E>` pattern (also called `Either` in functional
programming) represents success or failure as a return value instead of
throwing an exception.

### Example

``` ts
type Result<T, E> =
  | { success: true; value: T }
  | { success: false; error: E }
```

### How does it handle errors?

Instead of throwing an exception, the function returns either a
successful result or an error value. The caller is responsible for
checking which case was returned.

### Is it fail fast or fail silent?

It is neither fail fast nor fail silent. It is a **fail-explicit**
approach because errors are returned as values that must be handled
explicitly by the caller.

### When is it better than throwing?

The `Result<T, E>` pattern is a better choice for:

-   User input validation
-   API responses
-   Network requests
-   File operations
-   Business rule validation
-   Functional programming where exceptions are avoided

Throwing exceptions is more appropriate for unexpected programmer errors
or situations where execution cannot safely continue.
