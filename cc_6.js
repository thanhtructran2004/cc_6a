//Step 02
class Employee {
	constructor (name, department) {
		this.name = name;
        this.department = department;
	}
	
	describe () {
		return `${this.name} is from the ${this.department} department.`
	}
}

//Step 03
class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department); 
    this.teamSize = teamSize;
  }

  describe() {
    return `${this.name} manages ${this.teamSize} people in the ${this.department} `;
  }
}

//Step 04
let employees = [
    new Employee ("Tanjiro Kamado", "Finance"),
    new Employee ("Harry Potter", "Accounting"),
    new Manager ("Arianna Grande", "Enginerring", 5),
    new Manager ("Robert Pattinson", "Marketing", 3)
];

for (const employee of employees) {
    console.log(employee.describe());
}

//Step 05
class Company {
  constructor() {
    this.employees = []; // store employees here
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  listEmployees() {
    this.employees.forEach(emp => {
      console.log(emp.describe());
    });
  }
}

