import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./styles/App.css";
import "./styles/Catalog.css";
import "./styles/CatalogItem.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);