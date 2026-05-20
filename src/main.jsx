import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import PostDetail from './components/PostDetail.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route index element={<App />} />
      <Route path='posts' >
        <Route path=':id' element={<PostDetail />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
