// File: components/product/share-button.tsx
// Path: /components/product/share-button.tsx
// Description: Floating share button for product gallery

'use client'

import { useState } from 'react'
import { Share2, Check } from 'lucide-react'

interface ShareButtonProps {
  productName: string
  productSlug: string
  price: number
}

export default function ShareButton({ productName, productSlug, price }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const url = `${window.location.origin}/products/${productSlug}`
    const shareData = {
      title: productName,
      text: `Découvrez ${productName} à seulement ${price.toFixed(2)} DH sur NacerMarket !`,
      url: url,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch (error) {
      console.error('Error sharing:', error)
    }
  }

  return (
    <button
      onClick={handleShare}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm transition-all hover:bg-white hover:scale-105 active:scale-95 z-20"
      title="Partager ce produit"
    >
      {copied ? (
        <Check size={20} className="text-green-600" />
      ) : (
        <Share2 size={20} className="text-gray-700" />
      )}
    </button>
  )
}