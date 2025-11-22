import React, { useState, useEffect } from "react";

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("todo");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { text: newTask.trim(), completed: false }]);
    setNewTask("");
  };

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditingText(tasks[index].text);
  };

  const saveEdit = (index) => {
    if (!editingText.trim()) return;
    const updated = [...tasks];
    updated[index].text = editingText.trim();
    setTasks(updated);
    setEditingIndex(null);
    setEditingText("");
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditingText("");
  };

  const deleteTask = (index) => {
    if (window.confirm("Delete this task?")) {
      const updated = [...tasks];
      updated.splice(index, 1);
      setTasks(updated);
    }
  };

  const filteredTasks = tasks.filter(
    (task) =>
      ((tab === "todo" && !task.completed) || (tab === "completed" && task.completed)) &&
      task.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="todo-container">
      <h2 className="app-title">🌟 TaskFlow</h2>

      {/* Add Task */}
      <div className="input-group">
        <input
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask} title="Add Task">➕</button>
      </div>

      {/* Search */}
      <div className="input-group search">
        <span className="search-icon">🔍</span>
        <input
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Tabs */}
      <div className="tabs">
        {["todo", "completed"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={tab === t ? "active-tab" : ""}
          >
            {t === "todo" ? "To Do" : "Completed"}
          </button>
        ))}
      </div>

      {/* Task List */}
      <ul className="task-list">
        {filteredTasks.length === 0 && <li className="no-tasks">No tasks found</li>}
        {filteredTasks.map((task, index) => (
          <li key={index} className={`task-item ${task.completed ? "completed" : ""}`}>
            {editingIndex === index ? (
              <input
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveEdit(index);
                  if (e.key === "Escape") cancelEdit();
                }}
                autoFocus
              />
            ) : (
              <span>{task.text}</span>
            )}

            <div className="task-actions">
              <button onClick={() => toggleComplete(index)} title={task.completed ? "Undo" : "Complete"}>
                {task.completed ? "↩️" : "✔️"}
              </button>
              {editingIndex === index ? (
                <>
                  <button onClick={() => saveEdit(index)} title="Save">💾</button>
                  <button onClick={cancelEdit} title="Cancel">❌</button>
                </>
              ) : (
                <button onClick={() => startEdit(index)} title="Edit">✏️</button>
              )}
              <button onClick={() => deleteTask(index)} title="Delete">🗑️</button>
            </div>
          </li>
        ))}
      </ul>

      <style>{`
        .todo-container {
          max-width: 700px;
          margin: 50px auto;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(15px);
          padding: 50px;
          border-radius: 25px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
          transition: all 0.3s;
        }

        .app-title {
          text-align: center;
          font-size: 3rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 40px;
          letter-spacing: 1px;
        }

        .input-group {
          display: flex;
          margin-bottom: 20px;
        }

        .input-group input {
          flex: 1;
          padding: 16px;
          border-radius: 15px;
          border: none;
          outline: none;
          font-size: 18px;
          background: rgba(255,255,255,0.4);
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
          transition: all 0.3s;
        }

        .input-group input:focus {
          background: rgba(255,255,255,0.6);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }

        .input-group button {
          margin-left: 12px;
          padding: 0 22px;
          border-radius: 15px;
          border: none;
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          color: white;
          cursor: pointer;
          font-size: 20px;
          font-weight: bold;
          transition: all 0.3s;
        }

        .input-group button:hover {
          transform: scale(1.05);
        }

        .input-group.search {
          position: relative;
          margin-bottom: 30px;
        }

        .search-icon {
          position: absolute;
          left: 18px;
          top: 50%;
          transform: translateY(-50%);
          color: #555;
          font-size: 20px;
        }

        .input-group.search input {
          padding-left: 45px;
        }

        .tabs {
          text-align: center;
          margin-bottom: 30px;
        }

        .tabs button {
          padding: 14px 30px;
          margin: 0 8px;
          border-radius: 50px;
          border: none;
          cursor: pointer;
          font-weight: bold;
          font-size: 16px;
          background: rgba(255,255,255,0.3);
          color: #333;
          transition: all 0.3s;
        }

        .tabs .active-tab {
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          color: white;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        }

        .task-list {
          list-style: none;
          padding: 0;
        }

        .task-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 25px;
          margin-bottom: 18px;
          border-radius: 20px;
          background: rgba(255,255,255,0.5);
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
          transition: all 0.3s;
        }

        .task-item.completed {
          background: rgba(200, 255, 200, 0.5);
          color: #155724;
          text-decoration: line-through;
        }

        .task-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.1);
        }

        .task-actions button {
          margin-left: 12px;
          background: transparent;
          border: none;
          cursor: pointer;
          font-size: 22px;
          transition: all 0.3s;
        }

        .task-actions button:hover {
          transform: scale(1.2);
          color: #4facfe;
        }

        .task-item input {
          flex: 1;
          padding: 12px 14px;
          font-size: 17px;
          border-radius: 15px;
          border: none;
          outline: none;
          background: rgba(255,255,255,0.6);
        }

        .no-tasks {
          text-align: center;
          color: #555;
          padding: 25px 0;
          font-size: 18px;
          font-style: italic;
        }
      `}</style>
    </div>
  );
};

export default TodoApp;
