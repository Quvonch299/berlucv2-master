'use client';

import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaTelegramPlane,
  FaYoutube,
  FaArrowUp
} from "react-icons/fa";

import { MdOutlineEmail } from "react-icons/md";
import { IoLogoInstagram, IoLogoTiktok } from "react-icons/io5";
import Image from "next/image";

export default function Footer() {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-white border-t border-gray-200 py-12 px-6 max-w-[1920px] mx-auto md:px-12 lg:px-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        <div className="flex flex-col justify-start">
          <div className="mb-8">
            <Image
              src="/logo.png"
              alt="Berluc Mebel Logo"
              height={56}
              width={120}
              className="h-12 lg:h-16 w-auto object-contain mx-auto md:mx-0"
            />
          </div>


          {/* Address – logo ostida, chiroyli joylashgan */}
          <div className="mt-4 md:mt-6">
            <div className="flex items-center gap-2 mb-2">
              <FaMapMarkerAlt className="text-gray-700" />
              <h3 className="font-semibold text-lg">{t("Tashkent")}</h3>
            </div>
            <p className="text-gray-600 text-sm pl-6 leading-relaxed">
              {t('manzill')}
            </p>
          </div>
        </div>

        {/* CONTACT */}
        <div className="flex flex-col justify-start">
          <div className="flex items-center gap-2 mb-2">
            <FaPhoneAlt className="text-gray-700" />
            <h3 className="font-semibold text-lg">{t("Contact")}</h3>
          </div>
          <a href="tel:+998770759999" className="block pl-6 hover:text-blue-600 transition">
            +998 77 075-99-99
          </a>
          <a href="tel:+998935191999" className="block pl-6 hover:text-blue-600 transition">
            +998 93 519-19-99
          </a>
        </div>

        {/* EMAIL + SOCIAL */}
        <div className="flex flex-col justify-start">
          <div className="flex items-center gap-2 mb-2">
            <MdOutlineEmail className="text-gray-700" />
            <h3 className="font-semibold text-lg">{t("Email")}</h3>
          </div>

          <a
            href="mailto:berlucuzb@gmail.com"
            className="block pl-6 mb-6 hover:text-blue-600 transition text-sm"
          >
            berlucuzb@gmail.com
          </a>

          <div className="flex gap-5 pl-6 text-2xl">
            <motion.a
              whileHover={{ scale: 1.3 }}
              href="https://t.me/mebelberluc"
              target="_blank"
              className="text-blue-500 hover:text-blue-600 transition"
            >
              <FaTelegramPlane />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.3 }}
              href="https://instagram.com/_berluc_"
              target="_blank"
              className="text-pink-500 hover:text-pink-600 transition"
            >
              <IoLogoInstagram />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.3 }}
              href="https://www.tiktok.com/@berluc.uzb"
              target="_blank"
              className="text-black hover:text-gray-800 transition"
            >
              <IoLogoTiktok />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.3 }}
              href="https://www.youtube.com/@BERLUCMEBEL"
              target="_blank"
              className="text-red-600 hover:text-red-700 transition"
            >
              <FaYoutube />
            </motion.a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="mt-12 text-center text-gray-500 text-sm border-t border-gray-200 pt-8">
        © Berluc {new Date().getFullYear()} | {t("All rights reserved")}
      </div>

      {/* 🔼 SCROLL TO TOP */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ y: -5, scale: 1.1 }}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-xl hover:bg-black transition"
      >
        <FaArrowUp />
      </motion.button>
    </footer>
  );
}