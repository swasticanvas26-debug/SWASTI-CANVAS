import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Tag, Eye } from 'lucide-react'
import SafeImage from '@/components/shared/SafeImage'
import { clsx } from 'clsx'
import type { Artwork } from '@/lib/types'

interface ArtworkCardProps {
  artwork: Artwork
  showAddToCart?: boolean
  onAddToCart?: (artworkId: string) => void
  priority?: boolean
}

function formatPrice(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

function getDiscountedPrice(price: number, discount: number) {
  return price - (price * discount) / 100
}

function getOfferLabel(offer: { discount_percentage: number; valid_until: string }) {
  const date = new Date(offer.valid_until)
  const day = date.getDate()
  const month = date.toLocaleString('en', { month: 'short' })
  return `${offer.discount_percentage}% Off till ${day} ${month}`
}

export default function ArtworkCard({ artwork, showAddToCart = true, onAddToCart, priority = false }: ArtworkCardProps) {
  const offer = artwork.offer
  const isOfferActive = offer && new Date(offer.valid_until) > new Date()
  const displayPrice = artwork.listing_price ?? artwork.seller_requested_price
  const discountedPrice = isOfferActive ? getDiscountedPrice(displayPrice, offer!.discount_percentage) : null

  return (
    <div className="artwork-card group animate-fade-in">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <SafeImage
          src={artwork.image_url}
          alt={artwork.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
        />
        {/* Category badge */}
        <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 max-w-[calc(100%-1rem)]">
          <span className="inline-block max-w-full truncate bg-white/90 backdrop-blur text-teal text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full">
            {artwork.category}
          </span>
        </div>
        {/* Quick view */}
        <Link
          href={`/artworks/${artwork.id}`}
          className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors"
        >
          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur text-teal text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" /> View Details
          </span>
        </Link>
        {/* Offer badge */}
        {isOfferActive && (
          <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 offer-badge text-[9px] sm:text-[10px]">
            <Tag className="w-3 h-3 inline mr-0.5 sm:mr-1" />
            {offer!.discount_percentage}% OFF
          </div>
        )}
        {/* Artwork type badge */}
        {artwork.artwork_type && (
          <div className="absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5">
            <span className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full ${
              artwork.artwork_type === 'original'
                ? 'bg-emerald-100/90 text-emerald-700'
                : 'bg-purple-100/90 text-purple-700'
            }`}>
              {artwork.artwork_type === 'original' ? '🎨 Original' : '🖌️ Repainted'}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-2.5 sm:p-3.5 flex flex-col flex-1">
        <h3 className="font-semibold text-canvas-dark text-xs sm:text-sm line-clamp-1 mb-0.5">{artwork.title}</h3>
        <p className="text-canvas-muted text-[11px] sm:text-xs line-clamp-1 mb-2">{artwork.seller?.name ?? 'Swasti Canvas'}</p>

        {/* Price row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mt-auto">
          <div className="min-w-0">
            {isOfferActive && discountedPrice !== null ? (
              <>
                <div className="flex items-center gap-1.5">
                  <span className="text-canvas-muted text-[11px] sm:text-xs line-through">{formatPrice(displayPrice)}</span>
                </div>
                <span className="font-bold text-teal text-sm sm:text-base">{formatPrice(discountedPrice)}</span>
                <div className="text-[10px] text-mustard font-semibold">{getOfferLabel(offer!)}</div>
              </>
            ) : (
              <span className="font-bold text-canvas-dark text-sm sm:text-base">{formatPrice(displayPrice)}</span>
            )}
          </div>

          {showAddToCart && (
            <button
              onClick={() => onAddToCart?.(artwork.id)}
              className={clsx(
                'btn-mustard flex items-center justify-center gap-1 sm:gap-1.5 shrink-0 w-full sm:w-auto text-[11px] sm:text-xs py-1.5 px-2.5 sm:px-3 whitespace-nowrap',
              )}
            >
              <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden lg:inline">ADD TO CART</span>
              <span className="lg:hidden">ADD</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
