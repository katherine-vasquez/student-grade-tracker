const { test } = require("node:test");
const assert = require("node:assert/strict");
const { parseGrades, calculateAverage, hasPassed, getPerformance, filterStudents } = require("../grades.js");

test("reads grades separated by commas or spaces", () => {
  assert.deepEqual(parseGrades("4.2, 3.8 5"), [4.2, 3.8, 5]);
});

test("rejects empty, non-numeric, and out-of-range grades", () => {
  assert.throws(() => parseGrades("  "), /at least one grade/);
  assert.throws(() => parseGrades("4, abc"), /"abc" is not a grade/);
  assert.throws(() => parseGrades("5.1"), /between 0 and 5/);
  assert.throws(() => parseGrades("-1"), /between 0 and 5/);
});

test("calculates the average", () => {
  assert.equal(calculateAverage([3, 4, 5]), 4);
});

test("a student passes with exactly 3", () => {
  assert.equal(hasPassed(3), true);
  assert.equal(hasPassed(2.99), false);
});

test("describes the performance at each limit", () => {
  assert.equal(getPerformance(4.6), "Excellent");
  assert.equal(getPerformance(4.5), "Very good");
  assert.equal(getPerformance(4), "Passed");
  assert.equal(getPerformance(2.9), "Needs improvement");
});

test("filters students by result", () => {
  const students = [
    { name: "Student A", grades: [4, 5] },
    { name: "Student B", grades: [2, 1] },
  ];
  assert.equal(filterStudents(students, "all").length, 2);
  assert.equal(filterStudents(students, "passed")[0].name, "Student A");
  assert.equal(filterStudents(students, "failed")[0].name, "Student B");
});
