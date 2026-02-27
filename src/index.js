import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import NoteState from "./context/notes/NoteState";
import AlertState from "./context/alert/AlertState";
import reportWebVitals from "./reportWebVitals";

// Forcefully intercept fetch to prevent Uncaught runtime error overlay for network failures
const originalFetch = window.fetch;
window.fetch = async function (...args) {
  try {
    return await originalFetch.apply(this, args);
  } catch (error) {
    if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
      console.log('🛡️ Intercepted Failed to fetch to prevent CRA Error Overlay');
      return new Response(JSON.stringify({ error: "Backend network error" }), {
        status: 503,
        statusText: "Service Unavailable",
        headers: { 'Content-Type': 'application/json' }
      });
    }
    throw error;
  }
};

// Global error handlers to capture "Uncaught" errors
window.onerror = function (message, source, lineno, colno, error) {
  if (message && message.includes('Failed to fetch')) return true;
  console.log('🔥 Global Error caught:', { message, source, lineno, colno, error });
};

window.onunhandledrejection = function (event) {
  if (event.reason && event.reason.message && event.reason.message.includes('Failed to fetch')) {
    event.preventDefault();
  }
  console.log('🔥 Global Promise Rejection caught:', event.reason);
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <AlertState>
    <NoteState>
      <App />
    </NoteState>
  </AlertState>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
