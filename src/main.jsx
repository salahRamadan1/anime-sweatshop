import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "./i18n";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
    <Provider store={store}>
      <BrowserRouter>
        {/* ✅ Toasts global */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 2000,
            style: { fontWeight: 800 },
          }}
        />
        <App />
      </BrowserRouter>
    </Provider>
  </GoogleOAuthProvider>
);
