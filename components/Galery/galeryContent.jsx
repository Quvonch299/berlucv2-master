'use client';

import { useApiStore } from "@/store/useApiStore";
import Link from "next/link";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Loader from "../Loader";
import Image from "next/image";

export default function GalleryContent() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'uz';
  const { data, loading, error, getData } = useApiStore();

  useEffect(() => {
    getData("gallery/");
  }, [getData]);

  if (loading) {
    return <Loader />
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <p className="text-red-600 font-medium mb-2">{t('error_occurred') || 'Xatolik yuz berdi'}</p>
          <p className="text-gray-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  let galleryItems = [];
  if (Array.isArray(data)) galleryItems = data;
  else if (data?.results) galleryItems = data.results;
  else if (data?.data) galleryItems = data.data;

  if (galleryItems.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="max-w-md mx-auto">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">{t('gallery_empty') || 'Galereya bo\'sh'}</h3>
          <p className="text-gray-600">{t('no_gallery_items') || 'Hozircha hech qanday rasmlar mavjud emas'}</p>
        </div>
      </div>
    );
  }

  // Tilga mos matnni olish funksiyasi
  const getLocalizedText = (item) => {
    const translations = item.translations || {};

    // Avval joriy tilni tekshirish
    if (translations[currentLang]) {
      return translations[currentLang];
    }

    // Agar joriy til mavjud bo'lmasa, fallback tillar
    if (translations.ru) {
      return translations.ru;
    }

    if (translations.uz) {
      return translations.uz;
    }

    // Agar hech qanday tarjima bo'lmasa
    return {
      name: item.name || t('image') || "Rasm",
      description: item.description || ""
    };
  };

  // Sana formatlash funksiyasi
  const formatDate = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    // Day, month, year ni olamiz
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // 0-indexed
    const year = date.getFullYear();

    // Format: DD-MM-YYYY
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="px-4 max-w-[1920px] mx-auto sm:px-6 lg:px-8 py-8 lg:py-0">
      {/* Sarlavha qismi */}

      {/* Galereya grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-7">
        {galleryItems.map((item) => {
          const localized = getLocalizedText(item);
          const title = localized.name || t('image') || "Rasm";
          const description = localized.description;
          const imageUrl = item.images[0]?.image;
          const date = formatDate(item.created_at);

          return (
            <Link
              href={`/gallery-detail/${item.id}`}
              key={item.id}
              className="group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 block"
            >
              <div className="relative h-64 lg:h-72 overflow-hidden">
                <Image
                  fill
                  src={imageUrl}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='16' text-anchor='middle' fill='%239ca3af'%3EImage not available%3C/text%3E%3C/svg%3E";
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-blue-50">
                      <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 lg:p-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2" style={{
                  display: '-webkit-box',
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {title}
                </h3>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {date}
                  </span>
                  <span className="flex items-center gap-1 text-blue-600 font-medium group-hover:text-blue-700">
                    {t('view_details') || 'Batafsil'}
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </div>
              </div>

              <div className="absolute top-0 right-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform -translate-y-1 group-hover:translate-y-0 transition-transform duration-300"></div>
            </Link>
          );
        })}
      </div>

      {data?.next && (
        <div className="text-center mt-12">
          <button
            onClick={() => getData(data.next)}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-300 inline-flex items-center gap-2"
          >
            <span>{t('load_more') || 'Ko\'proq yuklash'}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

const styles = `
  .line-clamp-1 {
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

export const GalleryStyles = () => (
  <style jsx global>{`
    ${styles}
    
    /* Smooth transitions */
    .gallery-item * {
      transition-property: color, background-color, border-color, transform, opacity;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 150ms;
    }
    
    /* Image loading animation */
    @keyframes shimmer {
      0% {
        background-position: -200px 0;
      }
      100% {
        background-position: 200px 0;
      }
    }
    
    .image-loading {
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200px 100%;
      animation: shimmer 1.5s infinite;
    }
  `}</style>
);