import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import {store} from "@/app/store.ts";

import App from "./App.tsx";
import { AppProvider } from "./appProvider.tsx";
import "@/styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
        <AppProvider store={store}>
            <AppProvider>
            <App />
          </AppProvider>
        </AppProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
