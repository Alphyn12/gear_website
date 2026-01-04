import { useState, useEffect } from 'react'
import Lightbox from './Lightbox'

export default function ImageCarousel({ images = [] }) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isLightboxOpen, setIsLightboxOpen] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    // Ensure we have a valid array
    const verifiedImages = Array.isArray(images) ? images : (images ? [images] : [])
    const hasMultiple = verifiedImages.length > 1

    useEffect(() => {
        // Reset index if images change
        setCurrentIndex(0)
    }, [images])

    useEffect(() => {
        if (!hasMultiple || isHovered || isLightboxOpen) return

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % verifiedImages.length)
        }, 3000)

        return () => clearInterval(interval)
    }, [verifiedImages.length, hasMultiple, isHovered, isLightboxOpen])

    // Defensive check: If no images, show placeholder
    if (verifiedImages.length === 0) {
        return (
            <div className="aspect-[4/3] bg-slate-100 rounded flex items-center justify-center text-slate-400 text-xs shadow-inner">
                Görsel Yok
            </div>
        )
    }

    // Defensive check
    const currentSrc = verifiedImages[currentIndex]
    if (!currentSrc) return (
        <div className="aspect-[4/3] bg-slate-100 rounded flex items-center justify-center text-slate-400 text-xs shadow-inner">
            Görüntüleniyor...
        </div>
    )

    return (
        <>
            <div
                className="relative aspect-[4/3] bg-slate-100 rounded-lg overflow-hidden cursor-pointer shadow-md group border border-slate-200"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => setIsLightboxOpen(true)}
            >
                {/* Main Image being displayed */}
                <img
                    src={currentSrc}
                    alt={`Slide ${currentIndex}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                        e.target.style.display = 'none'; // Avoid broken icon
                        e.target.parentElement.classList.add('bg-slate-200'); // Add background
                    }}
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <span className="material-icons-round text-white/0 group-hover:text-white/90 text-4xl transition-all scale-75 group-hover:scale-100 drop-shadow-lg">
                        zoom_in
                    </span>
                </div>

                {/* Progress Indicators (Dots) - Only show if multiple */}
                {hasMultiple && (
                    <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 z-10 p-2 bg-gradient-to-t from-black/50 to-transparent">
                        {verifiedImages.map((_, idx) => (
                            <div
                                key={idx}
                                className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex
                                    ? 'w-4 bg-white shadow'
                                    : 'w-1.5 bg-white/40'
                                    }`}
                            />
                        ))}
                    </div>
                )}

                {/* Slide Counter (Optional, textual) */}
                <div className="absolute top-2 right-2 bg-black/50 backdrop-blur px-2 py-0.5 rounded text-[10px] text-white font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                    {currentIndex + 1} / {verifiedImages.length}
                </div>
            </div>

            {/* Lightbox Overlay */}
            <Lightbox
                isOpen={isLightboxOpen}
                images={verifiedImages}
                startIndex={currentIndex}
                onClose={() => setIsLightboxOpen(false)}
            />
        </>
    )
}
