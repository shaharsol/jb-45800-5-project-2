import { useContext, type ChangeEvent } from "react";
import "./Search.css";
import { FormControl } from "react-bootstrap";
import searchContext from "../../../../context/searchContext/SearchContext";

function Search() {
  const context = useContext(searchContext);
  if (!context) return;
  const { updateSearchTerm } = context;
  function search(event: ChangeEvent<HTMLInputElement>) {
    updateSearchTerm(event.target.value);
  }
  return (
    <>
      <FormControl
        onChange={search}
        className="Search m-0"
        placeholder="Search..."
      />
    </>
  );
}

export default Search;
