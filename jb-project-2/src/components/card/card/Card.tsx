import { CardBody, CardHeader } from "react-bootstrap";
import type Coin from "../../../models/coin";
import Button from "../../common/button/Button";
import "./Card.css";
import CoinImage from "../coinImage/CoinImage";

import Switch from "../switch/Switch";
import { useEffect, useState } from "react";
import ModalComp from "../../modals/modal/ModalComp";
import coinsService from "../../../services/coinsService";
import type CoinInfo from "../../../models/coinsInfo";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { toggleFavorite } from "../../../redux/favorite-slice";
// import { isValidCoinInfo } from "../../../utils/validateCoinInfo";

interface CoinProps {
  coin: Coin;
}
function Card({ coin }: CoinProps) {
  const [show, setShow] = useState<boolean>(false);
  const [coinRateInfo, setCoinRateInfo] = useState<CoinInfo | null>(null);
  const [error, setError] = useState<string | null | number>(null);
  const { symbol, id, image } = coin;
  useEffect(() => {
    if (show && !coinRateInfo && !error) {
      (async () => {
        if (coinRateInfo) return;
        try {
          setError(null);
          const data = await coinsService.getRateCoin(id);

          if (!data) {
            setError("Invalid data");
            return;
          }
          if (typeof data === "number") {
            setError(data);
            return;
          }

          setCoinRateInfo(data);
          setError(null);
        } catch (e) {
          console.log(e);
          setError("Network Error");
        }
      })();
    }
  }, [show, id, coinRateInfo, error]);

  const favorites = useAppSelector((state) => state.favoriteSlice.favorites);
  const isFavorite = favorites.some((favorite) => favorite.id === coin.id);
  const dispatch = useAppDispatch();

  function handelStateModal(state: boolean) {
    setShow(state);
    if (state === false) {
      setError(null);
      setCoinRateInfo(null);
    }
  }
  function addTofavorit() {
    dispatch(toggleFavorite(coin));
  }

  return (
    <div className="Card d-flex flex-column">
      <CardHeader className="d-flex">
        <div className="d-flex ">
          <CoinImage imageUrl={image} />
          <div>
            <p
              style={{
                textTransform: "uppercase",
                maxWidth: "10px",
                wordWrap: "normal",
              }}
              className="fw-bold   m-0 text-center"
            >
              {" "}
              {symbol}
            </p>
            <p
              style={{
                textTransform: "uppercase",
                maxWidth: "10px",
                wordWrap: "normal",
              }}
              className="text-muted"
            >
              {" "}
              {id}
            </p>
          </div>
        </div>
        {show && (
          <ModalComp
            cardInfo={coinRateInfo}
            show={show}
            handleClose={handelStateModal}
            error={error ?? undefined}
          />
        )}
        <Switch
          checked={isFavorite}
          key={id}
          id={id}
          addToFollow={addTofavorit}
        />
      </CardHeader>
      <CardBody className=" d-flex flex-column justify-content-end">
        <Button
          text="MORE INFO"
          currentFunction={() => handelStateModal(true)}
        />
      </CardBody>
    </div>
  );
}

export default Card;
