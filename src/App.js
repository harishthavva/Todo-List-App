import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todoList, setTodoList] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const newTodoItem = () => {
    if (!input.trim()) return;

    const newItem = {
      id: Date.now(),
      text: input,
      completed: false
    };

    setTodoList(prev => [...prev, newItem]);
    setInput("");
  };

  const checkToggle = (id) => {
    setTodoList(prev =>
      prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const itemDelete = (id) => {
    setTodoList(prev => prev.filter(t => t.id !== id));
  };

  const editTodoItem = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const updateTodoItem = (id) => {
    setTodoList(prev =>
      prev.map(t =>
        t.id === id ? { ...t, text: editText } : t
      )
    );
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4">

        <h3 className="text-center mb-4">Harish Todo App</h3>

        {/* Input Section */}
        <div className="input-group mb-3">
          <input
            className="form-control"
            placeholder="Enter the Todo Tasks"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="btn btn-primary" onClick={newTodoItem}>
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="list-group">
          {todoList.map(t => (
            <li
              key={t.id}
              className="list-group-item d-flex align-items-center justify-content-between"
            >
              <div className="d-flex align-items-center gap-2">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={t.completed}
                  onChange={() => checkToggle(t.id)}
                />

                {editId === t.id ? (
                  <input
                    className="form-control"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                ) : (
                  <span className={t.completed ? "completed-text" : ""}>
                    {t.text}
                  </span>
                )}
              </div>

              <div className="btn-group">
                {editId === t.id ? (
                  <>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => updateTodoItem(t.id)}
                    >
                      Save
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => editTodoItem(t)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => itemDelete(t.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>

        {todoList.length === 0 && (
          <p className="text-center text-muted mt-3">
            No todos yet. Add one 👆
          </p>
        )}

      </div>
    </div>
  );
}

export default App;
