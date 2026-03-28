const express = require("express");

const todosRoutes = require("./Routes/todoRoutes");

const app = express();

app.use(express.json());

app.use("/api/todos", todosRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});