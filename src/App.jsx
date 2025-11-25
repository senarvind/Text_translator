import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import TranslatePage from './pages/TranslatePage'
import RandomPage from './pages/RandomPage'
import About from './pages/About'


export default function App() {
return (
<div className="min-h-screen flex flex-col">
<Navbar />
<main className="flex-1 container mx-auto px-4 py-6">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/translate" element={<TranslatePage />} />
<Route path="/random" element={<RandomPage />} />
<Route path="/about" element={<About />} />
</Routes>
</main>
<footer className="text-sm text-center p-4 bg-white border-t">© {new Date().getFullYear()} Translator App</footer>
</div>
)
}