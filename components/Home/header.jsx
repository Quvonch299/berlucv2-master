'use client'
import React from "react";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { t } = useTranslation();

  return (
    <div className="relative h-[calc(100vh_-_88px)] flex flex-col">
      <div
        className="absolute inset-0 block  "
        style={{
          backgroundImage: "url('/herodark.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* CONTENT */}
      <div className="  relative z-10 flex flex-col items-center justify-center grow px-6 md:px-12">
        {/* Title */}
        <h1 className="text-white text-[80px] md:text-[120px] leading-none tracking-tight text-center">
          {t('Berluc')}
        </h1>

        {/* Subtitle */}
        <p className="text-white text-2xl md:text-2xl mt-2 text-center max-w-[90%] md:max-w-[800px]">
          {t('TransformBerluc')}
        </p>

        {/* Extra text (kompyuter va mobil alohida bo‘lishi mumkin) */}
        <p className="text-white text-center text-sm md:text-2xl mt-4 max-w-[340px]">
          Студия дизайна интерьера в Москве
        </p>
      </div>
    </div>
  );
}
