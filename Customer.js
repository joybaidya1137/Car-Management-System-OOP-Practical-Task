class Customer extends Person {
  constructor(name, id) {
    super(name, id);
    this.rentedCars = [];
  }

  rentCar(car) {
    if (car.status === "available") {
      car.status = "rented";
      this.rentedCars.push(car);
      console.log(`${this.name} has rented ${car.make} ${car.model}`);
    } else {
      console.log(`${car.make} ${car.model} is not available`);
    }
  }

  returnCar(car) {
    const index = this.rentedCars.indexOf(car);
    if (index !== -1) {
      car.status = "available";
      this.rentedCars.splice(index, 1);
      console.log(`${this.name} returned ${car.make} ${car.model}`);
    } else {
      console.log(" This car was not rented by you.");
    }
  }


  displayInfo() {
    console.log(`Customer Name: ${this.name}, ID: ${this.id}`);
    if (this.rentedCars.length > 0) {
      console.log("Rented Cars:");
      this.rentedCars.forEach(car => console.log(` - ${car.make} ${car.model}`));
    } else {
      console.log("No cars currently rented.");
    }
  }
}


const customer1 = new Customer("Joy", 201);

customer1.rentCar(car1);
customer1.rentCar(car2);
customer1.returnCar(car1);

console.log("\n Customer Info ");
customer1.displayInfo();