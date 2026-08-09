/*
Combined Pattern Example

Patterns used:

1. Singleton
   - Logger provides one shared instance across report generators.

2. Factory
   - createReportGenerator() creates CSV, JSON, and HTML generators.

The LoggingReportGenerator acts as a wrapper:
- It does not create reports.
- It adds logging behavior around existing generators.
*/


import { Logger } from "./singleton.ts"

import {
  createReportGenerator,
  type ReportGenerator,
} from "./factory.ts"



class LoggingReportGenerator implements ReportGenerator {

  private generator: ReportGenerator

  private generatorName: string


  constructor(
    generator: ReportGenerator,
    generatorName: string
  ) {

    this.generator = generator

    this.generatorName = generatorName

  }



  generate(
    data: Record<string, unknown>[]
  ): string {


    const result =
      this.generator.generate(data)



    Logger
      .getInstance()
      .log(
        `${this.generatorName}: generated report with ${data.length} rows`
      )



    return result

  }

}




function createLoggingReportGenerator(
  format: string
): ReportGenerator {


  const generator =
    createReportGenerator(format)



  return new LoggingReportGenerator(
    generator,
    generator.constructor.name
  )

}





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






const csv =
  createLoggingReportGenerator("csv")


const json =
  createLoggingReportGenerator("json")


const html =
  createLoggingReportGenerator("html")






console.log("\nCSV REPORT")

console.log(
  csv.generate(data)
)





console.log("\nJSON REPORT")

console.log(
  json.generate(data)
)





console.log("\nHTML REPORT")

console.log(
  html.generate(data)
)







const logger1 =
  Logger.getInstance()


const logger2 =
  Logger.getInstance()



console.log(
  "\nSame Logger instance:",
  logger1 === logger2
)




console.log(
  "\nAll Logs:"
)


console.log(
  logger1.getLogs()
)