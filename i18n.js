"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// JSON fayllarni import qilish — to'g'ri fayl yo'llari
import ru from "./public/Localization/ru/global.json";
import uz from "./public/Localization/uz/global.json";

const resources = {
  ru: { translation: ru },
  uz: { translation: uz },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "uz", // asosiy (default) til — ruscha
    fallbackLng: "uz", // fallback — o'zbekcha
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
