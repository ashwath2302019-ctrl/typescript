/*
Factory Pattern - Report Generator

The caller only depends on the ReportGenerator interface and the factory
function. It does not need to know about CSVReportGenerator,
JSONReportGenerator, or HTMLReportGenerator.

Benefit:
The creation logic is centralized in one place. If a new report format is
added, the caller code does not need to change.

Without a factory, the caller would need to manually create objects:

if (format === "csv") {
  generator = new CSVReportGenerator()
} else if (format === "json") {
  generator = new JSONReportGenerator()
} else if (format === "html") {
  generator = new HTMLReportGenerator()
}

With five formats, every caller would need to repeat this creation logic.
*/


export interface ReportGenerator {
  generate(data: Record<string, unknown>[]): string
}


export class CSVReportGenerator implements ReportGenerator {
  generate(data: Record<string, unknown>[]): string {
    if (data.length === 0) {
      return ""
    }

    const headers = Object.keys(data[0])

    const rows = data.map((item) =>
      headers
        .map((header) => String(item[header]))
        .join(",")
    )

    return [
      headers.join(","),
      ...rows,
    ].join("\n")
  }
}


export class JSONReportGenerator implements ReportGenerator {
  generate(data: Record<string, unknown>[]): string {
    return JSON.stringify(data, null, 2)
  }
}


export class HTMLReportGenerator implements ReportGenerator {
  generate(data: Record<string, unknown>[]): string {
    const rows = data
      .map((item) => {
        const cells = Object.values(item)
          .map((value) => `<td>${value}</td>`)
          .join("")

        return `<tr>${cells}</tr>`
      })
      .join("")

    return `<table>${rows}</table>`
  }
}


export function createReportGenerator(
  format: string
): ReportGenerator {

  switch (format.toLowerCase()) {

    case "csv":
      return new CSVReportGenerator()

    case "json":
      return new JSONReportGenerator()

    case "html":
      return new HTMLReportGenerator()

    default:
      throw new Error(
        `createReportGenerator: unknown format '${format}', expected one of: csv, json, html`
      )
  }
}


// Testing the factory

const data = [
  {
    name: "Alice",
    score: 91,
    department: "Backend",
  },
  {
    name: "Bob",
    score: 84,
    department: "Frontend",
  },
]


const csv = createReportGenerator("csv")
const json = createReportGenerator("json")
const html = createReportGenerator("html")


console.log(csv.generate(data))

console.log(json.generate(data))

console.log(html.generate(data))

/*
Notification Factory

In this loop, the send() call is identical for all notification channels:

notifier.send(recipient, message)

This is possible because every notifier follows the same Notifier interface.

The interface provides a common contract. The caller does not need to know
whether the implementation is Email, SMS, or Push.

Without an interface, the loop would need to handle each concrete class:

if (channel === "email") {
  new EmailNotifier().send(...)
}
else if (channel === "sms") {
  new SMSNotifier().send(...)
}

This would make the caller tightly coupled to every notification type.
*/


interface Notifier {
  send(recipient: string, message: string): void
}


export class EmailNotifier implements Notifier {
  send(recipient: string, message: string): void {
    console.log(`[Email] To: ${recipient} — ${message}`)
  }
}


export class SMSNotifier implements Notifier {
  send(recipient: string, message: string): void {
    console.log(`[SMS] To: ${recipient} — ${message}`)
  }
}


export class PushNotifier implements Notifier {
  send(recipient: string, message: string): void {
    console.log(`[Push] To: ${recipient} — ${message}`)
  }
}

export class SlackNotifier implements Notifier {
  send(recipient: string, message: string): void {
    console.log(`[Slack] To: ${recipient} — ${message}`)
  }
}


export function createNotifier(
  channel: string
): Notifier {

  switch (channel.toLowerCase()) {

    case "email":
      return new EmailNotifier()

    case "sms":
      return new SMSNotifier()

    case "push":
      return new PushNotifier()

    case "slack":
      return new SlackNotifier()

    default:
      throw new Error(
        `createNotifier: unknown channel '${channel}', expected one of: email, sms, push, slack`
      )
  }
}


// Testing notification factory

const channels = [
  "email",
  "sms",
  "push",
  "slack",
]

/*
Factory Extension Analysis:

To support SlackNotifier, only the factory and the channel list needed small
changes. Existing notifier classes and caller logic did not need modification.

This shows the Factory pattern makes extension easier because new types can be
added without rewriting the existing notification implementations.
*/


for (const channel of channels) {

  const notifier = createNotifier(channel)

  notifier.send(
    "user@example.com",
    "Your order has been confirmed."
  )
}