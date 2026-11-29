import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App.jsx'

afterEach(cleanup)

beforeEach(() => {
  localStorage.clear()
})

describe('todo app', () => {
  it('adds a task and saves it to localStorage', () => {
    render(<App />)

    fireEvent.change(screen.getByLabelText('New task'), {
      target: { value: 'Buy milk' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add task' }))

    expect(screen.getByText('Buy milk')).toBeTruthy()
    const savedTasks = JSON.parse(localStorage.getItem('todos'))
    expect(savedTasks).toHaveLength(1)
    expect(savedTasks[0]).toMatchObject({ text: 'Buy milk', completed: false })
    expect(savedTasks[0].id).toBeTruthy()
  })

  it('does not add an empty or whitespace-only task', () => {
    render(<App />)
    const input = screen.getByLabelText('New task')
    const form = screen.getByRole('form', { name: 'Add task' })

    fireEvent.change(input, { target: { value: '   ' } })
    fireEvent.submit(form)

    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
    expect(JSON.parse(localStorage.getItem('todos') ?? '[]')).toHaveLength(0)
  })

  it('loads saved tasks from localStorage', () => {
    localStorage.setItem(
      'todos',
      JSON.stringify([{ id: 'saved-1', text: 'Read book', completed: false }]),
    )

    render(<App />)

    expect(screen.getByText('Read book')).toBeTruthy()
  })

  it('recovers from invalid localStorage JSON', () => {
    localStorage.setItem('todos', '{invalid json')

    render(<App />)

    expect(screen.getByText('No tasks yet.')).toBeTruthy()
  })

  it('edits only the selected task when task text is duplicated', () => {
    localStorage.setItem(
      'todos',
      JSON.stringify([
        { id: 'first', text: 'Buy milk', completed: false },
        { id: 'second', text: 'Buy milk', completed: false },
      ]),
    )
    render(<App />)
    const secondTask = screen.getAllByRole('listitem')[1]

    fireEvent.click(
      within(secondTask).getByRole('button', { name: 'Edit Buy milk' }),
    )
    fireEvent.change(within(secondTask).getByRole('textbox'), {
      target: { value: 'Buy eggs' },
    })
    fireEvent.click(within(secondTask).getByRole('button', { name: 'Save' }))

    expect(screen.getAllByText('Buy milk')).toHaveLength(1)
    expect(screen.getByText('Buy eggs')).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('todos'))[1].text).toBe('Buy eggs')
  })

  it('toggles completion and saves the completed state', () => {
    localStorage.setItem(
      'todos',
      JSON.stringify([{ id: 'read', text: 'Read book', completed: false }]),
    )
    render(<App />)

    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Mark Read book complete' }),
    )

    expect(
      screen.getByRole('checkbox', { name: 'Mark Read book complete' }).checked,
    ).toBe(true)
    expect(JSON.parse(localStorage.getItem('todos'))[0].completed).toBe(true)
  })

  it('deletes only the selected task when task text is duplicated', () => {
    localStorage.setItem(
      'todos',
      JSON.stringify([
        { id: 'first', text: 'Buy milk', completed: false },
        { id: 'second', text: 'Buy milk', completed: false },
      ]),
    )
    render(<App />)
    const secondTask = screen.getAllByRole('listitem')[1]

    fireEvent.click(
      within(secondTask).getByRole('button', { name: 'Delete Buy milk' }),
    )

    expect(screen.getAllByText('Buy milk')).toHaveLength(1)
    expect(JSON.parse(localStorage.getItem('todos'))).toEqual([
      { id: 'first', text: 'Buy milk', completed: false },
    ])
  })
})
