import { useEffect, useState } from "react";
import SearchIcon from "../../assets/images/Search.svg";
import { productStore } from "../../store/ProductStore";
import { useDebounce } from "use-debounce";
const Search = () => {
  const [value, setValue] = useState("");
  const [text] = useDebounce(value, 1000);
  const setSearch = productStore((state) => state.setSearch);
  useEffect(() => {
    setSearch(text);
  }, [text]);
  return (
    <form className="form">
      <label className="form_label">
        <img src={SearchIcon} alt="" />
        <input
          type="text"
          placeholder="choose the food"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
    </form>
  );
};

export default Search;
