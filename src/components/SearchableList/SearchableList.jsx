import { useRef, useState } from "react";

export default function SearchableList({ items, itemKey, children }) {
  const lastChange = useRef();

  const [searchItem, setSearchItem] = useState("");

  const searchResult = items.filter((item) =>
    JSON.stringify(item).toLowerCase().includes(searchItem.toLowerCase()),
  );

  function handleChange(event) {

    if(lastChange.current){
      clearTimeout(lastChange.current)
    }

    lastChange.current = setTimeout(() => {
      lastChange.current = null;
      setSearchItem(event.target.value);
    }, 500);
  }
  return (
    <>
      <div className="searchable-list">
        <input
          type="search"
          placeholder="Search Item"
          onChange={handleChange}
        />

        <ul>
          {searchResult.map((item) => (
            <li key={itemKey(item)}> {children(item)}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
