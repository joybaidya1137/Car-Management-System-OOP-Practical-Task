class Owner extends Person {
  constructor(name, id) {
    super(name, id);
    this.cars = [];
  }

  addCar(car) {
    this.cars.push(car);
    console.log(`${car.make} ${car.model} added successfully!`);
  }
  
  displayInfo() {
    console.log(`Owner Name: ${this.name}, Owner ID: ${this.id}`);
    console.log("Owned Cars:");
   this.cars.forEach(car => { 
      console.log(` ${car.make} ${car.model} (${car.status})`); 
  })

  }
 }