import { useEffect, useState } from "react";
import useDebounce from "./useDebounce";


const data = ["Apple", "Banana", "Orange", "Mango"];

export default function Search() {
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState(data);

  const debouncedSearch = useDebounce(search, 2000);

  console.log(debouncedSearch)

  useEffect(() => {
  

    const result = data.filter((item) =>
      item.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    alert(debouncedSearch)

    setFilteredData(result);
  }, [debouncedSearch]);

  console.log("filteredData" , filteredData)

  return (
    <div className="">
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredData.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}