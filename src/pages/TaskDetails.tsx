import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

const TaskDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, toggleTask, deleteTask } = useTasks();
  const task = tasks.find((t) => String(t.id) === id);

  if (!task) {
    return <div>Task not found. <button onClick={() => navigate("/")}>Back</button></div>;
  }

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Task Details</h2>
      <div><strong>Task:</strong> {task.text}</div>
      <div><strong>Status:</strong> {task.completed ? "Completed" : "Active"}</div>
      <div style={{ marginTop: "1rem" }}>
        <button onClick={() => toggleTask(task.id)}>
          {task.completed ? "Mark as Incomplete" : "Mark as Complete"}
        </button>
        <button onClick={() => { deleteTask(task.id); navigate("/"); }} style={{ marginLeft: 8 }}>
          Delete
        </button>
        <Link to={`/tasks/${task.id}/edit`} style={{ marginLeft: 8 }}>Edit</Link>
        <button onClick={() => navigate("/")} style={{ marginLeft: 8 }}>Back</button>
      </div>
    </div>
  );
};

export default TaskDetails;
