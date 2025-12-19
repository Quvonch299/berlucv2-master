'use client';
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function GalleryDetailContent({ data }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'uz';
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Tilga mos matnni olish
  const getLocalizedText = () => {
    const translations = data.translations || {};

    if (translations[currentLang]) {
      return translations[currentLang];
    }

    if (translations.ru) {
      return translations.ru;
    }

    if (translations.uz) {
      return translations.uz;
    }

    return {
      name: data.name || "Rasm",
      description: data.description || ""
    };
  };

  const localized = getLocalizedText();
  const title = localized.name || "Rasm";
  const description = localized.description || "";

  // Images massivini to'g'ri olish
  const images = data.images && Array.isArray(data.images) && data.images.length > 0
    ? data.images.map(img => img.image)
    : [];

  // Slider funksiyalari
  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  // Sana formatlash
  const formatDate = (dateString) => {
    if (!dateString) return "";
    try {
      const datePart = dateString.split('T')[0];
      if (!datePart) return "";
      const [year, month, day] = datePart.split('-');
      return `${day}-${month}-${year}`;
    } catch {
      return "";
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-0 lg:py-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* LEFT - Images section */}
        <div>
          {/* Main image slider */}
          <div className="mb-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-100">
              {images.length > 0 ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={images[currentImageIndex]}
                      src={images[currentImageIndex]}
                      alt={title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23f3f4f6'/%3E%3Ctext x='200' y='200' font-family='Arial' font-size='16' text-anchor='middle' dy='.3em' fill='%239ca3af'%3ERasm topilmadi%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  </AnimatePresence>

                  {/* Navigation buttons for slider */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 backdrop-blur-sm p-2 rounded-full transition-all duration-300 group"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                      </button>

                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 backdrop-blur-sm p-2 rounded-full transition-all duration-300 group"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                      </button>

                      {/* Image counter */}
                      <div className="absolute bottom-4 right-4 text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">
                        {currentImageIndex + 1} / {images.length}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative overflow-hidden rounded-lg transition-all duration-200 ${currentImageIndex === index
                    ? 'ring-2 ring-blue-500 ring-offset-2'
                    : 'hover:ring-2 hover:ring-gray-300'
                    }`}
                >
                  <Image
                    src={img}
                    alt={`${title} - ${index + 1}`}
                    className="w-full h-20 object-cover"
                    width={80}
                    height={80}
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='8' text-anchor='middle' dy='.3em' fill='%239ca3af'%3E%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  {currentImageIndex === index && (
                    <div className="absolute inset-0 bg-blue-500/10" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT - Details section */}
        <div className="lg:pl-8">
          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {title}
          </h1>

          {/* Creation date */}
          {data.created_at && (
            <div className="flex items-center gap-2 text-gray-600 mb-6">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{formatDate(data.created_at)}</span>
            </div>
          )}

          {/* Description */}
          {description && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t('description') || 'Tavsif'}
              </h3>
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {description}
              </div>
            </div>
          )}

          {/* Additional info - agar backenddan keladigan bo'lsa */}
          {(data.country || data.year || data.size) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {data.country && (
                <div>
                  <p className="text-gray-500 text-sm mb-1">{t('country') || 'Mamlakat'}</p>
                  <p className="font-medium">{data.country}</p>
                </div>
              )}

              {data.year && (
                <div>
                  <p className="text-gray-500 text-sm mb-1">{t('year') || 'Yil'}</p>
                  <p className="font-medium">{data.year}</p>
                </div>
              )}

              {data.size && (
                <div>
                  <p className="text-gray-500 text-sm mb-1">{t('size') || 'O\'lcham'}</p>
                  <p className="font-medium">{data.size}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}