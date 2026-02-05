'use client';

import React, { useState } from 'react';

export default function App() {
  const [pagina, setPagina] = useState('dashboard');

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* 1. MENU LATERALE (Sidebar) */}
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <div className="text-xl font-bold mb-8 flex items-center gap-2">
          🤝 ParityConnect
        </div>
        <nav className="space-y-2">
          <button
            onClick={() => setPagina('dashboard')}
            className={`w-full text-left p-3 rounded-lg transition-colors ${
              pagina === 'dashboard' ? 'bg-blue-600' : 'hover:bg-slate-800'
            }`}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setPagina('nuova-azienda')}
            className={`w-full text-left p-3 rounded-lg transition-colors ${
              pagina === 'nuova-azienda' ? 'bg-blue-600' : 'hover:bg-slate-800'
            }`}
          >
            🏢 Nuova Azienda
          </button>
        </nav>
      </aside>

      {/* 2. CONTENUTO PRINCIPALE */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Intestazione */}
        <header className="flex justify-between items-center mb-8 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-bold">Benvenuto, Mario</h1>
            <p className="text-slate-500">Agente Senior</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            + Crea Pratica
          </button>
        </header>

        {/* VISTA: DASHBOARD */}
        {pagina === 'dashboard' && (
          <div className="space-y-6">
            {/* Numeri in alto (KPI) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="text-3xl mb-2">📈</div>
                <div className="text-slate-500 text-sm">Aziende Portate</div>
                <div className="text-2xl font-bold">12</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="text-3xl mb-2">👥</div>
                <div className="text-slate-500 text-sm">Dipendenti Totali</div>
                <div className="text-2xl font-bold">1,450</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="text-3xl mb-2">💰</div>
                <div className="text-slate-500 text-sm">Commissioni</div>
                <div className="text-2xl font-bold text-emerald-600">
                  € 4.350
                </div>
              </div>
            </div>

            {/* Tabella Aziende */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-6 border-b border-slate-100 font-bold">
                Ultime Adesioni
              </div>
              <div className="p-0">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="p-4 font-medium">Ragione Sociale</th>
                      <th className="p-4 font-medium">Stato</th>
                      <th className="p-4 font-medium">Data</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-4">Metalmeccanica Rossi Srl</td>
                      <td className="p-4">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
                          APPROVATA
                        </span>
                      </td>
                      <td className="p-4 text-slate-500">15 Ott 2023</td>
                    </tr>
                    <tr>
                      <td className="p-4">Logistica Veloce SpA</td>
                      <td className="p-4">
                        <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-bold">
                          IN ATTESA
                        </span>
                      </td>
                      <td className="p-4 text-slate-500">02 Nov 2023</td>
                    </tr>
                    <tr>
                      <td className="p-4">Bar Milano SAS</td>
                      <td className="p-4">
                        <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">
                          BOZZA
                        </span>
                      </td>
                      <td className="p-4 text-slate-500">Oggi</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VISTA: NUOVA AZIENDA */}
        {pagina === 'nuova-azienda' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold mb-6">📝 Nuova Adesione</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Ragione Sociale
                  </label>
                  <input
                    type="text"
                    className="w-full border border-slate-300 rounded-lg p-2"
                    placeholder="Es. Rossi Srl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Partita IVA
                    </label>
                    <input
                      type="text"
                      className="w-full border border-slate-300 rounded-lg p-2"
                      placeholder="11 cifre"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Dipendenti
                    </label>
                    <input
                      type="number"
                      className="w-full border border-slate-300 rounded-lg p-2"
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="pt-4 flex gap-3">
                  <button
                    onClick={() => setPagina('dashboard')}
                    className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50"
                  >
                    Annulla
                  </button>
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 flex-1">
                    Genera Contratto
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
