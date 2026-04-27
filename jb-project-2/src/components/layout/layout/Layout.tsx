import SearchContext from "../../../context/searchContext/SearchContextCompose";
import { Footer } from "../footer/Footer";
import Header from "../header/header/Header";

import Main from "../main/Main";

import "./Layout.css";

function Layout() {
  return (
    <div className="Layout">
      <SearchContext>
        <header className="h-100 sticky-top">
          <Header />
        </header>
        <main className="h-100">
          <Main />
        </main>
        <footer className="h-100">
          <Footer />
        </footer>
      </SearchContext>
    </div>
  );
}

export default Layout;
