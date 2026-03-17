class Student {
  constructor(name, rollNo, marks) {
    this.name = name;
    this.rollNo = rollNo;
    this.marks = marks;
  }

  async calculateTotal() {
    if (!Array.isArray(this.marks)) {
      throw new Error("Marks should be an array");
    }

    let total = this.marks.reduce((sum, m) => sum + m, 0);
    return total;
  }

  async calculateAverage() {
    let total = await this.calculateTotal();
    return total / this.marks.length;
  }

  async displayGrade() {
    let avg = await this.calculateAverage();

    if (avg >= 90) return "A";
    else if (avg >= 75) return "B";
    else if (avg >= 60) return "C";
    else return "D";
  }
}
async function runStudent() {
  try {

    let s = new Student("Nikita", 101, [85, 90, 80]);

    let total = await s.calculateTotal();
    let avg = await s.calculateAverage();
    let grade = await s.displayGrade();

    console.log("Total:", total);
    console.log("Average:", avg);
    console.log("Grade:", grade);

  } catch (error) {
    console.log("Error:", error.message);
  }
}

runStudent();