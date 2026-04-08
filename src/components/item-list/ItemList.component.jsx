import './ItemList.styles.css'

function ItemList({ filteredItems, totalItemCount, removeItem }) {
  function handleDelete(item) {
    const ok = window.confirm(
      `¿Seguro que deseas eliminar "${item.text}"?`,
    )
    if (!ok) return
    removeItem(item.id)
  }

  return (
    <ul className="item-list">
      {filteredItems.length === 0 ? (
        <li className="item-list__empty">
          {totalItemCount === 0
            ? 'No items yet. Add one above.'
            : 'No items match your search.'}
        </li>
      ) : (
        filteredItems.map((item) => (
          <li key={item.id} className="item-list__item">
            <span>{item.text}</span>
            <button type="button" onClick={() => handleDelete(item)}>
              Delete
            </button>
          </li>
        ))
      )}
    </ul>
  )
}

export default ItemList
