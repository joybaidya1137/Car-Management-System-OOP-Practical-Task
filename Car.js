class Car {
  static totalCars = 0; 

  #make; 
  #model;
  #year;
  #registrationNumber;
  #status;

  constructor(make, model, year, registrationNumber) {
    this.#make = make;
    this.#model = model;
    this.#year = year;
    this.#registrationNumber = registrationNumber;
    this.#status = "available"; 
    Car.totalCars++;
  }

  
  get make() { return this.#make; }
  get model() { return this.#model; }
  get year() { return this.#year; }
  get registrationNumber() { return this.#registrationNumber; }
  get status() { return this.#status; }

  set status(newStatus) { this.#status = newStatus; }

  
  rent(identifier) {
    if (this.#status !== "available") {
      console.log(` ${this.#model} is not available.`);
      return;
    }
    if (identifier === this.#model || identifier === this.#registrationNumber) {
      this.#status = "rented";
      console.log(`${this.#model} rented successfully using identifier ${identifier}`);
    } else {
      console.log("Invalid identifier!");
    }
  }

  displayInfo() {
    console.log(`${this.#year} ${this.#make} ${this.#model} | Reg: ${this.#registrationNumber} | Status: ${this.#status}`);
  }
}





const owner1 = new Owner("Mr. Rahim", 101);


const car1 = new Car("Toyota", "Corolla", 2020, "REG123");
const car2 = new Car("Honda", "Civic", 2021, "REG456");
const car3 = new Car("Tesla", "Model 3", 2023, "REG789");


owner1.addCar(car1);
owner1.addCar(car2);
owner1.addCar(car3);


const customer1 = new Customer("Joy", 201);


customer1.rentCar(car1);
customer1.rentCar(car2);
customer1.returnCar(car1);


car3.status = "under maintenance";


console.log("\n Owner Info ");
owner1.displayInfo();

console.log("\n Customer Info ");
customer1.displayInfo();

console.log("\n All Cars ");
car1.displayInfo();
car2.displayInfo();
car3.displayInfo();

console.log(`\nTotal Cars in System: ${Car.totalCars}`);