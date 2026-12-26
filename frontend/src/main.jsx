import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App.jsx";
import store from "./redux/store.js";
import { TestContextProvider } from "./context/TestContext.jsx";
import { AuthContextProvider } from "./context/AuthContext.jsx";
import { CartContextProvider } from "./context/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <AuthContextProvider>
        <TestContextProvider>
          <CartContextProvider>
            <App />
          </CartContextProvider>
        </TestContextProvider>
      </AuthContextProvider>
    </Provider>
  </BrowserRouter>
);
