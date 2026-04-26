import { Modal, ModalBody, ModalHeader } from "react-bootstrap";
import Button from "../../common/button/Button";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { cancelSwap, replaceCoins } from "../../../redux/favorite-slice";

export default function ModalSwap() {
  const favorites = useAppSelector((state) => state.favoriteSlice.favorites);
  const dispatch = useAppDispatch();
  const coinToSwap = useAppSelector((state) => state.favoriteSlice.coinToSwap);
  const show = coinToSwap !== null;

  return (
    <div className="ModalSwap">
      <Modal
        className="Modal"
        show={show}
        centered
        backdrop="static"
        keyboard={false}
      >
        <ModalHeader className="ModalHeader border-bottom-0 ">
          <div className="d-flex flex-column gap-3 ">
            <h3 className="fst-italic fw-bold text-center border-bottom p-3">
              Maximum <span className="text-warning">Coin</span> Reached
            </h3>
            <p className="text-muted text-center">
              You can select up to 5 coin for comparison. To add{" "}
              <span
                className="fw-bold text-black "
                style={{ textTransform: "uppercase" }}
              >
                {coinToSwap?.symbol}
              </span>
              ,please choose one to Remove:
            </p>
          </div>
        </ModalHeader>
        <ModalBody className="text-center">
          <div className="d-flex flex-column align-items-start gap-3 mb-5">
            {favorites.map((c) => {
              return (
                <div
                  key={c.id}
                  className="d-flex align-items-center justify-content-center gap-2"
                >
                  <div
                    style={{
                      cursor: "pointer",
                      lineHeight: "1",
                      fontSize: "1.2rem",
                    }}
                    onClick={() => dispatch(replaceCoins(c))}
                    className="text-danger d-flex align-items-center fs-3 fw-bold"
                  >
                    ×
                  </div>
                  <h5 className="m-0 lh-1   text-uppercase">{c.id}</h5>
                </div>
              );
            })}
          </div>
          <Button
            text="Cancel"
            currentFunction={() => dispatch(cancelSwap())}
          />
        </ModalBody>
      </Modal>
    </div>
  );
}
