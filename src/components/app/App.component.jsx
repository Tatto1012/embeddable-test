import AddItemForm from '../add-item-form/AddItemForm.component.jsx'
import ItemList from '../item-list/ItemList.component.jsx'
import ItemSearch from '../item-search/ItemSearch.component.jsx'
import { useItemList } from '../../hooks/useItemList.js'
import './App.styles.css'

function App() {
  const {
    items,
    filteredItems,
    searchQuery,
    setSearchQuery,
    addItem,
    removeItem,
  } = useItemList()

  return (
    <main className="app">
      <h1>Item List Manager</h1>

      <AddItemForm addItem={addItem} />

      <ItemSearch
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <ItemList
        filteredItems={filteredItems}
        totalItemCount={items.length}
        removeItem={removeItem}
      />
    </main>
  )
}

export default App
