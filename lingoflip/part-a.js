console.log("Part A");
const studentName = "Mehek";
let marks = 65;
function getGrade(marks) {
  if (marks >= 90) {
    return "A";
  } else if (marks >= 75) {
    return "B";
  } else if (marks >= 50) {
    return "C";
  } else {
    return "Fail";
  }
}
console.log(studentName + " got grade " + getGrade(marks));