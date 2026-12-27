import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Round2App from "./Round2App.tsx";
import Plano2027App from "./Plano2027App.tsx";
import { selecaoRodada1NaHome } from "./selectionRound2";

const path = window.location.pathname.replace(/\/+$/, "") || "/";

if (path === "/" && selecaoRodada1NaHome()) {
  const next = new URL("/rodada-1", window.location.origin);
  next.search = window.location.search;
  window.location.replace(next.pathname + next.search);
} else {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      {path === "/rodada-1" ? <App /> : path === "/plano-2027" ? <Plano2027App /> : <Round2App />}
    </StrictMode>,
  );
}
