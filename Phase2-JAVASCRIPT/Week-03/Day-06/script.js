//Learning Classes and Objects

//01 - Prototypes in Objects.
// Writing a simple Object
const myStudent = {
  fullName: "Muhammad Umair",
  marks: 94.5,
  printMarks: function () {
    console.log("Marks are:", this.marks);
    //this means the same function in which it is written
  },
};

// Making of our own Prototype.
const employee = {
  calTax() {
    console.log("Tax rate is 10%");
  },
};

const aliAhmed = {
  salary: 50000,
};

// If object and prototype have same method, object's method will be used.
const aliAhmed2 = {
  salary: 52000,
  calTax() {
    console.log("Tax rate is 20%");
  },
};

aliAhmed2.__proto__ = employee;
Object.setPrototypeOf(aliAhmed, employee);
//02 - Classes in JS
// Classes are program-code template to create multiple objects

class ToyotaCars {
  start() {
    console.log("This Car will Starts");
  }

  stops() {
    console.log("This Car will Stops");
  }

  setBrand(brand) {
    this.brand = brand;
  }
}

let fortuner = new ToyotaCars();
fortuner.setBrand("fortuner");
let lexus = new ToyotaCars();
lexus.setBrand("lexus");

// constructor() method in classes
class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

let student1 = new Student("Umair", 19);

let student2 = new Student("Ali", 20);

let student3 = new Student("Ahmed", 18);
