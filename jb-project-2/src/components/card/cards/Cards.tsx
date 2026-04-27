import Card from "../card/Card";
import type Coin from "../../../models/coin";
import "./Cards.css";

import searchContext from "../../../context/searchContext/SearchContext";
import { useContext, useMemo } from "react";
import ModalSwap from "../../modals/modalSwap/ModalSwap";
interface CradsProps {
  cards: Coin[];
}
function Cards({ cards }: CradsProps) {
  const context = useContext(searchContext);

  const filterCards = useMemo(() => {
    if (!context) return cards;
    const { searchTerm } = context;
    const normalizedSearch = searchTerm.trim().toLowerCase();
    if (!normalizedSearch) return cards;
    return cards.filter(
      ({ symbol, id }) =>
        symbol.toLowerCase().trim().includes(normalizedSearch) ||
        id.toLowerCase().trim().includes(normalizedSearch),
    );
  }, [cards, context]);

  return (
    <div className="Cards my-3">
      {filterCards.map((card) => (
        <Card coin={card} key={card.id} />
      ))}
      <ModalSwap />
    </div>
  );
}

export default Cards;
