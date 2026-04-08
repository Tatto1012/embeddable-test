import './ItemSearch.styles.css'

function ItemSearch({ value, onChange }) {
  return (
    <div className="item-search">
      <label className="item-search__label" htmlFor="item-search-input">
        Search
      </label>
      <input
        id="item-search-input"
        type="search"
        value={value}
        onChange={onChange}
        placeholder="Filter items…"
        autoComplete="off"
      />
    </div>
  )
}

export default ItemSearch
