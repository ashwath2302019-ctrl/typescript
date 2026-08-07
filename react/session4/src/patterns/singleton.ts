/*
Singleton Pattern - Logger

What happens if the private constructor is removed?

If the constructor is public, anyone can create multiple Logger objects using
new Logger(). This breaks the Singleton pattern because each object will have
its own separate log storage.

The breakage can be detected by creating two objects and checking whether they
share the same data:

const a = new Logger()
const b = new Logger()

a.log("test")
console.log(b.getLogs())

If b does not contain the log entry, multiple Logger instances exist and the
Singleton guarantee is broken.
*/

export class Logger {
  private static instance: Logger | null = null

  private logs: string[] = []

  private constructor() {}

  static getInstance(): Logger {
    if (Logger.instance === null) {
      Logger.instance = new Logger()
    }

    return Logger.instance
  }

  log(message: string): void {
    const timestamp = new Date().toISOString()

    const entry = `[${timestamp}] ${message}`

    this.logs.push(entry)

    console.log(entry)
  }

  getLogs(): string[] {
    return [...this.logs]
  }
}


// Expected usage

const a = Logger.getInstance()
const b = Logger.getInstance()

a.log("system started")
b.log("request received")

console.log(a === b) // true
console.log(a.getLogs().length) // 


/*
ConfigManager Singleton

If get() returns an empty string for missing keys instead of throwing:

This creates a hidden failure because the program continues running with an
invalid configuration value. The error appears later and may be harder to
debug.

This is a Fail Fast approach. Throwing an error immediately tells developers
that the required configuration is missing.

Throwing an error is safer because it prevents the application from continuing
with incorrect or incomplete configuration.
*/

export class ConfigManager {
  private static instance: ConfigManager | null = null

  private config: Record<string, string> = {}

  private constructor() {
    this.config["env"] = "development"
    this.config["version"] = "1.0.0"
    this.config["region"] = "local"
  }

  static getInstance(): ConfigManager {
    if (ConfigManager.instance === null) {
      ConfigManager.instance = new ConfigManager()
    }

    return ConfigManager.instance
  }

  set(key: string, value: string): void {
    this.config[key] = value
  }

  get(key: string): string {
    const value = this.config[key]

    if (value === undefined) {
      throw new Error(`ConfigManager: missing key '${key}'`)
    }

    return value
  }
}


// Expected usage

const config = ConfigManager.getInstance()

config.set("apiUrl", "http://localhost:3001")

const sameConfig = ConfigManager.getInstance()

console.log(sameConfig.get("apiUrl"))

console.log(config === sameConfig)

function testLoggerStartsEmpty() {
  const logger = Logger.getInstance()

  logger.log("left over from a previous operation")

  const fresh = Logger.getInstance()

  console.log(
    "Logs should be empty:",
    fresh.getLogs()
  )
}


function testLoggerCountsCorrectly() {
  const logger = Logger.getInstance()

  logger.log("entry one")

  console.log(
    "Expected 1 log, got:",
    logger.getLogs().length
  )
}


testLoggerStartsEmpty()

testLoggerCountsCorrectly()


/*
Singleton Testing Problem:

The second test gets an unexpected result because both tests are using the
same Logger instance.

Singleton keeps data between calls, so logs created in the first test remain
available in the second test. This breaks test isolation because each test
should normally start with a clean state.

In a real test suite, we can solve this by adding a reset method:

static resetInstance(): void {
  Logger.instance = null
}

The test can call resetInstance() before each test to create a fresh Logger
instance.
*/