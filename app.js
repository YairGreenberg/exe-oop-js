import { BankAccount,Rectangle,Phone } from './oop basics function.js';
import { Dog ,Car ,Shape, Circle, Square} from './Without ES6 Classes.js';
import { Book ,Employee,Manager} from './Inheritance, Polymorphism, Private Fields.js';
function mainBasic(){
const phone = new Phone("Samsung", "S22");
phone.details();

const area = new Rectangle(5, 4);
area.area();

const bankAccount = new BankAccount(1000);
bankAccount.deposit(500);
bankAccount.withdraw(200);
bankAccount.checkBalance();
}
function mainInheritance(){
    const animal = new Dog("Rocky")
    animal.speak();
    animal.bark();

    const car = new Car("car","BMW");
    car.describe();
    car.info();

    const area = new Shape()
    area.area()
    const circle = new Circle(3)
    circle.area()
    const squate = new Square(4)
    squate.area()
}

function mainPoly(){
 const book = new Book("The Hobbit","Tolkien")
 book.info()

 const employee = new Employee (4000)
 console.log(employee.getSalary());
  
 employee.work()
 const manager = new Manager(5000)
 console.log(manager.getSalary());
 
 manager.work() 
}







function main(){
    // mainBasic()
    // mainInheritance()
    mainPoly()
}

main()