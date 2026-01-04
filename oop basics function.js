export class Phone {
  constructor(brand, model) {
    (this.brand = brand), (this.model = model);
  }
  details() {
    console.log(`Phone: ${this.brand}${this.model}  `);
  }
}

export class Rectangle {
  constructor(width, height) {
    (this.width = width), (this.height = height);
  }
  area() {
    console.log(`area: ${this.width * this.height}`);
  }
}
export class BankAccount{
    constructor(balance){
        this.balance = balance
        console.log(this.balance);
        
    }
    deposit(amount){
        this.balance += amount
        console.log(this.balance);
        
    }
    withdraw(amount){
        this.balance -= amount
    }
    checkBalance(){
        console.log(`balance: ${this.balance}`);
        
    }
}