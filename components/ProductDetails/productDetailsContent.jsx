"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, MapPin, Package, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useApiStore } from "@/store/useApiStore";
import Loader from "../Loader";
import { useParams } from "next/navigation";
import BreadcrumbNav from "../BreadcrumbNav";
import Image from "next/image";

export default function ProductDetailsContent() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [allImages, setAllImages] = useState([]);
  const { t, i18n } = useTranslation();
  const { data: projectData, loading, error, getData } = useApiStore();
  const params = useParams();

  const currentLang = i18n.language || 'uz';
  const projectId = params?.id;

  useEffect(() => {
    if (projectId) {
      getData(`projects/${projectId}/`);
    }
  }, [projectId]);

  useEffect(() => {
    if (projectData?.images) {
      const images = projectData.images.map(img => img.image);
      setAllImages(images);
      setCurrentImageIndex(0);
    }
  }, [projectData]);

  const prev = () =>
    setCurrentImageIndex((i) => (i === 0 ? allImages.length - 1 : i - 1));

  const next = () =>
    setCurrentImageIndex((i) => (i === allImages.length - 1 ? 0 : i + 1));

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Error</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!projectData) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600">No data available</p>
      </div>
    );
  }

  const projectName = projectData.translations?.[currentLang]?.name ||
    projectData.translations?.uz?.name ||
    'Project';
  const description = projectData.translations?.[currentLang]?.description ||
    projectData.translations?.uz?.description ||
    '';
  const shortDescription = projectData.translations?.[currentLang]?.short_description ||
    projectData.translations?.uz?.short_description ||
    '';
  const brand = projectData.translations?.[currentLang]?.brand ||
    projectData.translations?.uz?.brand ||
    '';
  const country = projectData.translations?.[currentLang]?.country ||
    projectData.translations?.uz?.country ||
    '';
  const material = projectData.material || '';
  const categoryName = projectData.category?.translations?.[currentLang]?.name ||
    projectData.category?.translations?.uz?.name ||
    '';

  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbNav
        items={[
          { label: "Главная", path: "/" },
          { label: t('Projects'), path: "/projects" },
          { label: projectName },
        ]}
      />
      <div className="w-full max-w-7xl mx-auto px-4 py-0">


        {/* Image Slider Section */}
        <div className="relative w-full h-[400px] md:h-[600px] lg:h-[700px] overflow-hidden mb-16">
          {allImages.length > 0 ? (
            <>
              <AnimatePresence mode="wait">
                <motion.img
                  key={allImages[currentImageIndex]}
                  src={allImages[currentImageIndex]}
                  alt={projectName}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                />
              </AnimatePresence>

              {/* Logo */}
              <div className="absolute top-8 left-8 z-20">
                <Image
                  height={60}
                  width={60}
                  src="/productlogo.png"
                  alt="logo"
                  className="drop-shadow-lg max-md:h-10 max-md:w-10"
                />
              </div>

              {/* Navigation Buttons */}
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-black/80 hover:bg-black backdrop-blur-sm p-4 max-md:p-2 transition-all duration-300 group"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-7 h-7 max-md:w-5 max-md:h-5 text-white group-hover:scale-110 transition-transform" />
                  </button>

                  <button
                    onClick={next}
                    className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-black/80 hover:bg-black backdrop-blur-sm p-4 max-md:p-2 transition-all duration-300 group"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-7 h-7 max-md:w-5 max-md:h-5 text-white group-hover:scale-110 transition-transform" />
                  </button>
                </>
              )}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

              {/* Image Counter */}
              <div className="absolute bottom-8 right-8 text-white text-sm font-medium bg-black/70 px-5 py-2.5 backdrop-blur-sm z-20">
                {currentImageIndex + 1} / {allImages.length}
              </div>

              {/* Category Badge */}
              {categoryName && (
                <div className="absolute top-8 right-8 z-20">
                  <span className="px-5 py-2.5 bg-black/70 text-white text-sm font-medium tracking-wide backdrop-blur-sm">
                    {categoryName}
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <p className="text-gray-500">No images available</p>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content - Left Side */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold text-black mb-6 bg-gradient-to-r from-black via-zinc-800 to-neutral-700 bg-clip-text text-transparent">
                  {projectName}
                </h1>

                {/* Short Description */}
                {shortDescription && (
                  <p className="text-xl text-gray-700 mb-8 leading-relaxed font-medium">
                    {shortDescription}
                  </p>
                )}

                {/* Divider */}
                <div className="w-20 h-1 bg-gradient-to-r from-black to-gray-400 mb-8"></div>

                {/* Full Description */}
                {description && (
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                      {description}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sidebar - Right Side */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-gray-50 to-zinc-50 border-2 border-gray-900 p-8"
              >
                <h3 className="text-2xl font-bold text-black mb-6 pb-4 border-b-2 border-gray-900">
                  {t('project_details') || 'Project Details'}
                </h3>

                <div className="space-y-6">
                  {/* Brand */}
                  {brand && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white border-2 border-gray-900">
                        <Image
                          height={24}
                          width={24}
                          src="/productlogo.png"
                          alt="logo"
                          className="w-6 h-6"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 uppercase tracking-wide mb-1">
                          {t('brand') || 'Brand'}
                        </p>
                        <p className="text-lg font-semibold text-black">
                          {brand}
                        </p>
                      </div>
                    </div>
                  )}
                  {/* Country */}
                  {country && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white border-2 border-gray-900">
                        <Globe className="w-6 h-6 text-black" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 uppercase tracking-wide mb-1">
                          {t('country') || 'Country'}
                        </p>
                        <p className="text-lg font-semibold text-black">
                          {country}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Material */}
                  {material && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white border-2 border-gray-900">
                        <Package className="w-6 h-6 text-black" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 uppercase tracking-wide mb-1">
                          {t('material') || 'Material'}
                        </p>
                        <p className="text-lg font-semibold text-black">
                          {material}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Date */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white border-2 border-gray-900">
                      <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 uppercase tracking-wide mb-1">
                        {t('date') || 'Date'}
                      </p>
                      <p className="text-lg font-semibold text-black">
                        {new Date(projectData.created_at).toLocaleDateString(currentLang === 'ru' ? 'ru-RU' : 'uz-UZ', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
                <a href="tel:+998770759999">
                  <motion.button

                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-8 bg-gradient-to-r from-black via-zinc-800 to-neutral-900 text-white py-4 font-semibold tracking-wide hover:opacity-90 transition-opacity relative overflow-hidden group"
                  >
                    <span className="relative z-10">{t('contact_us') || 'Contact Us'}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                  </motion.button>
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Thumbnail Gallery */}
        {allImages.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-black mb-6">
              {t('gallery') || 'Gallery'}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {allImages.map((image, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`relative aspect-square overflow-hidden group transition-all duration-300 ${currentImageIndex === idx
                    ? 'ring-4 ring-black'
                    : 'hover:ring-2 hover:ring-gray-400'
                    }`}
                >
                  <Image
                    height={24}
                    width={24}
                    src={image}
                    alt={`${projectName} ${idx + 1}`}
                    className={`w-full h-full object-cover transition-transform duration-300 ${currentImageIndex === idx
                      ? 'scale-100'
                      : 'scale-100 group-hover:scale-110'
                      }`}
                  />
                  {currentImageIndex !== idx && (
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}