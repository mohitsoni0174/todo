import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTodo,
  toggleComplete,
  deleteTodo,
  setFilter,
} from "../slices/todosSlice.js";

const categories = ["General", "Work", "Design"];
const filterLabels = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

export default function TodoApp() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const dispatch = useDispatch();
  const { items, filter } = useSelector((state) => state.todos);

  const filtered = items.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const summary = {
    total: items.length,
    completed: items.filter((todo) => todo.completed).length,
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <p className="eyebrow">Tasks</p>
          <h2>Task list</h2>
        </div>
      </div>

      <div className="todo-card">
        <div className="todo-input-row">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a new task, e.g. Publish roadmap"
          />
          <div className="category-field">
            <label htmlFor="category" className="category-label">
              Category
            </label>
            <select
              id="category"
              value={category}
              className="category-select"
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => {
              if (!text.trim()) return;
              dispatch(addTodo({ text: text.trim(), category }));
              setText("");
            }}
          >
            Add
          </button>
        </div>

        <div className="filter-row">
          {filterLabels.map((option) => (
            <button
              key={option.key}
              className={`filter-pill ${filter === option.key ? "active" : ""}`}
              onClick={() => dispatch(setFilter(option.key))}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="todo-list">
          {filtered.length ? (
            filtered.map((todo) => (
              <article
                key={todo.id}
                className={`todo-item ${todo.completed ? "completed" : ""}`}
              >
                <button
                  className="check-btn"
                  onClick={() => dispatch(toggleComplete(todo.id))}
                >
                  {todo.completed ? "✓" : ""}
                </button>
                <div className="todo-text">
                  <p>{todo.text}</p>
                  <span className="tag category">{todo.category}</span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => dispatch(deleteTodo(todo.id))}
                >
                  ×
                </button>
              </article>
            ))
          ) : (
            <p className="empty-state">
              No tasks found. Add something to get started.
            </p>
          )}
        </div>
      </div>

      <div className="dashboard-summary">
        <div className="summary-card">
          <p>Total tasks</p>
          <strong>{summary.total}</strong>
        </div>
        <div className="summary-card">
          <p>Completed</p>
          <strong>{summary.completed}</strong>
        </div>
      </div>
    </div>
  );
}
