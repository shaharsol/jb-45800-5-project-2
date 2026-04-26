import { useState, type ReactNode } from "react";
import searchContext from "./SearchContext";
interface propsChildren {
  children: ReactNode;
}
function SearchContext({ children }: propsChildren) {
  const [searchTerm, setSearchTerm] = useState("");
  const updateSearchTerm = (term: string) => {
    setSearchTerm(term);
  };
  return (
    <>
      <searchContext.Provider value={{ searchTerm, updateSearchTerm }}>
        {children}
      </searchContext.Provider>
    </>
  );
}

export default SearchContext;
