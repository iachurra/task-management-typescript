
import React, { useState } from "react";
import TodoItem from "./TodoItem";
import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import type { Task } from "../types";


const TodoList: React.FC = () => {
  const { tasks, filter, setFilter, addTask, toggleTask, deleteTask } = useTasks();
  const [newTask, setNewTask] = useState<string>("");

  // Filtered tasks for dashboard
  const visibleTasks = React.useMemo(() => {
    if (filter === "active") return tasks.filter((t: Task) => !t.completed);
    if (filter === "completed") return tasks.filter((t: Task) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const handleAdd = () => {
    addTask(newTask);
    setNewTask("");
  };

  return (
    <div className="todo-list">
      <h2 className="title">Your Todo List</h2>

      {/* Filter buttons */}
      <div className="d-flex gap-2 mb-3">
        <button onClick={() => setFilter("all")} disabled={filter === "all"}>
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          disabled={filter === "active"}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          disabled={filter === "completed"}
        >
          Completed
        </button>
      </div>

      {/* List */}
      <div className="d-flex flex-column gap-2 mb-3">
        {visibleTasks.map((task) => (
          <div key={task.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <TodoItem todo={task} />
            <Link to={`/tasks/${task.id}`} style={{ marginLeft: "auto" }}>Details</Link>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="input-group">
        <input
          type="text"
          value={newTask}
          placeholder="Add a task..."
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setNewTask(e.target.value)
          }
        />

        <button onClick={handleAdd}>Add Todo</button>
      </div>
    </div>
  );
};

export default TodoList;
