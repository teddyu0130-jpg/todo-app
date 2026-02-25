'use client'

import { useEffect, useState, useRef } from 'react'
import type { Todo } from '@/lib/todos'
import {
  createTodo,
  getTodos,
  updateTodoTitle,
  toggleTodoDone,
  deleteTodo,
} from '@/lib/todos'
import styles from './page.module.css'

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTitle, setNewTitle] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const editInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    getTodos()
      .then(setTodos)
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus()
    }
  }, [editingId])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title) return

    const todo = await createTodo(title)
    setTodos((prev) => [todo, ...prev])
    setNewTitle('')
  }

  async function handleToggle(id: string, currentDone: boolean) {
    const updated = await toggleTodoDone(id, !currentDone)
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
  }

  function startEditing(todo: Todo) {
    setEditingId(todo.id)
    setEditingTitle(todo.title)
  }

  async function handleUpdate(id: string) {
    const title = editingTitle.trim()
    if (!title) {
      setEditingId(null)
      return
    }
    const updated = await updateTodoTitle(id, title)
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
    setEditingId(null)
  }

  async function handleDelete(id: string) {
    await deleteTodo(id)
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const doneCount = todos.filter((t) => t.is_done).length

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>TODO</h1>
        {todos.length > 0 && (
          <span className={styles.counter}>
            {doneCount} / {todos.length} done
          </span>
        )}
      </header>

      <form onSubmit={handleCreate} className={styles.form}>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="What needs to be done?"
          className={styles.input}
        />
        <button type="submit" className={styles.addButton} disabled={!newTitle.trim()}>
          Add
        </button>
      </form>

      {loading ? (
        <div className={styles.empty}>Loading...</div>
      ) : todos.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyIcon}>&#x1F4DD;</p>
          <p>No todos yet. Add one above!</p>
        </div>
      ) : (
        <ul className={styles.list}>
          {todos.map((todo) => (
            <li key={todo.id} className={`${styles.item} ${todo.is_done ? styles.done : ''}`}>
              <button
                className={`${styles.checkbox} ${todo.is_done ? styles.checked : ''}`}
                onClick={() => handleToggle(todo.id, todo.is_done)}
                aria-label={todo.is_done ? 'Mark as incomplete' : 'Mark as complete'}
              >
                {todo.is_done && (
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                    <path
                      d="M1 5L4.5 8.5L11 1.5"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

              {editingId === todo.id ? (
                <input
                  ref={editInputRef}
                  className={styles.editInput}
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  onBlur={() => handleUpdate(todo.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleUpdate(todo.id)
                    if (e.key === 'Escape') setEditingId(null)
                  }}
                />
              ) : (
                <span
                  className={styles.text}
                  onDoubleClick={() => startEditing(todo)}
                >
                  {todo.title}
                </span>
              )}

              <div className={styles.actions}>
                {editingId !== todo.id && (
                  <button
                    className={styles.editButton}
                    onClick={() => startEditing(todo)}
                    aria-label="Edit"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                )}
                <button
                  className={styles.deleteButton}
                  onClick={() => handleDelete(todo.id)}
                  aria-label="Delete"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
