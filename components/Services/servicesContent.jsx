'use client'
import React, { useEffect, useState } from "react";
import { useApiStore } from "@/store/useApiStore";
import { useTranslation } from "react-i18next";
import Loader from "@/components/Loader";
import Accordion from "./Accordion";
import Image from "next/image";

export default function ServicesContent() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'uz';
  const [activeTab, setActiveTab] = useState(0);
  const [openAccordionIndex, setOpenAccordionIndex] = useState(null);

  const { data, loading, error, getData } = useApiStore();

  // Fetch data only once on mount
  useEffect(() => {
    getData("services/");
  }, [getData]);

  // Helper function to get localized text
  const getLocalizedText = (item, field = 'name') => {
    if (!item) return '';

    const translations = item.translations || {};
    return translations[currentLang]?.[field] ||
      translations.ru?.[field] ||
      translations.uz?.[field] ||
      item[field] ||
      '';
  };

  // Loading state
  if (loading) {
    return <Loader />;
  }

  // Error state
  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <p className="text-red-600 font-medium mb-2">
            {t('error_occurred') || 'Xatolik yuz berdi'}
          </p>
          <p className="text-gray-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  // Extract services array
  let services = [];
  if (Array.isArray(data)) {
    services = data;
  } else if (data?.results) {
    services = data.results;
  } else if (data?.data) {
    services = data.data;
  }

  // No data state
  if (!services.length) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {t('no_services') || 'Xizmatlar mavjud emas'}
          </h3>
          <p className="text-gray-600">
            {t('no_services_description') || 'Hozircha hech qanday xizmat mavjud emas'}
          </p>
        </div>
      </div>
    );
  }

  // Get current service
  const currentService = services[activeTab];
  if (!currentService) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <p className="text-gray-600">{t('no_data') || 'Ma\'lumot topilmadi'}</p>
      </div>
    );
  }

  const serviceItems = currentService.service_items || [];

  // Tab change handler
  const handleTabChange = (index) => {
    setActiveTab(index);
    setOpenAccordionIndex(null);
  };

  // Accordion toggle handler
  const handleAccordionToggle = (index) => {
    setOpenAccordionIndex(prev => prev === index ? null : index);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 md:py-8">
      {/* Service Tabs */}
      <div className="flex flex-wrap gap-4 md:gap-8 mb-8 md:mb-12">
        {services.map((service, index) => (
          <button
            key={service.id}
            className={`border-b-2 font-medium cursor-pointer pb-2 transition-colors duration-200 ${activeTab === index
              ? "border-black text-black"
              : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            onClick={() => handleTabChange(index)}
          >
            {getLocalizedText(service) || `Xizmat ${index + 1}`}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
        <div className="flex flex-col">
          <h1 className="text-2xl md:text-4xl lg:text-5xl mb-4 font-bold">
            {getLocalizedText(currentService)}
          </h1>

          <p className="text-base md:text-lg mb-6 md:mb-8 text-gray-700">
            {getLocalizedText(currentService, 'description') ||
              t('no_description') ||
              'Tavsif mavjud emas'}
          </p>

          {serviceItems.length > 0 ? (
            <div className="space-y-2">
              {serviceItems.map((item, itemIndex) => {
                const details = item.service_details?.map(detail =>
                  getLocalizedText(detail)
                ).filter(Boolean) || [];

                return (
                  <Accordion
                    key={item.id}
                    title={getLocalizedText(item) || `Bo'lim ${itemIndex + 1}`}
                    children={details}
                    isOpen={openAccordionIndex === itemIndex}
                    onClick={() => handleAccordionToggle(itemIndex)}
                  />
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center py-12 bg-gray-50 rounded-lg">
              <div className="text-center">
                <svg className="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p className="text-gray-500">
                  {t('no_service_items') || 'Xizmat elementlari mavjud emas'}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
            <Image
              width={300}
              height={300}
              src="/services.png"
              alt={getLocalizedText(currentService)}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='16' text-anchor='middle' fill='%239ca3af'%3EImage%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>


        </div>
      </div>
    </div>
  );
}