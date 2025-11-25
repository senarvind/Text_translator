import React, { useState, useCallback, useEffect } from 'react'


const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'


function randomFromCharset(len){
let s = ''
for (let i=0;i<len;i++) s += CHARSET.charAt(Math.floor(Math.random()*CHARSET.length))
return s
}


export default function RandomPage(){
const [length, setLength] = useState(12)
const [count, setCount] = useState(1)
const [list, setList] = useState([])


const generate = useCallback(()=>{
const arr = []
for (let i=0;i<count;i++) arr.push(randomFromCharset(length))
setList(arr)
}, [length, count])


// Generate on mount
useEffect(()=>{
generate()
}, [generate])


return (
<div className="space-y-4">
<h2 className="text-2xl font-semibold">Random String Generator</h2>
<div className="flex gap-3 flex-wrap items-center">
<label className="flex items-center gap-2">Length:
<input type="number" value={length} onChange={e=>setLength(Number(e.target.value))} min={1} className="ml-2 p-2 border rounded w-24" />
</label>
<label className="flex items-center gap-2">Count:
<input type="number" value={count} onChange={e=>setCount(Number(e.target.value))} min={1} className="ml-2 p-2 border rounded w-24" />
</label>
<button onClick={generate} className="px-4 py-2 bg-slate-800 text-white rounded">Generate</button>
</div>


<div className="grid gap-2">
{list.map((s, i)=> (
<div key={i} className="p-3 bg-white rounded border flex justify-between items-center">
<code className="font-mono break-all">{s}</code>
<button onClick={()=>navigator.clipboard.writeText(s)} className="ml-4 text-sm px-3 py-1 border rounded">Copy</button>
</div>
))}
</div>
</div>
)
}