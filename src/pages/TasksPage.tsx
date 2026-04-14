import { useMemo, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useTasks } from "../hooks/useTasks";

function TasksPage() {
  const { user, logout } = useAuth();
  const { tasks, addTask, deleteTask, toggleTask, updateTask } = useTasks();
  const [taskTitle, setTaskTitle] = useState("");
  const [editingId, setEditingId] = useState("");

  const doneTasks = useMemo(
    () => tasks.filter((task) => task.done).length,
    [tasks]
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanTitle = taskTitle.trim();

    if (!cleanTitle) {
      return;
    }

    if (editingId) {
      updateTask(editingId, cleanTitle);
      setEditingId("");
    } else {
      addTask(cleanTitle);
    }

    setTaskTitle("");
  };

  const handleEdit = (id: string, title: string) => {
    setEditingId(id);
    setTaskTitle(title);
  };

  return (
    <main className="tasks-shell">
      <section className="hero-panel shadow-sm">
        <div>
          <span className="badge text-bg-light mb-3">Firebase + Context</span>
          <h1 className="display-6 fw-semibold">Task App</h1>
          <p className="mb-0 text-white-50">
            User: {user?.email || "No email"}
          </p>
        </div>

        <button className="btn btn-outline-light" onClick={() => void logout()}>
          Logout
        </button>
      </section>

      <section className="row g-4 mt-1">
        <div className="col-12 col-lg-5">
          <div className="card shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h4 mb-3">
                {editingId ? "Edit task" : "Create task"}
              </h2>

              <form onSubmit={handleSubmit} className="d-grid gap-3">
                <input
                  className="form-control"
                  type="text"
                  placeholder="Write a task"
                  value={taskTitle}
                  onChange={(event) => setTaskTitle(event.target.value)}
                />

                <button className="btn btn-dark" type="submit">
                  {editingId ? "Save changes" : "Add task"}
                </button>

                {editingId && (
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => {
                      setEditingId("");
                      setTaskTitle("");
                    }}
                  >
                    Cancel
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-7">
          <div className="card shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h4 mb-0">My tasks</h2>
                <span className="text-secondary">
                  {doneTasks}/{tasks.length} done
                </span>
              </div>

              {tasks.length === 0 ? (
                <div className="empty-state">
                  <p className="mb-0">No tasks yet. Add the first one.</p>
                </div>
              ) : (
                <div className="d-grid gap-3">
                  {tasks.map((task) => (
                    <article
                      key={task.id}
                      className={`task-item ${task.done ? "task-done" : ""}`}
                    >
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={task.done}
                          onChange={() => toggleTask(task.id)}
                        />
                        <label className="form-check-label">
                          {task.title}
                        </label>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-dark"
                          onClick={() => handleEdit(task.id, task.title)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => deleteTask(task.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default TasksPage;
