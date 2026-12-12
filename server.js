// const fs = require("fs");
// fs.writeFileSync("app.js", "console.log('hello world')");

// fs.writeFileSync("student.txt", "waxan ahay arday");

// console.log("file created");

// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.end("hello i am server");
// });

// server.listen(3000, () => {
//   console.log("server is runningon port 3000");
// });

const express = require("express");
const app = express();
const port = 4000;
app.use(express.json());

const login = (req, res, next) => {
  console.log(`iam first middleware`);
  next();
};

app.get("/", (req, res) => {
  res.send("Welcome to my website");
});

app.use(login);

const balance = [{ balance: "your balance is 400.000" }];

app.get("/", (req, res) => {
  res.send("Welcome Zaad Service");
});

app.get("/balance", (req, res) => {
  res.send(balance);
});

4;

app.post("/balance", (req, res) => {
  res.send({ message: "Hadhagagu kuguma filna" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
