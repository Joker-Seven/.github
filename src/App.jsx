import { useEffect, useMemo, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import { useLocalStorage } from './hooks/useLocalStorage'
import { isUrgent } from './utils/deadline'
import './App.css'

function sortTodos(todos, now) {
  return [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1

    if (!a.completed) {
      const aUrgent = isUrgent(a.deadline, now)
      const bUrgent = isUrgent(b.deadline, now)
      if (aUrgent !== bUrgent) return aUrgent ? -1 : 1

      if (a.deadline && b.deadline) {
        return new Date(a.deadline) - new Date(b.deadline)
      }
      if (a.deadline !== b.deadline) return a.deadline ? -1 : 1
    }

    return a.createdAt - b.createdAt
  })
}

function App() {
  const [todos, setTodos] = useLocalStorage('todos', [])
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const projects = useMemo(() => {
    const names = new Set(todos.map((todo) => todo.project).filter(Boolean))
    return [...names].sort()
  }, [todos])

  const sortedTodos = useMemo(() => sortTodos(todos, now), [todos, now])

  const stats = useMemo(() => {
    const open = todos.filter((t) => !t.completed)
    return {
      open: open.length,
      urgent: open.filter((t) => isUrgent(t.deadline, now)).length,
      done: todos.length - open.length,
    }
  }, [todos, now])

  function handleAdd({ text, tags, project, deadline }) {
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text,
        tags,
        project,
        deadline,
        completed: false,
        createdAt: Date.now(),
      },
    ])
  }

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function handleDelete(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1>To-Do List</h1>
        <dl className="stats">
          <div className="stats__item">
            <dt>Open</dt>
            <dd>{stats.open}</dd>
          </div>
          <div className="stats__item stats__item--urgent">
            <dt>Due &lt;24h</dt>
            <dd>{stats.urgent}</dd>
          </div>
          <div className="stats__item">
            <dt>Done</dt>
            <dd>{stats.done}</dd>
          </div>
        </dl>
      </header>
      <TodoForm onAdd={handleAdd} projects={projects} />
      <TodoList todos={sortedTodos} onToggle={handleToggle} onDelete={handleDelete} />
    </main>
  )
}

export default App
