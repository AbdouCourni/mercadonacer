// File: components/layout/install-pwa.tsx
'use client'

import { useState, useEffect } from 'react'
import { Download, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showPrompt, setShowPrompt] = useState(false)

  useEffect(() => {
    // Check if user already dismissed it
    const hasDismissed = localStorage.getItem('pwa_prompt_dismissed')
    if (hasDismissed) return

    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault()
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e)
      // Update UI notify the user they can install the PWA
      setShowPrompt(true)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    }
  }, [])

  const handleInstallClick = async () => {
    if (!deferredPrompt) return

    // Show the install prompt
    deferredPrompt.prompt()

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      console.log('User accepted the install prompt')
    } else {
      console.log('User dismissed the install prompt')
    }

    // We've used the prompt, and can't use it again, throw it away
    setDeferredPrompt(null)
    setShowPrompt(false)
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    // Don't show it again for 7 days
    localStorage.setItem('pwa_prompt_dismissed', 'true')
  }

  if (!showPrompt) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:w-96 animate-in slide-in-from-bottom-5 fade-in duration-500">
      <div className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-white p-4 shadow-xl">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <Download size={20} />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-gray-900">Installer NacerMarket</h3>
          <p className="mt-1 text-xs text-gray-500">
            Ajoutez l'application à votre écran d'accueil pour un accès plus rapide.
          </p>
          <div className="mt-3 flex gap-2">
            <Button
              onClick={handleInstallClick}
              className="h-8 rounded-lg bg-emerald-700 px-3 text-xs text-white hover:bg-emerald-800"
            >
              Installer
            </Button>
            <Button
              onClick={handleDismiss}
              variant="outline"
              className="h-8 rounded-lg px-3 text-xs"
            >
              Plus tard
            </Button>
          </div>
        </div>
        <button
          onClick={handleDismiss}
          className="text-gray-400 hover:text-gray-600"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}