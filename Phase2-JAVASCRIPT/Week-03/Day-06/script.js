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

// 03 - Inheritence in JS.
//Passing Properties from Parent to child.

class normalPerson {
  constructor(field) {
    this.field = field;
  }

  eat() {
    console.log(`${this.field} eats`);
  }

  sleep() {
    console.log(`${this.field} sleeps`);
  }

  walk() {
    console.log(`${this.field} walks`);
  }

  dress() {
    console.log("formals");
  }
}

class Doctor extends normalPerson {
  work() {
    console.log("Helps Patient");
  }

  dress() {
    console.log("white coat");
  }
}

class Engineer extends normalPerson {
  work() {
    console.log("Solve Problems, Build Maps");
  }

  dress() {
    console.log("Boiler Suit");
  }
}

let MuhammadAhmed = new Doctor("Doctor");
let MuhammadUzair = new Engineer("Engineer");

// 04 - super() keyword in JS.
// super() keyword is used to call the constructor of its parent to use the properties and methods of its parents
class parent {
  constructor(age) {
    this.species = "homo specian";
    this.age = age;
  }

  eat() {
    console.log("eat");
  }
}

class child extends parent {
  constructor(name, age) {
    super(age);
    this.name = name;
  }

  sleep() {
    super.eat();
    console.log("sleep");
  }
}

let myObj = new child("muhammad", 19);

// Practice Set 01

let impData = "Secreat - Data";
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  viewDate() {
    console.log("Data:", impData);
  }
}

class Admin extends User {
  constructor(name, email) {
    super(name, email);
  }
  editData() {
    impData = prompt("Admin is editing Data:");
  }
}

let std1 = new User("Ali", "ali@gmail.com");

let std2 = new User("ahmed", "ahmed@gmail.com");

let admin1 = new Admin("ahsan", "ahsan@gmail.com");
