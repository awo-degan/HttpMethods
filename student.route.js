const express = require("express");
const router = express.Router();
const student_mid = require("../middleware/student_mid");

router.use(student_mid);
