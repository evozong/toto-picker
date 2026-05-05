import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Shell from './Shell.tsx'
import App from './App.tsx'
import MultiPick from './MultiPick.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<App />} />
          <Route path="multi" element={<MultiPick />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
