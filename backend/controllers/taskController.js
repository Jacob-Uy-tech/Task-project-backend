const Task = require("../models/taskModel");

const createTask = async function (req, res) {
  try {
    const newTask = await Task.create(req.body);

    if (!newTask) {
      return res.status(400).json({ msg: `Unable to create task try again` });
    }

    return res.status(201).json({ status: "Success", data: newTask });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

const getAllTasks = async function (req, res) {
  try {
    const tasks = await Task.find();
    if (!tasks) {
      return res.status(404).json({ msg: `No task found` });
    }

    return res.status(200).json({ status: "Success", data: tasks });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

const getSingleTask = async function (req, res) {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ msg: `No task with ${id}found` });
    }
    return res.status(200).json({ status: "Success", data: task });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

const updateTask = async function (req, res) {
  try {
    const { id } = req.params;
    const updatedTask = await Task.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return res.status(404).json({ msg: `No task with ${id}found` });
    }
    return res.status(200).json({ status: "Success", data: updatedTask });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

const deleteTask = async function (req, res) {
  try {
    const { id } = req.params;
    await Task.findByIdAndDelete(id);
    return res.status(200).json({
      status: "Success",
      message: null,
    });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getSingleTask,
  updateTask,
  deleteTask,
};
