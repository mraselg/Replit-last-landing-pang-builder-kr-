import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { setAuthTokenGetter, setBaseUrl } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";

setBaseUrl(null);
setAuthTokenGetter(() => useAuth.getState().token);

createRoot(document.getElementById("root")!).render(<App />);
