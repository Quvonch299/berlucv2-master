'use client';

import React from "react";
import { useTranslation } from "react-i18next";
import Button from "../../ui/button";
import {
  FaTelegramPlane,
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { motion } from "framer-motion";

export default function ContactContent() {
  const { t } = useTranslation();
  return (
    <div className="max-w-[1920px] mx-auto px-6 md:py-12 md:px-12 lg:px-20">
      <div className="grid grid-cols-4 max-md:flex max-sm:flex-col ">
        <div className="flex flex-col col-span-1 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FaMapMarkerAlt />
              <h2 className="font-semibold text-xl md:text-2xl">{t('Moscow')}</h2>
            </div>
            <p className="text-gray-600 pl-6 text-sm md:text-base">
              {t('manzill')}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FaPhoneAlt />
              <h2 className="font-semibold text-xl md:text-2xl">{t('Phone')}</h2>
            </div>
            <a
              href="tel:+998935191999"
              className="pl-6 text-lg md:text-xl font-medium hover:text-green-700 transition"
            >
              +998 93 519-19-99
            </a>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MdOutlineEmail />
              <h2 className="font-semibold text-xl md:text-2xl">{t('Email')}</h2>
            </div>
            <a
              href="mailto:berlucuzb@gmail.com"
              className="pl-6 block mb-4 text-sm md:text-base hover:text-red-600 transition"
            >
              berlucuzb@gmail.com
            </a>
            <p className="mb-3 font-medium">{t('Social networks')}</p>
            <div className="flex gap-6 pl-6 text-2xl">
              <motion.a
                whileHover={{ scale: 1.3, rotate: 10, color: "#229ED9" }}
                transition={{ type: "spring", stiffness: 300 }}
                href="https://t.me/mebelberluc"
                target="_blank"
                className="text-[#0088cc]"
              >
                <FaTelegramPlane />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.3, rotate: -10, color: "#C13584" }}
                transition={{ type: "spring", stiffness: 300 }}
                href="https://instagram.com/_berluc_"
                target="_blank"
                className="text-[#E1306C]"
              >
                <FaInstagram />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.3, rotate: 5, color: "#FF0000" }}
                transition={{ type: "spring", stiffness: 300 }}
                href="https://www.youtube.com/@BERLUCMEBEL"
                target="_blank"
                className="text-[#FF0000]"
              >
                <FaYoutube />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.3, rotate: -5, color: "#69C9D0" }}
                transition={{ type: "spring", stiffness: 300 }}
                href="https://tiktok.com/@mebelberluc"
                target="_blank"
                className="text-[#69C9D0]"
              >
                <FaTiktok />
              </motion.a>
            </div>
          </div>
        </div>
        <div className="col-span-3 h-[400px]  rounded-xl overflow-hidden max-md:h-55 max-md:my-5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.17392090788!2d69.17333585846929!3d41.37345593902485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b9a3b1b0001%3A0x1234567890abcdef!2sK.%20Abdunabiyeva%2010-tor%20ko%27chasi%2C%20107%2C%20Toshkent%2C%20O%27zbekiston!5e0!3m2!1suz!2suz!4v1765894412860!5m2!1suz!2suz"
            className="w-full h-full"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </div>
  );
}