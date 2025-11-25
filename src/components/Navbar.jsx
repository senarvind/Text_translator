import React from 'react'
import { Link, useLocation } from 'react-router-dom'


export default function Navbar() {
const { pathname } = useLocation()
return (
<header className="bg-white shadow">
<div className="container mx-auto px-4 py-4 flex items-center justify-between">
<Link to="/" className="font-bold text-xl">Translator</Link>
<nav className="space-x-4 hidden md:block">
<Link className={`px-3 py-1 rounded ${pathname === '/' ? 'bg-slate-100' : ''}`} to="/">Home</Link>
<Link className={`px-3 py-1 rounded ${pathname === '/translate' ? 'bg-slate-100' : ''}`} to="/translate">Translate</Link>
<Link className={`px-3 py-1 rounded ${pathname === '/random' ? 'bg-slate-100' : ''}`} to="/random">Random</Link>
<Link className={`px-3 py-1 rounded ${pathname === '/about' ? 'bg-slate-100' : ''}`} to="/about">About</Link>
</nav>
<div className="md:hidden">
{/* simple mobile menu that links to pages */}
<Link to="/translate" className="px-3 py-1">T</Link>
</div>
</div>
</header>
)
}