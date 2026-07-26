import { useState } from 'react'

function parseTags(raw) {
  return raw
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export default function TodoForm({ onAdd, projects }) {
  const [text, setText] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const [project, setProject] = useState('')
  const [deadline, setDeadline] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    onAdd({
      text: trimmed,
      tags: parseTags(tagsInput),
      project: project.trim(),
      deadline: deadline || null,
    })

    setText('')
    setTagsInput('')
    setProject('')
    setDeadline('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-form__text"
        placeholder="What needs doing?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Todo text"
      />

      <div className="todo-form__row">
        <input
          type="text"
          className="todo-form__tags"
          placeholder="Tags (comma separated)"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          aria-label="Tags"
        />

        <input
          type="text"
          className="todo-form__project"
          placeholder="Project"
          list="project-options"
          value={project}
          onChange={(e) => setProject(e.target.value)}
          aria-label="Project"
        />
        <datalist id="project-options">
          {projects.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>

        <input
          type="datetime-local"
          className="todo-form__deadline"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          aria-label="Deadline"
        />
      </div>

      <button type="submit" className="todo-form__submit">
        Add todo
      </button>
    </form>
  )
}
