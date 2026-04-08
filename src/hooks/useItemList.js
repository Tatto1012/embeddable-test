import { useCallback, useMemo, useState } from 'react'
import { normalize } from '../helpers/normalize.js'

export function useItemList() {
  const [items, setItems] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(
    () =>
      items.filter((item) =>
        item.text.toLowerCase().includes(searchQuery.trim().toLowerCase()),
      ),
    [items, searchQuery],
  )

  const addItem = useCallback((text) => {
    const trimmed = text.trim()
    if (trimmed === '') return { ok: false, reason: 'empty' }

    const key = normalize(trimmed)
    let outcome = { ok: false, reason: 'duplicate' }
    setItems((prev) => {
      if (prev.some((item) => normalize(item.text) === key)) {
        return prev
      }
      outcome = { ok: true }
      return [...prev, { id: crypto.randomUUID(), text: trimmed }]
    })
    return outcome
  }, [])

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return {
    items,
    filteredItems,
    searchQuery,
    setSearchQuery,
    addItem,
    removeItem,
  }
}
