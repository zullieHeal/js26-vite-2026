import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { BrowserRouter, Routes, Route } from "react-router"

import { Top } from "./pages/Top.ts"
import { About } from "./pages/about.tsx"
import { Mode } from "./pages/Mode.tsx"
import { Mode as Layout } from "./layouts/Mode.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/top" element={<Top />} />
        <Route path="/about" element={<About />} />
        <Route path="/cat" element={<div>私もねこよ</div>} />
        <Route path="/mode" element={<Layout />}>
          <Route path=":school" element={<Mode />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
