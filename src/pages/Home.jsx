import React from 'react'
import { Link } from 'react-router-dom'


export default function Home() {
return (
<div className="space-y-6">
<h1 className="text-3xl font-bold">Text Translator</h1>
<p>Convert English text into your favourite language using RapidAPI translation services. Also includes a random string generator demo.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="p-4 bg-white rounded shadow">
<h2 className="font-semibold">Translator</h2>
<p className="text-sm">Translate text quickly.</p>
<Link to="/translate" className="inline-block mt-4 px-4 py-2 bg-slate-800 text-white rounded">Open Translator</Link>
</div>
<div className="p-4 bg-white rounded shadow">
<h2 className="font-semibold">Random String Generator</h2>
<p className="text-sm">Generate random strings using hooks.</p>
<Link to="/random" className="inline-block mt-4 px-4 py-2 bg-slate-800 text-white rounded">Try it</Link>
</div>
</div>
</div>
)
}