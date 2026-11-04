// File: app/(admin)/admin/settings/page.tsx
// Path: /app/(admin)/admin/settings/page.tsx
// Description: Admin settings page to manage site configuration

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Save, ArrowLeft, Phone, Truck, Scale, Globe, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminSettingsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    company_name_fr: '',
    company_name_ar: '',
    company_email: '',
    company_phone: '',
    company_whatsapp: '', // 👈 The magic field
    company_address_fr: '',
    company_address_ar: '',
    facebook_url: '',
    instagram_url: '',
    tiktok_url: '',
    delivery_time_min: 24,
    delivery_time_max: 48,
    cod_max_amount: '',
    bank_transfer_min: '',
    bank_transfer_max: '',
    in_person_only_above: '',
    about_text_fr: '',
    about_text_ar: '',
  })

  // Fetch current settings
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('/api/settings')
        if (res.ok) {
          const data = await res.json()
          if (data) {
            setFormData({
              company_name_fr: data.company_name_fr || '',
              company_name_ar: data.company_name_ar || '',
              company_email: data.company_email || '',
              company_phone: data.company_phone || '',
              company_whatsapp: data.company_whatsapp || '',
              company_address_fr: data.company_address_fr || '',
              company_address_ar: data.company_address_ar || '',
              facebook_url: data.facebook_url || '',
              instagram_url: data.instagram_url || '',
              tiktok_url: data.tiktok_url || '',
              delivery_time_min: data.delivery_time_min || 24,
              delivery_time_max: data.delivery_time_max || 48,
              cod_max_amount: data.cod_max_amount || '',
              bank_transfer_min: data.bank_transfer_min || '',
              bank_transfer_max: data.bank_transfer_max || '',
              in_person_only_above: data.in_person_only_above || '',
              about_text_fr: data.about_text_fr || '',
              about_text_ar: data.about_text_ar || '',
            })
          }
        }
      } catch (err) {
        console.error('Failed to load settings', err)
        setError('Erreur lors du chargement des paramètres')
      } finally {
        setLoading(false)
      }
    }
    fetchSettings()
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const res = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) throw new Error('Failed to save')
      router.refresh()
      alert('Paramètres sauvegardés avec succès !')
    } catch (err) {
      console.error(err)
      setError('Erreur lors de la sauvegarde')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={40} /></div>
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Paramètres du site</h1>
          <p className="text-text-secondary text-sm">Gérez les informations globales et la configuration.</p>
        </div>
      </div>

      {error && <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-200">{error}</div>}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Company Info */}
        <div className="bg-white rounded-xl border border-border p-6 space-y-4">
          <h2 className="font-semibold text-text-primary flex items-center gap-2">
            <Globe size={18} /> Informations de l'entreprise
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nom (Français)</label>
              <input type="text" value={formData.company_name_fr} onChange={(e) => setFormData({...formData, company_name_fr: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Nom (Arabe)</label>
              <input type="text" value={formData.company_name_ar} onChange={(e) => setFormData({...formData, company_name_ar: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" dir="rtl" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" value={formData.company_email} onChange={(e) => setFormData({...formData, company_email: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Téléphone</label>
              <input type="text" value={formData.company_phone} onChange={(e) => setFormData({...formData, company_phone: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
          </div>

          {/* 👇 THE WHATSAPP FIELD 👇 */}
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
            <label className="block text-sm font-bold text-emerald-900 mb-1 flex items-center gap-2">
              <Phone size={16} /> Numéro WhatsApp (Commandes)
            </label>
            <input 
              type="text" 
              value={formData.company_whatsapp} 
              onChange={(e) => setFormData({...formData, company_whatsapp: e.target.value})} 
              className="w-full px-4 py-2 rounded-lg border border-emerald-300 focus:ring-2 focus:ring-emerald-500 font-mono text-lg" 
              placeholder="+212600000000"
            />
            <p className="text-xs text-emerald-700 mt-1">Ce numéro sera utilisé pour le bouton "Commander sur WhatsApp" sur tous les produits.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Adresse (Français)</label>
              <input type="text" value={formData.company_address_fr} onChange={(e) => setFormData({...formData, company_address_fr: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Adresse (Arabe)</label>
              <input type="text" value={formData.company_address_ar} onChange={(e) => setFormData({...formData, company_address_ar: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" dir="rtl" />
            </div>
          </div>
        </div>

        {/* Delivery & Payment Rules */}
        <div className="bg-white rounded-xl border border-border p-6 space-y-4">
          <h2 className="font-semibold text-text-primary flex items-center gap-2">
            <Truck size={18} /> Livraison et Paiement
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Délai minimum (heures)</label>
              <input type="number" value={formData.delivery_time_min} onChange={(e) => setFormData({...formData, delivery_time_min: parseInt(e.target.value)})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Délai maximum (heures)</label>
              <input type="number" value={formData.delivery_time_max} onChange={(e) => setFormData({...formData, delivery_time_max: parseInt(e.target.value)})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Max Paiement à la livraison (DH)</label>
              <input type="text" value={formData.cod_max_amount} onChange={(e) => setFormData({...formData, cod_max_amount: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Min Virement Bancaire (DH)</label>
              <input type="text" value={formData.bank_transfer_min} onChange={(e) => setFormData({...formData, bank_transfer_min: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Paiement en personne au-dessus de (DH)</label>
              <input type="text" value={formData.in_person_only_above} onChange={(e) => setFormData({...formData, in_person_only_above: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="bg-white rounded-xl border border-border p-6 space-y-4">
          <h2 className="font-semibold text-text-primary">Réseaux Sociaux</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Facebook URL</label>
              <input type="url" value={formData.facebook_url} onChange={(e) => setFormData({...formData, facebook_url: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Instagram URL</label>
              <input type="url" value={formData.instagram_url} onChange={(e) => setFormData({...formData, instagram_url: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">TikTok URL</label>
              <input type="url" value={formData.tiktok_url} onChange={(e) => setFormData({...formData, tiktok_url: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border" />
            </div>
          </div>
        </div>

        {/* About Text */}
        <div className="bg-white rounded-xl border border-border p-6 space-y-4">
          <h2 className="font-semibold text-text-primary">À Propos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Texte (Français)</label>
              <textarea rows={4} value={formData.about_text_fr} onChange={(e) => setFormData({...formData, about_text_fr: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Texte (Arabe)</label>
              <textarea rows={4} value={formData.about_text_ar} onChange={(e) => setFormData({...formData, about_text_ar: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-border resize-none" dir="rtl" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={() => router.back()} disabled={saving}>Annuler</Button>
          <Button type="submit" disabled={saving} className="bg-primary text-white min-w-[150px]">
            {saving ? <Loader2 className="animate-spin mr-2" size={18} /> : <Save className="mr-2" size={18} />}
            Sauvegarder
          </Button>
        </div>
      </form>
    </div>
  )
}