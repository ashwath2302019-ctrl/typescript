# Section 4 --- Explore Answers

## Explore 1

### Question

What happens if two threads call `getInstance()` at the same time while
the instance is still `null`? Does double-checked locking apply to
Node.js?

### Answer

In a multi-threaded environment, two threads can enter `getInstance()`
at the same time:

``` ts
if (instance === null) {
  instance = new Logger()
}
```

Both threads may see `instance` as `null` and create separate objects
before either assignment completes. This breaks the Singleton guarantee.

The **double-checked locking** pattern solves this by checking the
instance twice:

``` ts
if (instance === null) {
  lock.acquire()

  if (instance === null) {
    instance = new Logger()
  }

  lock.release()
}
```

The second check ensures only one object is created.

### Does this apply to Node.js?

Generally, no. Normal Node.js applications run JavaScript on a
**single-threaded event loop**, so two pieces of JavaScript code cannot
execute `getInstance()` simultaneously.

Therefore, the typical Singleton implementation is safe in Node.js:

``` ts
if (Logger.instance === null) {
  Logger.instance = new Logger()
}
```

However, Node.js can use worker threads or multiple processes. In those
cases, each worker or process has its own memory space, so each one can
create its own Singleton instance.

------------------------------------------------------------------------

## Explore 2

### Question

Rewrite `createReportGenerator` as a `ReportGeneratorFactory` class.
What does the class form enable?

### Answer

A function-based factory:

``` ts
createReportGenerator("csv")
```

can be rewritten as:

``` ts
class ReportGeneratorFactory {

  create(format: string): ReportGenerator {

    switch (format) {

      case "csv":
        return new CSVReportGenerator()

      case "json":
        return new JSONReportGenerator()

      case "html":
        return new HTMLReportGenerator()

      default:
        throw new Error("Unknown format")
    }
  }
}
```

The class-based factory enables:

-   Maintaining factory state.
-   Injecting dependencies into the factory.
-   Extending factory behavior through inheritance.
-   Configuring the factory with external settings.

**Choose a function when:**

-   Object creation logic is simple.
-   No state needs to be maintained.
-   Only one creation method is required.

**Choose a class when:**

-   The factory needs configuration.
-   Creation logic is complex.
-   Multiple related creation methods exist.

For the current report generator example, the function form is simpler
and sufficient.

------------------------------------------------------------------------

## Explore 3

### Question

When should we use a Null Object instead of throwing an error?

### Answer

A Null Object provides a default implementation that does nothing.

``` ts
class NoOpNotifier implements Notifier {

  send(recipient: string, message: string): void {
    // intentionally empty
  }

}
```

Instead of:

``` ts
throw new Error("Unknown notifier")
```

the factory could return:

``` ts
return new NoOpNotifier()
```

**Null Object is preferable when:**

-   The missing behavior is acceptable.
-   The application should continue running.
-   Logging or optional features are involved.

**Throwing is safer when:**

-   The missing object indicates a configuration error.
-   Continuing would produce incorrect results.
-   The operation is required.

Therefore:

-   Optional behavior → Null Object pattern.
-   Required behavior → Throw an error.

------------------------------------------------------------------------

## Explore 4

### Question

What does a class-based Singleton provide that module-level state does
not?

### Answer

A module-level Singleton:

``` ts
const logs: string[] = []

export function log(message: string) {
  logs.push(message)
}
```

already achieves one shared state because Node.js caches imported
modules.

However, a class-based Singleton provides additional capabilities:

### 1. Encapsulation

``` ts
Logger.getInstance().log("message")
```

The internal data remains private.

### 2. Additional behavior

``` ts
logger.clear()
logger.export()
logger.getLogs()
```

### 3. Dependency injection and testing control

``` ts
Logger.resetInstance()
```

helps create fresh instances during testing.

### 4. Multiple implementations

``` ts
class FileLogger extends Logger
```

or

``` ts
class CloudLogger extends Logger
```

### When does it matter?

Module-level state is enough when:

-   The shared state is simple.
-   Only a few functions are needed.
-   No object lifecycle management is required.

For complex systems where behavior, lifecycle, and testing matter, a
class-based Singleton is more suitable.

------------------------------------------------------------------------

## Summary

  -----------------------------------------------------------------------
  Explore                             Key Idea
  ----------------------------------- -----------------------------------
  Singleton threading                 Node.js avoids normal race
                                      conditions because JavaScript runs
                                      on a single event loop.

  Factory class                       Useful when creation needs state,
                                      configuration, or extension.

  Null Object                         Good for optional behavior;
                                      throwing is safer for required
                                      operations.

  Class Singleton vs module state     Classes provide encapsulation,
                                      lifecycle control, and
                                      extensibility.
  -----------------------------------------------------------------------
