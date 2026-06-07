import { useState, useEffect } from "react";
import "./App.css";

import AddTask from "./components/AddTask";
import TaskItem from "./components/TaskItem";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    const savedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(
      tasks.filter((item) => item.id !== id)
    );
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
            }
          : item
      )
    );
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setEditText(item.text);
  };

  const saveEdit = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? {
              ...item,
              text: editText,
            }
          : item
      )
    );

    setEditId(null);
    setEditText("");
  };

  return (
    <div className="container">
      <h1>Todo List</h1>

      <AddTask
        task={task}
        setTask={setTask}
        addTask={addTask}
      />

      <ul>
        {tasks.map((item) => (
          <TaskItem
            key={item.id}
            item={item}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            editId={editId}
            editText={editText}
            setEditText={setEditText}
            startEdit={startEdit}
            saveEdit={saveEdit}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;