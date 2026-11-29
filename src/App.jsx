import { useEffect, useState } from 'react'

const STORAGE_KEY = 'todos'

function readSavedTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY)

  if (!savedTasks) {
    return { tasks: [], error: '' }
  }

  try {
    const tasks = JSON.parse(savedTasks)

    if (!Array.isArray(tasks)) {
      return { tasks: [], error: 'Saved tasks could not be loaded. Starting with an empty list.' }
    }

    return { tasks, error: '' }
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error
    }

    return { tasks: [], error: 'Saved tasks could not be loaded. Starting with an empty list.' }
  }
}

function App() {
  const [todoList, setTodoList] = useState(readSavedTasks)
  const [newTask, setNewTask] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todoList.tasks))
  }, [todoList.tasks])

  function addTask(event) {
    event.preventDefault()
    const text = newTask.trim()

    if (!text) {
      return
    }

    setTodoList((current) => ({
      ...current,
      tasks: [...current.tasks, { id: crypto.randomUUID(), text, completed: false }],
    }))
    setNewTask('')
  }

  function startEditing(task) {
    setEditingId(task.id)
    setEditText(task.text)
  }

  function saveTask(event, id) {
    event.preventDefault()
    const text = editText.trim()

    if (!text) {
      return
    }

    setTodoList((current) => ({
      ...current,
      tasks: current.tasks.map((task) =>
        task.id === id ? { ...task, text } : task,
      ),
    }))
    setEditingId(null)
    setEditText('')
  }

  function toggleTask(id) {
    setTodoList((current) => ({
      ...current,
      tasks: current.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    }))
  }

  function deleteTask(id) {
    setTodoList((current) => ({
      ...current,
      tasks: current.tasks.filter((task) => task.id !== id),
    }))
  }

  return (
    <main className="flex min-h-screen justify-center bg-slate-100 px-4 py-10 sm:py-16">
      <section className="h-fit w-full max-w-xl rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            My tasks
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            A simple list to keep you on track.
          </p>
        </header>

        <form
          aria-label="Add task"
          className="flex flex-col gap-2 sm:flex-row"
          onSubmit={addTask}
        >
          <label className="sr-only" htmlFor="new-task">
            New task
          </label>
          <input
            id="new-task"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="What needs to get done?"
            value={newTask}
          />
          <button
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            type="submit"
          >
            Add task
          </button>
        </form>

        {todoList.error && (
          <p className="mt-4 text-sm text-amber-700" role="alert">
            {todoList.error}
          </p>
        )}

        {todoList.tasks.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            No tasks yet.
          </p>
        ) : (
          <ul className="mt-5 divide-y divide-slate-100">
            {todoList.tasks.map((task) => (
              <li
                className="flex items-center gap-3 py-3"
                key={task.id}
              >
                <input
                  aria-label={`Mark ${task.text} complete`}
                  checked={task.completed}
                  className="size-4 shrink-0 accent-blue-600"
                  onChange={() => toggleTask(task.id)}
                  type="checkbox"
                />

                {editingId === task.id ? (
                  <form
                    className="flex min-w-0 flex-1 items-center gap-2"
                    onSubmit={(event) => saveTask(event, task.id)}
                  >
                    <label className="sr-only" htmlFor={`edit-${task.id}`}>
                      Edit {task.text}
                    </label>
                    <input
                      autoFocus
                      className="min-w-0 flex-1 rounded-md border border-slate-300 px-2 py-1 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      id={`edit-${task.id}`}
                      onChange={(event) => setEditText(event.target.value)}
                      value={editText}
                    />
                    <button
                      className="text-sm font-medium text-blue-700 hover:text-blue-900"
                      type="submit"
                    >
                      Save
                    </button>
                    <button
                      className="text-sm text-slate-500 hover:text-slate-700"
                      onClick={() => setEditingId(null)}
                      type="button"
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <>
                    <span
                      className={`min-w-0 flex-1 wrap-break-word text-sm ${
                        task.completed
                          ? 'text-slate-400 line-through'
                          : 'text-slate-700'
                      }`}
                    >
                      {task.text}
                    </span>
                    <button
                      aria-label={`Edit ${task.text}`}
                      className="text-sm font-medium text-slate-500 hover:text-blue-700"
                      onClick={() => startEditing(task)}
                      type="button"
                    >
                      Edit
                    </button>
                    <button
                      aria-label={`Delete ${task.text}`}
                      className="text-sm font-medium text-slate-500 hover:text-red-600"
                      onClick={() => deleteTask(task.id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
