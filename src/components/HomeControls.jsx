import { memo } from "react";

function HomeControls({
  titleOptions,
  filterTitle,
  setFilterTitle,
  searchText,
  setSearchText,
  onReset,
}) {
  return (
    <div className="controls">
      <label className="control">
        Filter
        <select value={filterTitle} onChange={(e) => setFilterTitle(e.target.value)}>
          {titleOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>

      <label className="control">
        Search
        <input value={searchText} onChange={(e) => setSearchText(e.target.value)} />
      </label>

      <button onClick={onReset}>Reset</button>
    </div>
  );
}

export default memo(HomeControls);