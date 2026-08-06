class Test {

  private name: string

  constructor(name: string) {
    this.name = name
  }

  print() {
    console.log(this.name)
  }
}


new Test("works").print()