export class Book {
  constructor(title, auther) {
    (this.title = title), (this.auther = auther);
  }
  info() {
    console.log(`${this.title} by ${this.auther}`);
  }
}


export class Employee{
    #salary
    constructor(salary){
        this.#salary = salary
    }
    getSalary(){
        return this.#salary
    }
    work(){
        console.log("Employee is working");
    }
}
export class Manager extends Employee{
    work(){
        console.log(" Manager is managing");
    }
}