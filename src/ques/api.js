// const express = require("express");

// const app = express();
// const PORT = 3000;

// app.use(express.json());

// let todos = [
//   { id: 1, title: "Learn Express", completed: false },
//   { id: 2, title: "Build REST API", completed: false },
// ];

// // GET All Todos
// app.get("/todos", (req, res) => {
//   res.status(200).json(todos);
// });

// // GET Single Todo
// app.get("/todos/:id", (req, res) => {
//   const id = Number(req.params.id);

//   const todo = todos.find((t) => t.id === id);

//   if (!todo) {
//     return res.status(404).json({ message: "Todo not found" });
//   }

//   res.status(200).json(todo);
// });

// // CREATE Todo
// app.post("/todos", (req, res) => {
//   const { title } = req.body;

//   if (!title) {
//     return res.status(400).json({
//       message: "Title is required",
//     });
//   }

//   const newTodo = {
//     id: todos.length + 1,
//     title,
//     completed: false,
//   };

//   todos.push(newTodo);

//   res.status(201).json({
//     message: "Todo created",
//     data: newTodo,
//   });
// });

// // UPDATE Todo
// app.put("/todos/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const { title, completed } = req.body;

//   const todo = todos.find((t) => t.id === id);

//   if (!todo) {
//     return res.status(404).json({
//       message: "Todo not found",
//     });
//   }

//   if (title !== undefined) {
//     todo.title = title;
//   }

//   if (completed !== undefined) {
//     todo.completed = completed;
//   }

//   res.status(200).json({
//     message: "Todo updated",
//     data: todo,
//   });
// });

// // DELETE Todo
// app.delete("/todos/:id", (req, res) => {
//   const id = Number(req.params.id);

//   const index = todos.findIndex((t) => t.id === id);

//   if (index === -1) {
//     return res.status(404).json({
//       message: "Todo not found",
//     });
//   }

//   todos.splice(index, 1);

//   res.status(200).json({
//     message: "Todo deleted",
//   });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/todoDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Todo Schema
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
});

const Todo = mongoose.model("Todo", todoSchema);

// =====================
// GET All Todos
// =====================
app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find();

    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// =====================
// GET Single Todo
// =====================
app.get("/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.status(200).json(todo);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// =====================
// CREATE Todo
// =====================
app.post("/todos", async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const newTodo = await Todo.create({
      title,
    });

    res.status(201).json({
      message: "Todo created",
      data: newTodo,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// =====================
// UPDATE Todo
// =====================
app.put("/todos/:id", async (req, res) => {
  try {
    const { title, completed } = req.body;

    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      {
        title,
        completed,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.status(200).json({
      message: "Todo updated",
      data: updatedTodo,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// =====================
// DELETE Todo
// =====================
app.delete("/todos/:id", async (req, res) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);

    if (!deletedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.status(200).json({
      message: "Todo deleted",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});