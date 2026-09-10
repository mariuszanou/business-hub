import React from "react";
import ReactDOM from "react-dom/client";

import { App } from "./app/App.jsx";

import "../../pureui-react/src/styles/reset.css";
import "../../pureui-react/src/styles/buttons.css";
import "../../pureui-react/src/styles/index.css";

import "./styles/app.css";
import "../../pureui-react/src/components/Modal/modal.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
