import React from "react";

function CardControls({
  filterTitle,
  searchText,
  titleOptions,
  onFilterChange,
  onSearchChange,
  onReset,
}) {
  return (
    <div className="controls">
      <label className="control">
        Filter by title
        <select value={filterTitle} onChange={onFilterChange}>
          {titleOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>

      <label className="control">
        Search
        <input
          type="text"
          value={searchText}
          placeholder="Type to search..."
          onChange={onSearchChange}
        />
      </label>

      <button type="button" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}

export default React.memo(CardControls);