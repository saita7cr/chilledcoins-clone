import React, { useState } from 'react';

export default function Home() {
  const [budget, setBudget] = useState("");
  const [list, setList] = useState([]);

  function generateList() {
    if (!budget) return;
    const mockList = [
      { name: "Player A", buy: Math.floor(budget / 25), sell: Math.floor(budget / 20) },
      { name: "Player B", buy: Math.floor(budget / 50), sell: Math.floor(budget / 40) },
      { name: "Player C", buy: Math.floor(budget / 10), sell: Math.floor(budget / 8) }
    ];
    setList(mockList);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-md flex items-center justify-center text-white font-bold">CC</div>
            <div>
              <h1 className="text-lg font-semibold">ChillTrade</h1>
              <p className="text-xs text-slate-500">AI-powered trading lists</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">AI-Generated Trading Lists</h2>
            <p className="mt-4 text-slate-600">Input your budget and generate a tailored list.</p>
            <div className="mt-6 flex gap-3">
              <input value={budget} onChange={e => setBudget(e.target.value)} placeholder="Your coins (e.g. 100k)" className="px-4 py-3 rounded-md border w-full md:w-64" />
              <button onClick={generateList} className="px-5 py-3 rounded-md bg-emerald-500 text-white font-semibold">Generate</button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-semibold">Generated list</h3>
            <ul className="mt-4 space-y-3">
              {list.length === 0 && <li className="text-sm text-slate-400">Enter budget and click Generate</li>}
              {list.map((item, i) => (
                <li key={i} className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <div className="text-sm font-medium">{item.name}</div>
                    <div className="text-xs text-slate-500">Buy {item.buy} • Sell {item.sell}</div>
                  </div>
                  <div className="text-xs text-emerald-600 font-semibold">ROI ~{Math.round(((item.sell - item.buy) / item.buy) * 100)}%</div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
