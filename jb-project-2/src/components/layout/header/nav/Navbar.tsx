import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";
import Search from "../search/Search";

function Navbar() {
  const location = useLocation();
  const showSearch = location.pathname === "/home" || location.pathname === "/";

  return (
    <div className="Navbar">
      <nav
        style={{ minHeight: "80px" }}
        className="navbar navbar-expand-lg  position-relative"
      >
        <div className="container-fluid d-flex align-items-center justify-content-between">
          <div className="d-none d-lg-flex align-items-center">
            <div className="navbar-nav d-flex flex-row gap-3 ">
              <NavLink className="nav-link " to="/home">
                Home
              </NavLink>
              <NavLink className="nav-link " to="/reports">
                Reports
              </NavLink>
              <NavLink className="nav-link " to="/recommendations">
                Recommendations
              </NavLink>
              <NavLink className="nav-link " to="/about">
                About
              </NavLink>
            </div>
          </div>

          <NavLink
            className={`navbar-brand fw-bold m-0 ${
              showSearch
                ? "position-absolute start-50 translate-middle-x d-none d-sm-block"
                : "d-block"
            }`}
            to="/"
            style={{
              color: "rgb(81, 80, 80)",
              zIndex: 10,

              fontSize: "40px",
              lineHeight: "1",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "baseline",
            }}
          >
            Apex
            <span style={{ fontSize: "24px" }} className="text-warning">
              .com
            </span>
          </NavLink>

          {showSearch && (
            <div className="d-none d-lg-block ms-auto">
              <Search />
            </div>
          )}

          <div className="d-lg-none">{showSearch && <Search />}</div>

          <button
            className="navbar-toggler ms-auto d-lg-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        <div className="collapse  navbar-collapse" id="navbarContent">
          <div className="navbar-nav  gap-2 mt-3 d-lg-none ">
            <NavLink className="nav-link border-bottom " to="/home">
              Home
            </NavLink>
            <NavLink className="nav-link border-bottom" to="/reports">
              Reports
            </NavLink>
            <NavLink className="nav-link border-bottom" to="/recommendations">
              Recommendations
            </NavLink>
            <NavLink className="nav-link " to="/about">
              About
            </NavLink>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
