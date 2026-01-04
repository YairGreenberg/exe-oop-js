class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name} makes a sound.`);
  }
}

export class Dog extends Animal {
  constructor(name) {
    super(name);
  }
  bark() {
    console.log(`${this.name} barks`);
  }
}

class Vehicle {
  constructor(type) {
    this.type = type;
  }
  describe() {
    console.log(`This is a ${this.type}`);
  }
}
export class Car extends Vehicle {
  constructor(type, brand) {
    super(type);
    this.brand = brand;
  }
  info() {
    console.log(`This is a ${this.brand} ${this.type}`);
  }
}

export class Shape {
  area() {
    return 0;
  }
}
export class Circle {
  constructor(radius) {
    this.radius = radius;
  }
  area() {
    console.log(Math.PI * this.radius ** 2);
  }
}
export class Square{
    constructor(side){
        this.side = side
    }
    area(){
        console.log(this.side**2);
        
    }
}
