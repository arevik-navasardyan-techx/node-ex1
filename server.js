const http = require("http");
const { v4 } = require("uuid");
const chalk = require("chalk");
const util = require("lodash");

const students = [
  { id: 1, name: "Arevik" },
  { id: 2, name: "Zara" },
  { id: 3, name: "Emil" },
  { id: 4, name: "Henzel" },
];
console.log(students);

const classes = [
  { id: 1, name: "Math" },
  { id: 2, name: "Biology" },
  { id: 3, name: "History" },
];

class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

class NotFoundError extends AppError {
  constructor(message = "Not Found") {
    super(message, 404);
  }
}

class ValidationError extends AppError {
  constructor(message = "Validation Error") {
    super(message, 400);
  }
}

function handleError(res, error) {
  console.error(error);
  res.writeHead(error.statusCode || 500, {
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify({ error: error.message }));
}

const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    try {
      const url = req.url;

      switch (true) {
        case url === "/":
          res.writeHead(200, { "Content-Type": "text/plain" });
          res.end("Welcome to my first node server!");
          break;

        case url === "/students":
          res.end(JSON.stringify(students));
          break;

        case url === "/classes":
          res.end(JSON.stringify(classes));
          break;

        case url === "/students/random":
          const randomStudent = util.sample(students);
          // const randomStudent = students[Math.floor(Math.random() * students.length)];
          res.end(JSON.stringify(randomStudent));
          break;

        case url === "/classes/random":
          const randomClass =
            classes[Math.floor(Math.random() * classes.length)];
          res.end(JSON.stringify(randomClass));
          break;

        case url.startsWith("/students/"):
          const studentId = parseInt(url.split("/")[2]);
          if (isNaN(studentId)) throw new ValidationError("Invalid student ID");
          const student = students.find((s) => s.id === studentId);
          if (!student) throw new NotFoundError("Student not found");
          res.end(JSON.stringify(student));
          break;

        case url.startsWith("/classes/"):
          const classId = parseInt(url.split("/")[2]);
          if (isNaN(classId)) throw new ValidationError("Invalid class ID");
          const cls = classes.find((c) => c.id === classId);
          if (!cls) throw new NotFoundError("Class not found");
          res.end(JSON.stringify(cls));
          break;

        default:
          throw new NotFoundError("Route not found");
      }
    } catch (err) {
      handleError(res, err);
    }
  } else if (req.method === "POST") {
    if (req.url === "/students") {
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", () => {
        try {
          const { name } = JSON.parse(body);
          if (!name) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Name is required" }));
            return;
          }
          const newStudent = { id: 5, name };
          students.push(newStudent);
          console.log("New student added:", newStudent);
          res.writeHead(201, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({ message: "Student created", student: newStudent })
          );
        } catch {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Invalid JSON" }));
        }
      });
    } else if (req.url === "/classes") {
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", () => {
        try {
          const { name } = JSON.parse(body);
          if (!name) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Name is required" }));
            return;
          }
          const newClass = { id: uuidv4(), name };
          classes.push(newClass);
          console.log("New class added:", newClass);
          res.writeHead(201, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({ message: "Class created", class: newClass })
          );
        } catch {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Invalid JSON" }));
        }
      });
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Not Found" }));
    }
  }
});

server.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});

// Use ^ for faster minor and patch updates.

// Use ~ or exact for critical libraries where even tiny changes could cause bugs. Allows changes only in patch(bug fix)
