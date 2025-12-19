'use client'
import Link from "next/link";
import React from "react";
import { useTranslation } from "react-i18next";

export default function BreadcrumbNav({ items }) {
  const { t, i18n } = useTranslation();
  return (
    <div className="mt-18 mb-8 max-w-[1920px] mx-auto gap-x-2 items-center flex px-22 max-md:px-4 max-md:gap-x-1 max-md:my-10">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {item.path ? (
            <Link
              href={item.path}
              className="text-lg max-md:text-[16px] text-[#989898]"
            >
              {item.label == 'Главная' ? t('Welcome to React') : item.label}
            </Link>
          ) : (
            <p className="text-lg max-md:text-[16px]">
              {
                item.label == 'Услуги'
                  ? t('Services')
                  : item.label == 'Контакты' ? t('Contacts')
                    : item.label == 'Галерея' ? t('Gallery')
                      : item.label == 'Проекты' ? t('Projects') : item.label
              }
            </p>
          )}
          {index < items.length - 1 && <div>/</div>}
        </React.Fragment>
      ))}
    </div>
  );
}
