const express = require("express");
const router = express.Router();
const {
  updateTask,
  getAllTasks,
  createTask,
  getSingleTask,
  deleteTask,
} = require("../controllers/taskController");

router.post("/", createTask);
router.get("/", getAllTasks);
router.get("/:id", getSingleTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
