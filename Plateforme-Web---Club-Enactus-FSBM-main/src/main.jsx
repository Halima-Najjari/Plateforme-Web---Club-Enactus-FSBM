import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
{/* ================= SECTION NOTRE ÉQUIPE ================= */}
<section id="equipe" className="mt-16 scroll-mt-20">
  <div className="text-center mb-8">
    <h2 className="text-3xl font-extrabold text-slate-900">Notre Équipe</h2>
    <p className="text-slate-500 mt-2">Les visages derrière Enactus FSBM</p>
  </div>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
    {/* Exemple si vous avez un tableau d'objets avec nom et role */}
    {membresClub && membresClub.map((membre, index) => (
      <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 text-center">
        <div className="w-20 h-20 bg-amber-100 rounded-full mx-auto mb-3 flex items-center justify-center text-amber-600 font-bold text-xl">
          {membre.nom.charAt(0)}
        </div>
        <h3 className="font-bold text-slate-900">{membre.nom}</h3>
        <p className="text-amber-600 text-xs font-medium">{membre.role}</p>
      </div>
    ))}
  </div>
</section>