import { BrowserRouter } from "react-router-dom";
import Layout from "../layout/layout/Layout";
import { Provider } from "react-redux";
import store from "../../redux/store";

import "./App.css";
function App() {
  return (
    <div>
      <BrowserRouter>
        <Provider store={store}>
          <Layout />
        </Provider>
      </BrowserRouter>
    </div>
  );
}

export default App;
