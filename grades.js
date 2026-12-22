// Grade rules. This file does not touch the page, so it can be tested on its own.
const MIN_GRADE = 0;
const MAX_GRADE = 5;
const PASSING_GRADE = 3;

// Turns text such as "4.2, 3.8 5" into numbers. Throws an error if a grade is not valid.
function parseGrades(text) {
  const parts = text.split(/[\s,;]+/).filter((part) => part !== "");
  if (parts.length === 0) {
    throw new Error("Enter at least one grade.");
  }

  return parts.map((part) => {
    const grade = Number(part);
    if (Number.isNaN(grade) || grade < MIN_GRADE || grade > MAX_GRADE) {
      throw new Error(`"${part}" is not a grade between ${MIN_GRADE} and ${MAX_GRADE}.`);
    }
    return grade;
  });
}

function calculateAverage(grades) {
  let total = 0;
  for (const grade of grades) {
    total += grade;
  }
  return total / grades.length;
}

function hasPassed(average) {
  return average >= PASSING_GRADE;
}

function getPerformance(average) {
  if (average > 4.5) return "Excellent";
  if (average > 4) return "Very good";
  if (hasPassed(average)) return "Passed";
  return "Needs improvement";
}

// filter: "all", "passed", or "failed"
function filterStudents(students, filter) {
  if (filter === "all") return students;
  return students.filter((student) => hasPassed(calculateAverage(student.grades)) === (filter === "passed"));
}

// Lets Node.js load this file for the tests. Browsers skip it.
if (typeof module !== "undefined") {
  module.exports = { parseGrades, calculateAverage, hasPassed, getPerformance, filterStudents };
}
