const express = require("express");
const cors = require("cors");
const app = express();
// CORS configuration
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://mernstack-task-project.onrender.com",
    ],
  }),
);

app.use(express.json());
const taskRouter = require("../backend/routes/taskRoute");

app.use("/api/v1/tasks", taskRouter);

module.exports = app;
