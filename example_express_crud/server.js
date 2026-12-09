


import express from "express";

import HttpError from "./middlware/httpError.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json("Hello from student server");
});

const studentList = [
  {
    id: 1,
    name: "Harry",
    course: "BCA",
    age: 20,
  },
  {
    id: 2,
    name: "Peter",
    course: "BCA",
    age: 21,
  },
];

// get all students //

app.get("/studentList", (req, res, next) => {
  try {
    if (studentList.length === 0) {
      return res.status(200).json({
        message: "no student data found",
      });
    }

    res.status(200).json({
      success: true,
      message: "student data found successfully",
      total: studentList.length,
      studentList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// create //

app.post("/add", (req, res, next) => {
  const { name, course, age } = req.body;

  if (name === undefined || course === undefined || age === undefined) {
    return next(
      new HttpError("name, course and age data is required", 400)
    );
  }

  const newStudent = {
    id: new Date().getTime(),
    name,
    course,
    age,
  };

  studentList.push(newStudent);

  res.status(201).json({
    success: true,
    message: "student added successfully",
    newStudent,
  });
});

// get student by id //

app.get("/student/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    const studentFound = studentList.find(
      (s) => s.id === Number(id)
    );

    if (!studentFound) {
      return next(
        new HttpError("student not found with this id", 404)
      );
    }

    res.status(200).json({
      success: true,
      message: "student data found successfully",
      studentFound,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// patch //

app.patch("/updatestudent/:id", (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const studentFound = studentList.find(
      (s) => s.id === id
    );

    if (!studentFound) {
      return next(
        new HttpError("student not found with this id", 404)
      );
    }

    const { name, course, age } = req.body;

    if (name && name.trim() !== "") {
      studentFound.name = name;
    }

    if (course && course.trim() !== "") {
      studentFound.course = course;
    }

    if (age !== undefined) {
      studentFound.age = age;
    }

    res.status(200).json({
      message: "student updated successfully",
      studentFound,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// put //

app.put("/update/:id", (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const index = studentList.findIndex(
      (s) => s.id === id
    );

    if (index === -1) {
      return next(
        new HttpError("student not found with this id", 404)
      );
    }

    const { name, course, age } = req.body;

    studentList[index] = {
      id: studentList[index].id,
      name,
      course,
      age,
    };

    const update = studentList[index];

    res.status(200).json({
      message: "student updated successfully",
      update,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// delete //

app.delete("/delete/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    const index = studentList.findIndex(
      (s) => s.id === Number(id)
    );

    if (index === -1) {
      return next(
        new HttpError("student not found with this id", 404)
      );
    }

    studentList.splice(index, 1);

    res.status(200).json({
      success: true,
      message: "student data deleted successfully",
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// undefined route handling //

app.use((req, res, next) => {
  next(new HttpError("requested route not found", 404));
});

// centralized error handling //

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res
    .status(error.statusCode || 500)
    .json({
      error: error.message || "internal server error",
    });
});

const port = 5000;

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`server is running on port ${port}`);
});
