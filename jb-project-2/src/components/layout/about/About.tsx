import {
  BsInfoCircle,
  BsBullseye,
  BsCpu,
  BsShieldCheck,
  BsHeadset,
  BsGlobe,
} from "react-icons/bs";

export default function About() {
  return (
    <div className="container min-vh-100 d-flex flex-column justify-content-center py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h2
            className="display-5 fw-bold  border-bottom"
            style={{ color: "#2d3436" }}
          >
            About <span className="text-warning">Us</span>
          </h2>
          <p className="text-muted mb-4">
            Discover the technology behind Apex Ledger.
          </p>

          <div
            className="card shadow-lg border-0"
            style={{ borderRadius: "15px", overflow: "hidden" }}
          >
            <div className="accordion accordion-flush" id="aboutAccordion">
              {[
                {
                  id: "col1",
                  title: "Corporate Vision",
                  icon: <BsInfoCircle />,
                  text: "Apex Ledger is a global leader in digital asset analytics. We aim to de-mystify blockchain data through intuitive visualization and institutional-grade reporting.",
                  show: true,
                },
                {
                  id: "col2",
                  title: "Market Intelligence",
                  icon: <BsBullseye />,
                  text: "We specialize in real-time tracking of over 5,000 cryptocurrencies, providing high-fidelity data points, including liquidity depth, historical volatility, and market cap dominance.",
                },
                {
                  id: "col3",
                  title: "Proprietary Infrastructure",
                  icon: <BsCpu />,
                  text: "Our platform is built on a high-concurrency architecture, utilizing advanced WebSocket integrations to ensure data delivery with sub-millisecond latency.",
                },
                {
                  id: "col4",
                  title: "Security & Compliance",
                  icon: <BsShieldCheck />,
                  text: "Data integrity is our top priority. We employ end-to-end encryption and undergo regular third-party audits to ensure our ledger remains the most trusted source.",
                },
                {
                  id: "col5",
                  title: "Global Reach",
                  icon: <BsGlobe />,
                  text: "Serving users in over 120 countries, Apex Ledger provides localized market insights and currency support, including USD, EUR, and ILS integrations.",
                },
                {
                  id: "col6",
                  title: "Dedicated Support",
                  icon: <BsHeadset />,
                  text: "Our team of analysts and technical specialists is available 24/7 to assist with API queries, portfolio management, and platform navigation.",
                },
              ].map((item) => (
                <div className="accordion-item" key={item.id}>
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${item.show ? "" : "collapsed"} fw-bold`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#${item.id}`}
                      style={{ padding: "1.25rem" }}
                    >
                      <span className="me-3 fs-5 text-primary">
                        {item.icon}
                      </span>
                      {item.title}
                    </button>
                  </h2>
                  <div
                    id={item.id}
                    className={`accordion-collapse collapse ${item.show ? "show" : ""}`}
                    data-bs-parent="#aboutAccordion"
                  >
                    <div className="accordion-body text-muted">{item.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
