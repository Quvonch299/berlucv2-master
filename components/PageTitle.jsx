'use client'
import React from "react";
import { useTranslation } from "react-i18next";

export default function PageTitle({ title, subtitle, mb = "mb-18", translate = true }) {
  const { t } = useTranslation();
  
  const displayTitle = translate ? t(title) : title;
  const displaySubtitle = translate && subtitle ? t(subtitle) : subtitle;
  
  return (
    <div
      className={`px-22 max-md:px-4 ${subtitle ? "flex md:justify-between md:items-end max-md:flex-col " : ""
        } ${mb} max-md:mb-10`}
    >
      <h2 className="text-[60px] max-md:text-[36px]">{displayTitle}</h2>
      {displaySubtitle && <p className="mb-4">{displaySubtitle}</p>}
    </div>
  );
}
