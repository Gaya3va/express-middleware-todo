const express = require("express");
const loggerMiddleware = require("./middleware/logger.middleware");
const todoRouter = require("./routes/todos.routes");

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.use("/todos", todoRouter);

app.get("/", (req, res) => {
  res.send("Todo API is running");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});

