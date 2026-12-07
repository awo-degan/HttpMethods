const express = require("express");
const app = express();
const port = 4000;

app.use(express.json());

let students = [
  { id: 1, name: "Gulled mohamed", age: 20 },
  { id: 2, name: "Abdirahman mohamed", age: 22 },
  { id: 3, name: "khaalid abdirahman sulub", age: 22 },
];

//GET Method
// GET - Home Route
app.get("/", (req, res) => {
  res.send("Hello World");
});

// GET - Get All Students
app.get("/students", (req, res) => {
  res.json(students);
});

// GET - Get Student By ID
app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.json(student);
});

// POST Method
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age,
  };

  students.push(newStudent);

  res.json(newStudent);
});

// PUT  Method
app.put("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.send("Student not found");
  }

  student.name = req.body.name;
  student.age = req.body.age;

  res.json(student);
});

// PATCH Method
app.patch("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.send("Student not found");
  }

  Object.assign(student, req.body);

  res.json(student);
});

// DELETE Method
app.delete("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.send("Student not found");
  }

  students = students.filter((s) => s.id !== Number(req.params.id));

  res.json({
    message: "Student deleted",
    data: student,
  });
});

// SERVER
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
