# Student Grade Tracker

A browser app to record student grades, calculate averages, and see who passed. Built with plain HTML, CSS, and JavaScript, with no dependencies.

**Live app:** https://katherine-vasquez.github.io/student-grade-tracker/

![Student Grade Tracker with four students](./screenshots/students.png)

## Features

- Add, edit, and remove students
- Enter any number of grades for each student, on a 0 to 5 scale
- See each student's average and result
- Show all students, only those who passed, or only those who did not
- Clear messages when a grade is missing or not valid
- Data is saved in the browser

## Run it locally

```bash
git clone https://github.com/katherine-vasquez/student-grade-tracker.git
cd student-grade-tracker
```

Then open `index.html` in your browser. There is nothing to install.

## Tests

The tests cover the grade rules. They need Node.js 20 or later:

```bash
npm test
```

## How it works

- `grades.js` has the rules: reading grades, averages, results, and filters.
- `app.js` connects those rules to the page and saves the students in `localStorage`.
- A student passes with an average of 3 or more.

The data stays in one browser. There are no accounts and no server.
