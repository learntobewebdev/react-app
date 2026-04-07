import { createRoot } from "react-dom/client"
import App from "./App" // 淨係 import 最頂層嘅 App

const root = createRoot(document.getElementById("root"))
root.render(<App />)