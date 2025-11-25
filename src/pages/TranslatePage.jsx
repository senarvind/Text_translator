import React, { useState, useCallback } from 'react'

export default function TranslatePage(){
const [input, setInput] = useState('')
const [target, setTarget] = useState('hi') // default to Hindi
const [result, setResult] = useState('')
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)

const translate = useCallback(async () => {
if (!input.trim()) return
setLoading(true)
setError(null)
setResult('')
try {
// RapidAPI Google Translate example. Replace HOST/KEY in your .env
const host = process.env.VITE_RAPIDAPI_HOST || 'google-translate1.p.rapidapi.com'
const key = process.env.VITE_RAPIDAPI_KEY
const url = `https://${host}/language/translate/v2`


const body = new URLSearchParams({ q: input, target })


const res = await fetch(url, {
method: 'POST',
headers: {
'content-type': 'application/x-www-form-urlencoded',
'X-RapidAPI-Key': key,
'X-RapidAPI-Host': host,
},
body,
})


if (!res.ok) throw new Error('Translation API error: ' + res.status)
const data = await res.json()
// API shape varies; Google-like returns data.data.translations[0].translatedText
const translated = data?.data?.translations?.[0]?.translatedText || JSON.stringify(data)
setResult(translated)
} catch (err) {
setError(err.message)
} finally {
setLoading(false)
}
}, [input, target])


return (
<div className="space-y-4">
<h2 className="text-2xl font-semibold">Translate Text</h2>
<textarea value={input} onChange={e=>setInput(e.target.value)} rows={5} placeholder="Enter English text" className="w-full p-3 rounded border" />


<div className="flex gap-3 flex-wrap items-center">
<label className="flex items-center gap-2">Target:
<select value={target} onChange={e=>setTarget(e.target.value)} className="ml-2 p-2 border rounded">
<option value="hi">Hindi</option>
<option value="es">Spanish</option>
<option value="fr">French</option>
<option value="de">German</option>
<option value="ta">Tamil</option>
<option value="bn">Bengali</option>
<option value="zh">Chinese (Simplified)</option>
</select>
</label>
<button onClick={translate} className="px-4 py-2 bg-slate-800 text-white rounded" disabled={loading}>Translate</button>
<button onClick={()=>{ setInput(''); setResult(''); setError(null); }} className="px-4 py-2 bg-gray-200 rounded">Clear</button>
</div>


<div className="p-4 bg-white rounded shadow min-h-[120px]">
{loading ? <div>Loading…</div> : error ? <div className="text-red-600">{error}</div> : <div>{result || <em>Translated text will appear here</em>}</div>}
</div>


<div className="text-xs text-muted">Note: configure your RapidAPI credentials in your environment variables.</div>
</div>
)
}