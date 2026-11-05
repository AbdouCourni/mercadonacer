// File: components/product/share-button.tsx
// Path: /components/product/share-button.tsx
// Description: Share button that only copies the link to clipboard

'use client'

import { useState } from 'react'
import { Share2, Check, Link as LinkIcon } from 'lucide-react'

interface ShareButtonProps {
  productName: string
  productSlug: string
  price: number
}

export default function ShareButton({ productSlug }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  // Stop the click from triggering the fullscreen image
  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation() 
    setIsOpen(!isOpen)
  }

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation() 
    try {
      const url = `${window.location.origin}/products/${productSlug}`
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
        setIsOpen(false)
      }, 2000)
    } catch (err) {
      console.error('Failed to copy', err)
    }
  }

  return (
    <div className="relative">
      {/* The Share Button */}
      <button
        onClick={handleButtonClick}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm transition-all hover:bg-white hover:scale-105 active:scale-95 z-20"
        title="Partager"
      >
        <Share2 size={20} className="text-gray-700" />
      </button>

      {/* The Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute left-0 top-12 z-50 w-48 overflow-hidden rounded-xl bg-white shadow-xl border border-border"
          onClick={(e) => e.stopPropagation()} 
        >
          <div className="p-2">
            <button
              onClick={handleCopyLink}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-green-600" />
                  <span className="text-green-600">Lien copié !</span>
                </>
              ) : (
                <>
                  <LinkIcon size={16} />
                  Copier le lien
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}