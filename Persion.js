class Person {
  constructor(name, id) {
    this.name = name;
    this.id = id;
  }

  displayInfo() {
    console.log(`Name: ${this.name}, ID: ${this.id}`);
  }
}