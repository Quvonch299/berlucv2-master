'use client'

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useApiStore } from "@/store/useApiStore";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import PageTitle from "@/components/PageTitle";
import Forma2 from "@/components/forma2";
import { useTranslation } from "react-i18next";
import Loader from "@/components/Loader";
import GalleryDetailContent from "@/components/GaleryDetails/galeryDetailsContent";
import Forma from "@/components/forma";

export default function GaleryDetailsPage() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'uz';
  const params = useParams();
  const id = params?.id;
  const { data, loading, error, getData } = useApiStore();
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    if (id && !hasFetched) {
      getData(`gallery/${id}/`);
      setHasFetched(true);
    }
  }, [id, hasFetched]);

  useEffect(() => {
    return () => {
      setHasFetched(false);
    };
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <p className="text-red-600 font-medium mb-2">
            {t('error_occurred') || 'Xatolik yuz berdi'}
          </p>
          <p className="text-gray-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-600">{t('no_data') || 'Ma\'lumot topilmadi'}</p>
      </div>
    );
  }

  // Tilga mos title ni olish funksiyasi
  const getLocalizedTitle = () => {
    const translations = data.translations || {};

    // 1. Avval joriy tilni tekshirish
    if (translations[currentLang]?.name) {
      return translations[currentLang].name;
    }

    // 2. Agar joriy til yo'q bo'lsa, rus tilini
    if (translations.ru?.name) {
      return translations.ru.name;
    }

    // 3. Agar rus ham yo'q bo'lsa, o'zbek tilini
    if (translations.uz?.name) {
      return translations.uz.name;
    }

    // 4. Agar hech qanday tarjima bo'lmasa
    return data.name || t('gallery') || "Galereya";
  };

  const title = getLocalizedTitle();

  return (
    <>
      <BreadcrumbNav
        items={[
          { label: t('Welcome to React') || 'Bosh sahifa', path: "/" },
          { label: t('gallery') || 'Galereya', path: "/gallery" },
          { label: title },
        ]}
      />
      {/* <PageTitle title={title} /> */}
      <GalleryDetailContent data={data} />
      <Forma />
    </>
  );
}