import { useEffect, useState } from "react";
import { useAppSelector } from "../../../redux/hooks";
import coinsService from "../../../services/coinsService";
import generatePrompt from "../../../utils/generatePrompt";
import Button from "../../common/button/Button";
import LoadingSpinner from "../../common/loadingSpinner/LoadingSpinner";
import NetworkError from "../../network-error/NetworkError";
import ChooseMsg from "../../common/choosMessage/ChooseMsg";
import "./Recommendations.css";

function Recommendations() {
  const favorites = useAppSelector((state) => state.favoriteSlice.favorites);

  const [selectedCoin, setSelectedCoin] = useState<string>("");
  const [recAi, setRecAi] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [authError, setAuthError] = useState<boolean>(false);
  const [userKey, setUserKey] = useState<string | null>(null);

  useEffect(() => {
    const apiKey = localStorage.getItem("apiKey");
    if (apiKey) setUserKey(JSON.parse(apiKey));
  }, []);

  async function getRecAI(id: string, apiKey?: string) {
    setIsLoading(true);
    setError(false);
    setAuthError(false);
    setRecAi("");

    try {
      if (!navigator.onLine) {
        setError(true);
        return;
      }

      const prompt = await generatePrompt(id);
      if (!prompt) {
        setError(true);
        return;
      }

      const response = await coinsService.getRecFromChat(prompt, apiKey);

      if (typeof response === "number") {
        if (response === 401 || response === 429) {
          setAuthError(true);
        } else {
          setError(true);
        }
        return;
      }

      setRecAi(response);
    } catch (e) {
      console.log("Network/API Error:", e);
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }

  function changeKey() {
    const apiKey = prompt(
      "Please provide your API key to initialize the Gemini model",
    );

    if (apiKey) {
      localStorage.setItem("apiKey", JSON.stringify(apiKey));
      setUserKey(apiKey);
      setAuthError(false);
    }
  }

  return (
    <div className="container py-5 min-vh-100">
      <h2 className="fst-italic border-bottom pb-2 display-5 fw-bold">
        <span className="text-warning">AI</span> Market Insights
      </h2>

      <p className="text-muted font-monospace mb-4 small-caps m-0">
        Deep Intelligence
      </p>

      {favorites.length === 0 ? (
        <ChooseMsg />
      ) : (
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="card shadow-sm p-4 border-0 bg-light h-100">
              <h4 className="fw-bold mb-3">Portfolio Assets</h4>

              <p className="text-muted small mb-4">
                Select a favorite coin for deep analysis:
              </p>

              <div
                className="d-flex flex-column gap-2 overflow-auto pe-1"
                style={{ maxHeight: "450px" }}
              >
                {favorites.map((coin) => (
                  <label
                    key={coin.id}
                    className="btn bg-white fs-5 d-flex align-items-center p-3 border-2"
                    style={{ cursor: "pointer", textAlign: "left" }}
                  >
                    <input
                      type="radio"
                      className="d-none"
                      name="coinOptions"
                      value={coin.id}
                      onChange={(e) => setSelectedCoin(e.target.value)}
                      checked={selectedCoin === coin.id}
                    />

                    <div className="d-flex flex-column">
                      <span className="fw-bold text-uppercase">{coin.id}</span>
                    </div>

                    {selectedCoin === coin.id && (
                      <span className="ms-auto">●</span>
                    )}
                  </label>
                ))}
              </div>

              <div className="mt-auto pt-4">
                <Button
                  currentFunction={() =>
                    getRecAI(selectedCoin, userKey || undefined)
                  }
                  text={isLoading ? "Processing..." : "Generate Analysis"}
                  disabled={!selectedCoin || isLoading}
                />
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="card shadow-sm border-0 h-100 overflow-hidden terminal-card">
              <div className="card-header bg-dark border-bottom border-secondary d-flex align-items-center py-2 px-3">
                <div className="d-flex gap-2 me-3">
                  <div
                    className="bg-danger rounded-circle"
                    style={{ width: 12, height: 12 }}
                  />
                  <div
                    className="bg-warning rounded-circle"
                    style={{ width: 12, height: 12 }}
                  />
                  <div
                    className="bg-success rounded-circle"
                    style={{ width: 12, height: 12 }}
                  />
                </div>

                <small className="font-monospace text-white opacity-50">
                  apex_ledger_analysis.sh
                </small>
              </div>

              <div
                className="card-body p-4 d-flex flex-column justify-content-center"
                style={{ minHeight: "400px" }}
              >
                {isLoading && (
                  <div className="d-flex justify-content-center">
                    <LoadingSpinner />
                  </div>
                )}

                {recAi && !isLoading && !error && !authError && (
                  <div className="animate-fade-in h-100">
                    <h5 className="text-info mb-3 font-monospace fw-bold">
                      {">"} ANALYSIS_COMPLETE
                    </h5>
                    <p className="fs-5 lh-lg font-monospace text-light-emphasis">
                      {recAi}
                    </p>
                  </div>
                )}

                {!recAi && !isLoading && !error && !authError && (
                  <div className="text-center opacity-25">
                    <p className="fs-5 fst-italic text-black">
                      Select an asset to begin technical analysis...
                    </p>
                  </div>
                )}

                {authError && (
                  <div className="d-flex justify-content-center p-4">
                    <div
                      className="p-4 border text-center"
                      style={{ maxWidth: 520 }}
                    >
                      <p className="mb-3">
                        <span className="fw-bold text-dark">
                          API Limit Reached:
                        </span>

                        <span className="text-muted d-block mt-2">
                          Provide a valid API key to continue.
                        </span>
                      </p>

                      <div className="d-flex justify-content-center gap-3 flex-wrap">
                        <span
                          onClick={changeKey}
                          style={{ cursor: "pointer" }}
                          className="fw-semibold text-black text-decoration-underline"
                        >
                          Update Key
                        </span>

                        <span className="text-muted">or</span>

                        <span
                          onClick={() =>
                            getRecAI(selectedCoin, userKey || undefined)
                          }
                          style={{ cursor: "pointer" }}
                          className="fw-semibold text-dark text-decoration-underline"
                        >
                          Try again
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {error && !isLoading && <NetworkError />}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Recommendations;
