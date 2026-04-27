import { Modal, ModalBody, ModalHeader } from "react-bootstrap";
import Button from "../../common/button/Button";
import type CoinInfo from "../../../models/coinsInfo";
import "./ModalComp.css";
import LoadingSpinner from "../../common/loadingSpinner/LoadingSpinner";

import NetworkError from "../../network-error/NetworkError";

interface propsModal {
  show: boolean;
  handleClose: (state: boolean) => void;
  cardInfo: CoinInfo | null;
  error?: string | number | null;
}
function ModalComp({ cardInfo, show, handleClose, error }: propsModal) {
  function closeModal() {
    handleClose(false);
  }

  const getErrorMessage = () => {
    if (!error) return "Unknown Error";
    if (error === 429) return "Rate Limit - Please try again later";
    if (error === 404) return "Coin not found";
    if (error === "Invalid data") return "Invalid or incomplete data from API";
    if (error === "Network Error") return "Network connection failed";
    return String(error);
  };

  return (
    <>
      <Modal
        backdrop="static"
        keyboard={false}
        className="Modal "
        onHide={closeModal}
        show={show}
        centered
      >
        {cardInfo ? (
          <>
            <ModalHeader className="border-bottom ">
              <h2 className="fw-bold fs-2 m-0 ">
                <span className="text-warning text-uppercase">
                  {cardInfo.symbol}
                </span>{" "}
                Rate
              </h2>
            </ModalHeader>

            <ModalBody className="pt-4">
              <div className="d-flex flex-column gap-3">
                <h5 className="fs-3 d-flex justify-content-between border-bottom pb-2">
                  <span className="text-muted fs-5">USD ($)</span>
                  <span className="font-monospace">
                    {cardInfo.market_data?.current_price?.usd?.toLocaleString()}
                  </span>
                </h5>
                <h5 className="fs-3 d-flex justify-content-between border-bottom pb-2">
                  <span className="text-muted fs-5">EUR (€)</span>
                  <span className="font-monospace">
                    {cardInfo.market_data?.current_price?.eur?.toLocaleString()}
                  </span>
                </h5>
                <h5 className="fs-3 d-flex justify-content-between border-bottom pb-2">
                  <span className="text-muted fs-5">ILS (₪)</span>
                  <span className="font-monospace">
                    {cardInfo.market_data?.current_price?.ils?.toLocaleString()}
                  </span>
                </h5>
              </div>

              <div className="text-center">
                <Button text="CLOSE" currentFunction={closeModal} />
              </div>
            </ModalBody>
          </>
        ) : (
          <>
            {error ? (
              <>
                <ModalHeader>
                  <NetworkError text={getErrorMessage()} />{" "}
                </ModalHeader>

                <ModalBody className="text-center ">
                  <Button
                    text="CLOSE"
                    currentFunction={() => handleClose(false)}
                  />
                </ModalBody>
              </>
            ) : (
              <LoadingSpinner />
            )}
          </>
        )}
      </Modal>
    </>
  );
}

export default ModalComp;
