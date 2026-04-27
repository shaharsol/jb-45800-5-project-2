import { createContext} from "react";

export interface searchContextPropS{
    searchTerm:string,
    updateSearchTerm:(searchTerm:string)=>void
}
const searchContext = createContext<searchContextPropS | undefined>(undefined)
export default searchContext