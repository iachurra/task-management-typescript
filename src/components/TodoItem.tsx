
import React from "react";
import type { Task } from "../context/TaskContext";
import { useTasks } from "../context/TaskContext";

interface TodoItemProps {
  todo: Task;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const { toggleTask, deleteTask } = useTasks();
  return (
    <div className="d-flex align-items-center gap-2">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTask(todo.id)}
      />

      <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
        {todo.text}
      </span>

      <button onClick={() => deleteTask(todo.id)} aria-label="Delete todo">
        🗑️
      </button>
    </div>
  );
};

export default TodoItem;
