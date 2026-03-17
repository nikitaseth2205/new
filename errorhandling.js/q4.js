class Employee {
  constructor(name, id, basicSalary) {
    this.name = name;
    this.id = id;
    this.basicSalary = basicSalary;
  }

  async calculateSalary() {
    if (this.basicSalary <= 0) {
      throw new Error("Invalid salary");
    }

    let hra = 0.2 * this.basicSalary;
    let da = 0.1 * this.basicSalary;
    let netSalary = this.basicSalary + hra + da;

    return { hra, da, netSalary };
  }
}

async function runEmployee() {
  try {

    let emp = new Employee("Nikita", 101, 50000);

    let salary = await emp.calculateSalary();

    console.log("HRA:", salary.hra);
    console.log("DA:", salary.da);
    console.log("Net Salary:", salary.netSalary);

  } catch (error) {
    console.log("Error:", error.message);
  }
}

runEmployee();