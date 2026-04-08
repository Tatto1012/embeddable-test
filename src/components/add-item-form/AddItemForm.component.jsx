import { useState } from 'react'
import DuplicateMessage from '../duplicate-message/DuplicateMessage.component.jsx'
import './AddItemForm.styles.css'

function AddItemForm({ addItem }) {
  const [value, setValue] = useState('')
  const [duplicateMessage, setDuplicateMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const result = addItem(value)
    
    if (result.ok) {
      setValue('')
      setDuplicateMessage('')
    } else if (result.reason === 'duplicate') {
      setDuplicateMessage('That item already exists.')
    }
  }

  function handleChange(e) {
    setValue(e.target.value)
    if (duplicateMessage) setDuplicateMessage('')
  }

  return (
    <div className="add-item-form">
      <form className="add-item-form__row" onSubmit={handleSubmit}>
        <label className="add-item-form__sr-only" htmlFor="add-item-input">
          New item
        </label>
        <input
          id="add-item-input"
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="Add an item…"
          autoComplete="off"
        />
        <button type="submit">Add</button>
      </form>
      <DuplicateMessage message={duplicateMessage} />
    </div>
  )
}

export default AddItemForm
