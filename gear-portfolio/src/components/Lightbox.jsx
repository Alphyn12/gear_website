import React, { useEffect, useCallback } from 'react'

export default function Lightbox({ isOpen, images, startIndex, onClose }) {
    const [currentIndex, setCurrentIndex] = React.useState(startIndex)

    useEffect(() => {
        setCurrentIndex(startIndex)
    }, [startIndex])

    // Lock body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => { document.body.style.overflow = 'unset' }
    }, [isOpen])

    const handleNext = useCallback((e) => {
        e?.stopPropagation()
        setCurrentIndex((prev) => (prev + 1) % images.length)
    }, [images.length])

    const handlePrev = useCallback((e) => {
        e?.stopPropagation()
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
    }, [images.length])

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') onClose()
        if (e.key === 'ArrowRight') handleNext()
        if (e.key === 'ArrowLeft') handlePrev()
    }, [onClose, handleNext, handlePrev])

    useEffect(() => {
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown)
            return () => window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, handleKeyDown])

    if (!isOpen) return null

    return (
        <div
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300 cursor-zoom-out"
            onClick={onClose}
        >
            {/* Close Button */}
            <button
                className="absolute top-6 right-6 text-white/70 hover:text-white hover:bg-white/10 p-3 rounded-full transition-all duration-300 z-[70] group border border-transparent hover:border-white/10"
                onClick={onClose}
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 transition-transform group-hover:rotate-90">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            {/* Navigation Left */}
            <button
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/5 hover:bg-white/20 p-4 rounded-full transition-all duration-300 z-[70] hidden md:flex items-center justify-center backdrop-blur-sm border border-white/5 hover:border-white/20 hover:scale-110 active:scale-95 group cursor-pointer"
                onClick={handlePrev}
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 group-hover:-translate-x-1 transition-transform">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
            </button>

            {/* Main Image */}
            <div
                className="relative flex items-center justify-center w-full h-full"
            >
                <img
                    src={images[currentIndex]}
                    alt={`Gallery ${currentIndex + 1}`}
                    className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-500 select-none"
                    draggable="false"
                />

                {/* Counter */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/40 px-4 py-2 rounded-full text-white/90 text-sm font-medium backdrop-blur-md border border-white/10 shadow-lg select-none">
                    {currentIndex + 1} / {images.length}
                </div>
            </div>

            {/* Navigation Right */}
            <button
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/5 hover:bg-white/20 p-4 rounded-full transition-all duration-300 z-[70] hidden md:flex items-center justify-center backdrop-blur-sm border border-white/5 hover:border-white/20 hover:scale-110 active:scale-95 group cursor-pointer"
                onClick={handleNext}
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 group-hover:translate-x-1 transition-transform">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
            </button>
        </div>
    )
}


