// @ts-check

class Vehicle {
  make: string;
  model: string;
  wheels: number;
  status = "stopped";

  constructor(make: string, model: string, wheels: number) {
    this.make = make;
    this.model = model;
    this.wheels = wheels;
  }
  start() {
    this.status = "started";
  }
  stop() {
    this.status = "stopped";
  }
}

class Car extends Vehicle {
  constructor(make: string, model: string) {
    super(make, model, 4);
  }
}

class MotorCycle extends Vehicle {
  constructor(make: string, model: string) {
    super(make, model, 2);
  }
}

class NCycle <T> {
  make: T | T[];
  model: T | T[];
  wheels: number
  status = "stopped";

  constructor(make: T | T[], model: T | T[], wheels: number){
    this.make = make;
    this.model = model;
    this.wheels = wheels;
  }
  print(index: number = 0): void {
  if (!Array.isArray(this.make)&& !Array.isArray(this.model)) {
    console.log(`This is a ${this.make} ${this.model} NCycle.`);
  }
  else if (
      Array.isArray(this.make) &&
      Array.isArray(this.model) &&
      this.make[index] !== undefined &&
      this.model[index] !== undefined
    ) {
      console.log(
        `This NCycle has a ${this.make[index]} ${this.model[index]} at ${index}.`
      );
    }
     else {
      console.log("This NCycle was not created properly.");
    }
}
 printAll(): void {

    if (!Array.isArray(this.make) && !Array.isArray(this.model)) {
      console.log(`This is a ${this.make} ${this.model} NCycle.`);
    }

    else if (Array.isArray(this.make) && Array.isArray(this.model)) {

      const length = Math.min(this.make.length, this.model.length);

      for (let i = 0; i < length; i++) {
        console.log(
          `This NCycle has a ${this.make[i]} ${this.model[i]} at ${i}.`
        );
      }
    }

    else {
      console.log("This NCycle was not created properly.");
    }
  }
}
 
function printStatus(vehicle: Vehicle) {
  if (vehicle.status === "running") {
    console.log("The vehicle is running.");
  } else {
    console.log("The vehicle is stopped.");
  }
}

const myHarley = new MotorCycle("Harley-Davidson", "Low Rider S");
myHarley.start();
printStatus(myHarley);
console.log(myHarley.make.toUpperCase());

const myBuick = new Car("Buick", "Regal");
myBuick.wheels = myBuick.wheels - 1;
console.log(myBuick.wheels);
console.log(myBuick.model);

/* const singleCycle = new NCycle<string>("Honda", "CBR", 2);
singleCycle.print();
singleCycle.printAll(); */

const multiCycle = new NCycle<string>(
  ["Honda", "Yamaha"],
  ["CBR", "R1"],
  2
);

multiCycle.print(1);
multiCycle.printAll();
