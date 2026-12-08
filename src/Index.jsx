import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "bootstrap"
import "admin-lte"
import Layout from "./components/Layout"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Layout />
  </StrictMode>
)