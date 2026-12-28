
window.addEventListener("error", (e) => {
  document.body.innerHTML = `<pre style="color:#fca5a5;padding:16px;white-space:pre-wrap;">${e.message}\n${e.filename}:${e.lineno}</pre>`;
});

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
