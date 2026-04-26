import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import Cards from "../../card/cards/Cards";
import { populate } from "../../../redux/coins-slice";

import coinsService from "../../../services/coinsService";
import LoadingSpinner from "../../common/loadingSpinner/LoadingSpinner";
import NetworkError from "../../network-error/NetworkError";

function Home() {
  const coins = useAppSelector((state) => state.coinsSlice.coins);
  const dispatch = useAppDispatch();

  const [isLoading, setIsloading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function load() {
      try {
        setIsError(false);

        if (coins.length > 0) {
          setIsloading(false);
          return;
        }

        setIsloading(true);

        const res = await coinsService.getCoins();

        if (!isActive) return;

        if (!res || res.length === 0) {
          setIsError(true);
          setIsloading(false);
          return;
        }

        dispatch(populate(res));
      } catch (e) {
        console.log(e);
        if (isActive) setIsError(true);
      } finally {
        if (isActive) setIsloading(false);
      }
    }

    load();

    return () => {
      isActive = false;
    };
  }, [dispatch, coins.length]);

  return (
    <div className="Home min-vh-100 pb-5 py-3">
      {isLoading && (
        <div className="vh-100 d-flex justify-content-center align-items-center">
          <LoadingSpinner />
        </div>
      )}

      {!isLoading && !isError && coins.length > 0 && <Cards cards={coins} />}

      {!isLoading && isError && (
        <div className="vh-100 d-flex justify-content-center align-items-center">
          <NetworkError text="Please try again later" />
        </div>
      )}
    </div>
  );
}

export default Home;
