import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";

// These pages arrive with their text already in the HTML. Load their code first so the text doesn't blink.
const path = window.location.pathname;
const ready: Promise<unknown> =
  path.startsWith("/knowledge-base/compare") ? import("@/pages/CompareDevices")
  : path.startsWith("/knowledge-base") ? import("@/pages/KnowledgeBase")
  : path.startsWith("/privacy") ? import("@/pages/Privacy")
  : path.startsWith("/warranty") ? import("@/pages/Warranty")
  : Promise.resolve();

ready.catch(() => {}).then(() => {
  createRoot(document.getElementById("root")!).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
});
