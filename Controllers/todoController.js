let todos = [];
let idCounter = 1;


exports.createTodo = (req, res) => {

  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "title is required" });
  }

  const newTodo = {
    id: idCounter++,
    title,
    isCompleted: false
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
};


exports.getAllTodos = (req, res) => {
  res.json(todos);
};


exports.getTodoById = (req, res) => {

  const id = parseInt(req.params.id);

  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.json(todo);
};


exports.updateTodo = (req, res) => {

  const id = parseInt(req.params.id);

  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  const { title, isCompleted } = req.body;

  if (title !== undefined) {
    todo.title = title;
  }

  if (isCompleted !== undefined) {
    todo.isCompleted = isCompleted;
  }

  res.json(todo);
};


exports.deleteTodo = (req, res) => {

  const id = parseInt(req.params.id);

  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todos.splice(index, 1);

  res.status(204).send();
};