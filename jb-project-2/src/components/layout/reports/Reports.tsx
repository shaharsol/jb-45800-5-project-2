import { useEffect, useState, useRef } from "react";
import { useAppSelector } from "../../../redux/hooks";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
} from "chart.js";

import getCurrentTime from "../../../utils/getCurrentTime";
import coinsService from "../../../services/coinsService";

import NetworkError from "../../network-error/NetworkError";
import LoadingSpinner from "../../common/loadingSpinner/LoadingSpinner";
import ChooseMsg from "../../common/choosMessage/ChooseMsg";
import "./Reports.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

function Reports() {
  const favorites = useAppSelector((state) => state.favoriteSlice.favorites);

  const [error, setError] = useState(false);
  const [chartData, setChartData] = useState<ChartData<"line">>({
    labels: [],
    datasets: [],
  });

  const pricesHistory = useRef<{ [key: string]: (number | null)[] }>({});
  const timeLabels = useRef<string[]>([]);
  const isMounted = useRef(true);

  const isInitialLoading =
    favorites.length > 0 && chartData.datasets.length === 0 && !error;

  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (favorites.length === 0) return;

    async function fetchData() {
      try {
        setError(false);

        const symbols = favorites.map((f) => f.symbol.toUpperCase());
        const symbolQuery = symbols.join(",");

        const response = await coinsService.getCurrentRateCoins(symbolQuery);

        if (!isMounted.current) return;

        if (
          !response ||
          (typeof response === "object" && "status" in response)
        ) {
          setError(true);
          return;
        }

        if (!response || Object.keys(response).length === 0) {
          setError(true);
          return;
        }

        const now = getCurrentTime();

        if (timeLabels.current.length > 20) {
          timeLabels.current.shift();
        }
        timeLabels.current.push(now);

        const colors = ["#0dcaf0", "#6610f2", "#fd7e14", "#20c997", "#d63384"];

        const updatedDatasets = symbols.map((symbol, index) => {
          const coinData = response?.[symbol];
          const price = coinData?.USD ?? null;

          if (!pricesHistory.current[symbol]) {
            pricesHistory.current[symbol] = [];
          }

          if (pricesHistory.current[symbol].length > 20) {
            pricesHistory.current[symbol].shift();
          }

          pricesHistory.current[symbol].push(price);

          return {
            label: symbol,
            data: [...pricesHistory.current[symbol]],
            borderColor: colors[index % colors.length],
            backgroundColor: colors[index % colors.length],
            pointRadius: 4,
            borderWidth: 3,
            fill: false,
            tension: 0.4,
            spanGaps: true,
          };
        });

        if (!isMounted.current) return;

        setChartData({
          labels: [...timeLabels.current],
          datasets: updatedDatasets,
        });
      } catch (e) {
        console.error("Fetch Error:", e);
        if (isMounted.current) setError(true);
      }
    }

    fetchData();
    const timer = setInterval(fetchData, 1000);

    return () => clearInterval(timer);
  }, [favorites]);

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: { enabled: true, mode: "index", intersect: false },
      legend: {
        position: "top",
        labels: { usePointStyle: true, color: "#666" },
      },
    },
    scales: {
      y: { grid: { color: "rgba(0,0,0,0.05)" }, beginAtZero: false },
      x: { grid: { display: false } },
    },
  };

  return (
    <div className="container py-5 min-vh-100">
      <div className="mb-4">
        <h2 className="display-5 fw-bold fst-italic border-bottom pb-2">
          DYNAMIC <span className="text-warning">MONITORING</span>
        </h2>
        <div className="d-flex align-items-center mt-3">
          <div className="pulse-indicator me-2"></div>
          <p className="text-muted font-monospace small-caps m-0">
            Live Analytics Feed
          </p>
        </div>
      </div>

      {favorites.length === 0 ? (
        <ChooseMsg />
      ) : isInitialLoading ? (
        <div className="d-flex justify-content-center py-5">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <NetworkError />
      ) : (
        <div className="row g-4">
          <div className="col-12">
            <div
              className="card shadow-sm border-0 p-4"
              style={{ height: "450px", borderRadius: "15px" }}
            >
              <Line data={chartData} options={options} />
            </div>
          </div>

          <div className="col-12">
            <div className="card shadow-lg border-0 overflow-hidden bg-dark text-white terminal-table-card">
              <div className="table-responsive">
                <table className="table table-dark table-hover m-0 align-middle">
                  <thead className="table-secondary text-uppercase small font-monospace">
                    <tr>
                      <th className="ps-4 py-3">Asset</th>
                      <th className="py-3">Current Price (USD)</th>
                      <th className="py-3 text-center">Trend</th>
                    </tr>
                  </thead>

                  <tbody className="font-monospace">
                    {chartData.datasets.map((dataset) => {
                      const currentPrice =
                        dataset.data[dataset.data.length - 1];
                      const prevPrice = dataset.data[dataset.data.length - 2];

                      const isUp =
                        typeof currentPrice === "number" &&
                        typeof prevPrice === "number"
                          ? currentPrice >= prevPrice
                          : true;

                      return (
                        <tr key={dataset.label} className="border-secondary">
                          <td className="ps-4 py-3">
                            <span
                              className="fw-bold"
                              style={{
                                color: dataset.borderColor as string,
                              }}
                            >
                              {dataset.label}
                            </span>
                          </td>

                          <td className="py-3 fs-5">
                            $
                            {currentPrice?.toLocaleString(undefined, {
                              minimumFractionDigits: 2,
                            })}
                          </td>

                          <td className="py-3 text-center">
                            <span
                              className={`badge bg-opacity-10 p-2 ${
                                isUp
                                  ? "bg-success text-success"
                                  : "bg-danger text-danger"
                              } border`}
                            >
                              {isUp ? "▲ ASCENDING" : "▼ DESCENDING"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reports;
