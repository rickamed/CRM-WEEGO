'use client'
import { useState } from 'react'
import { Truck, AlertTriangle, Plus, Search } from 'lucide-react'
import { vehicules } from '@/data/mock'

const statutStyle: Record<string, any> = {
  'Opérationnel': { bg: '#F0FAF4', color: '#059669', dot: '#10B981' },
  'Maintenance': { bg: '#FFFBEB', color: '#D97706', dot: '#FBBF24' },
  'Immobilisé': { bg: '#FEF2F2', color: '#DC2626', dot: '#EF4444' },
  'Disponible': { bg: '#EFF6FF', color: '#2563EB', dot: '#3B82F6' },
}

export default function FlottePage() {
  const [search, setSearch] = useState('')

  const filtered = vehicules.filter(v =>
    v.immatriculation.toLowerCase().includes(search.toLowerCase()) ||
    v.marque.toLowerCase().includes(search.toLowerCase()) ||
    v.modele.toLowerCase().includes(search.toLowerCase())
  )

  const stats = {
    total: vehicules.length,
    ops: vehicules.filter(v => v.statut === 'Opérationnel').length,
    maint: vehicules.filter(v => v.statut === 'Maintenance').length,
    immo: vehicules.filter(v => v.statut === 'Immobilisé').length,
  }

  return (
    <div className="p-4 lg:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0A0A0A', fontFamily: 'Playfair Display, serif' }}>
            Flotte WOMA
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#94A3B8' }}>Gestion parc véhicules & maintenance</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: '#0A0A0A', color: 'white' }}>
          <Plus size={14} />
          Ajouter véhicule
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total parc', val: stats.total, color: '#0A0A0A', bg: '#F2F7F3' },
          { label: 'Opérationnels', val: stats.ops, color: '#059669', bg: '#F0FAF4' },
          { label: 'En maintenance', val: stats.maint, color: '#D97706', bg: '#FFFBEB' },
          { label: 'Immobilisés', val: stats.immo, color: '#DC2626', bg: '#FEF2F2' },
        ].map(item => (
          <div key={item.label} className="rounded-xl p-4 border"
            style={{ background: item.bg, borderColor: item.bg, boxShadow: '0 1px 4px rgba(13,51,32,0.06)' }}>
            <div className="text-3xl font-bold mb-1" style={{ color: item.color, fontFamily: 'Space Grotesk, sans-serif' }}>{item.val}</div>
            <div className="text-xs font-medium" style={{ color: item.color }}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm mb-5">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher un véhicule..."
          className="w-full pl-9 pr-4 py-2.5 rounded-lg border text-sm outline-none"
          style={{ borderColor: '#E2E8F0', background: 'white', color: '#0A0A0A' }}
          onFocus={e => (e.target.style.borderColor = '#3A7A4A')}
          onBlur={e => (e.target.style.borderColor = '#E2E8F0')} />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E8ECF4' }}>
                {['Immatriculation', 'Véhicule', 'Filiale', 'Type', 'Statut', 'Kilométrage', 'Prochain entretien', 'Responsable', ''].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#64748B' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => {
                const s = statutStyle[v.statut]
                const dateEntretien = new Date(v.prochainEntretien)
                const today = new Date()
                const daysLeft = Math.ceil((dateEntretien.getTime() - today.getTime()) / (1000 * 3600 * 24))
                const urgent = daysLeft < 0 || v.statut === 'Maintenance'
                return (
                  <tr key={v.id} className="border-b" style={{ borderColor: '#F1F5F9' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#F5FBF7')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-sm font-bold" style={{ color: '#0A0A0A' }}>{v.immatriculation}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-medium text-sm" style={{ color: '#0A0A0A' }}>{v.marque} {v.modele}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: v.filiale === 'Guinée' ? '#F2F7F3' : '#F5F3FF', color: v.filiale === 'Guinée' ? '#1A5C2A' : '#7C3AED' }}>
                        {v.filiale}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: '#64748B' }}>{v.type}</td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium w-fit"
                        style={{ background: s.bg, color: s.color }}>
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
                        {v.statut}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-sm" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk, sans-serif' }}>
                      {v.km.toLocaleString('fr-FR')} km
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        {urgent && <AlertTriangle size={12} style={{ color: '#E53935' }} />}
                        <span className="text-xs" style={{ color: urgent ? '#E53935' : '#64748B' }}>
                          {daysLeft < 0 ? `En retard (${Math.abs(daysLeft)}j)` : daysLeft === 0 ? 'Aujourd\'hui' : `Dans ${daysLeft}j`}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: '#64748B' }}>{v.responsable}</td>
                    <td className="px-4 py-3.5">
                      <button className="text-xs font-medium hover:underline" style={{ color: '#3A7A4A' }}>
                        Détail
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
