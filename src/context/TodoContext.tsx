import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Todo, Filter } from "../types";

interface TodoContextType {
  todos: Todo[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  addTodo: (task: string) => void;
  toggleTodo: (id: string | number) => void;
  deleteTodo: (id: string | number) => void;
  updateTodo: (updated: Todo) => void;
}

const STORAGE_KEY = "todos_v1";

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    let parsed: Todo[] = [];
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = [];
    }
    setTimeout(() => setTodos(parsed), 0);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (task: string): void => {
    const trimmed = task.trim();
    if (trimmed === "") return;
    const newTodo: Todo = {
      id: Date.now().toString(),
      task: trimmed,
      completed: false,
    };
    setTodos((prev: Todo[]) => [...prev, newTodo]);
  };

  const toggleTodo = (id: string | number): void => {
    setTodos((prev: Todo[]) =>
      prev.map((t: Todo) => String(t.id) === String(id) ? { ...t, completed: !t.completed } : t)
    );
  };

  const deleteTodo = (id: string | number): void => {
    setTodos((prev: Todo[]) => prev.filter((t: Todo) => String(t.id) !== String(id)));
  };

  const updateTodo = (updated: Todo): void => {
    setTodos((prev: Todo[]) => prev.map((t: Todo) => t.id === updated.id ? updated : t));
  };

  const value = useMemo(() => ({
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
  }), [todos, filter]);

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export function useTodoContext(): TodoContextType {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodoContext must be used within a TodoProvider");
  return ctx;
}
