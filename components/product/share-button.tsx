// File: components/product/share-button.tsx
// Path: /components/product/share-button.tsx
// Description: Share button with native OS share and WhatsApp fallback

'use client'

import { useState } from 'react'
import { Share2, Check, Link as LinkIcon, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ShareButtonProps {
  productName: string
  productSlug: string
  price: number
}

export default function ShareButton({ productName, productSlug, price }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    // Generate the full URL
    const url = `${window.location.origin}/products/${productSlug}`
    const shareData = {
      title: productName,
      text: `Découvrez ${productName} à seulement ${price.toFixed(2)} DH sur NacerMarket !`,
      url: url,
    }

    try {
      // 1. Try Native Mobile Sharing (Works on iOS/Android)
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        // 2. Fallback for Desktop: Copy to Clipboard
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch (error) {
      console.error('Error sharing:', error)
    }
  }

  const handleWhatsAppShare = () => {
    const url = `${window.location.origin}/products/${productSlug}`
    const text = `Regarde ce produit sur NacerMarket : *${productName}* à ${price.toFixed(2)} DH\n${url}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="flex items-center gap-2">
      <Button 
        variant="outline" 
        size="sm" 
        onClick={handleShare}
        className="flex items-center gap-2"
      >
        {copied ? (
          <>
            <Check size={16} className="text-green-600" />
            Lien copié !
          </>
        ) : (
          <>
            <Share2 size={16} />
            Partager
          </>
        )}
      </Button>

      <Button 
        variant="outline" 
        size="sm"
        onClick={handleWhatsAppShare}
        className="flex items-center gap-2 text-green-700 border-green-200 bg-green-50 hover:bg-green-100"
      >
        <MessageCircle size={16} />
        WhatsApp
      </Button>
    </div>
  )
}