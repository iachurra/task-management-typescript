import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import type { Task } from "../context/TaskContext";

const TaskEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { tasks, updateTask } = useTasks();
  const taskObj = tasks.find((t: Task) => String(t.id) === id);

  const [text, setText] = useState<string>(taskObj ? taskObj.text : "");
  const [completed, setCompleted] = useState<boolean>(taskObj ? taskObj.completed : false);
  const [error, setError] = useState<string>("");

  if (!taskObj) {
    return (
      <div style={{ maxWidth: 400, margin: "2rem auto" }}>
        <h2>Task not found</h2>
        <Link to="/">Back to dashboard</Link>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Task text cannot be empty.");
      return;
    }
    updateTask({ ...taskObj, text: trimmed, completed });
    navigate(`/tasks/${taskObj.id}`);
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Edit Task</h2>
      <form onSubmit={handleSave}>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="task-text">Task:</label><br />
          <input
            id="task-text"
            type="text"
            value={text}
            onChange={e => { setText(e.target.value); setError(""); }}
            style={{ width: "100%", padding: 4 }}
            autoFocus
          />
          {error && <div style={{ color: "red", fontSize: "0.9em" }}>{error}</div>}
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>
            <input
              type="checkbox"
              checked={completed}
              onChange={e => setCompleted(e.target.checked)}
            />
            Completed
          </label>
        </div>
        <button type="submit">Save</button>
  <button type="button" style={{ marginLeft: 8 }} onClick={() => navigate(`/tasks/${taskObj.id}`)}>Cancel</button>
      </form>
    </div>
  );
};

export default TaskEdit;
