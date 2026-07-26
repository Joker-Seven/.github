import {
  formatDeadline,
  formatTimeRemaining,
  isOverdue,
  isUrgent,
} from '../utils/deadline'

export default function TodoItem({ todo, onToggle, onDelete }) {
  const urgent = !todo.completed && isUrgent(todo.deadline)
  const overdue = !todo.completed && isOverdue(todo.deadline)

  return (
    <li
      className={`todo-item${todo.completed ? ' todo-item--done' : ''}${
        urgent ? ' todo-item--urgent' : ''
      }`}
    >
      <label className="todo-item__main">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Mark "${todo.text}" as complete`}
        />
        <span className={todo.completed ? 'todo-item__text--done' : ''}>
          {todo.text}
        </span>
      </label>

      <div className="todo-item__meta">
        {todo.project && (
          <span className="badge badge--project">{todo.project}</span>
        )}
        {todo.tags.map((tag) => (
          <span key={tag} className="badge badge--tag">
            #{tag}
          </span>
        ))}
        {todo.deadline && (
          <span
            className={`badge badge--deadline${overdue ? ' badge--overdue' : ''}${
              urgent ? ' badge--urgent' : ''
            }`}
            title={formatDeadline(todo.deadline)}
          >
            {formatDeadline(todo.deadline)} · {formatTimeRemaining(todo.deadline)}
          </span>
        )}
      </div>

      <button
        type="button"
        className="todo-item__delete"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.text}"`}
      >
        ×
      </button>
    </li>
  )
}
