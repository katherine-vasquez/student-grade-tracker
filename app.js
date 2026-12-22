// Page behavior: reads the form, saves the students, and draws the table.
const STORAGE_KEY = "student-grade-tracker";

const form = document.querySelector("#student-form");
const formTitle = document.querySelector("#form-title");
const nameInput = document.querySelector("#name");
const gradesInput = document.querySelector("#grades");
const errorMessage = document.querySelector("#error");
const submitButton = document.querySelector("#submit");
const cancelButton = document.querySelector("#cancel");
const filterSelect = document.querySelector("#filter");
const table = document.querySelector("#table");
const rows = document.querySelector("#rows");
const emptyMessage = document.querySelector("#empty");
const summary = document.querySelector("#summary");

let students = loadStudents();
let editingId = null;

function loadStudents() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function resetForm() {
  editingId = null;
  form.reset();
  errorMessage.textContent = "";
  formTitle.textContent = "Add a student";
  submitButton.textContent = "Add student";
  cancelButton.hidden = true;
}

function startEditing(student) {
  editingId = student.id;
  nameInput.value = student.name;
  gradesInput.value = student.grades.join(", ");
  errorMessage.textContent = "";
  formTitle.textContent = `Edit ${student.name}`;
  submitButton.textContent = "Save changes";
  cancelButton.hidden = false;
  nameInput.focus();
}

function removeStudent(student) {
  if (!confirm(`Remove ${student.name}?`)) return;
  students = students.filter((item) => item.id !== student.id);
  if (editingId === student.id) resetForm();
  saveStudents();
  render();
}

function createCell(text, className) {
  const cell = document.createElement("td");
  cell.textContent = text;
  if (className) cell.className = className;
  return cell;
}

function createButton(text, label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "secondary";
  button.textContent = text;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
}

function createRow(student) {
  const average = calculateAverage(student.grades);
  const row = document.createElement("tr");
  const actions = createCell("", "actions");
  actions.append(
    createButton("Edit", `Edit ${student.name}`, () => startEditing(student)),
    createButton("Remove", `Remove ${student.name}`, () => removeStudent(student)),
  );
  row.append(
    createCell(student.name),
    createCell(student.grades.join(", ")),
    createCell(average.toFixed(2), "number"),
    createCell(getPerformance(average), hasPassed(average) ? "passed" : "failed"),
    actions,
  );
  return row;
}

function render() {
  const visible = filterStudents(students, filterSelect.value);
  const passed = filterStudents(students, "passed").length;

  rows.replaceChildren(...visible.map(createRow));
  table.hidden = visible.length === 0;
  emptyMessage.hidden = visible.length > 0;
  emptyMessage.textContent = students.length === 0 ? "No students yet. Add the first one." : "No students match this filter.";
  summary.textContent = students.length === 0 ? "" : `${passed} of ${students.length} passed`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();

  let grades;
  try {
    if (name === "") throw new Error("Enter the student's name.");
    grades = parseGrades(gradesInput.value);
  } catch (error) {
    errorMessage.textContent = error.message;
    return;
  }

  if (editingId === null) {
    students.push({ id: Date.now(), name, grades });
  } else {
    students = students.map((student) => (student.id === editingId ? { ...student, name, grades } : student));
  }

  saveStudents();
  resetForm();
  render();
  nameInput.focus();
});

cancelButton.addEventListener("click", resetForm);
filterSelect.addEventListener("change", render);

render();
