import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

import mixpanel from "mixpanel-browser";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

mixpanel.init("96ce6aa2f47812f024031d74068aa829", {
  debug: true,
  ignore_dnt: true,
});

mixpanel.track("Site Visit", {
  Type: "Home",
});
