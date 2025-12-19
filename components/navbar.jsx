'use client'
import '../i18n'
import React, { useEffect, useRef, useState, Suspense } from "react";
import { IoIosArrowDown, IoIosMenu } from "react-icons/io";
import { FaInstagram, FaPlus, FaYoutube } from "react-icons/fa";
import { RiTelegram2Fill } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineClose } from "react-icons/ai";
import Button from "@/ui/button";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { IoLogoTiktok, IoLogoWhatsapp } from 'react-icons/io5';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

// NavbarContent komponenti - useSearchParams dan foydalanmaydigan qism
function NavbarContent() {
  const [showButtons, setShowButtons] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const containerRef = useRef(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);

  const { t, i18n } = useTranslation();
  const languages = ["UZ", "RU"];

  const pathname = usePathname();

  useEffect(() => {
    setShowButtons(false);
    setShowMenu(false);
    setLangOpen(false);
    setMobileLangOpen(false);
  }, [pathname]); // Faqat pathname o'zgarganda

  useEffect(() => {
    if (showMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showMenu]);

  const handleClickButtons = () => {
    setShowButtons(!showButtons);
  };

  const handleClickMenu = () => {
    setShowMenu(!showMenu);
  };

  const handleModalOpen = () => {
    setModalOpen(true);
    setShowButtons(false);
    setShowMenu(false);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng.toLowerCase());
    setLangOpen(false);
    setMobileLangOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowButtons(false);
        setLangOpen(false);
        setMobileLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ESC tugmasi bosilganda menyularni yopish
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        setShowButtons(false);
        setShowMenu(false);
        setLangOpen(false);
        setMobileLangOpen(false);
        setModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscKey);

    return () => {
      window.removeEventListener('keydown', handleEscKey);
    };
  }, []);

  return (
    <div className="max-w-[1920px] mx-auto px-22 h-22 flex justify-between items-center relative max-md:px-4 max-md:h-[50px] max-md:border-b max-md:border-[#f3f3f3]">

      <ul className="flex gap-5 max-md:hidden">
        <li><Link href="/" className="hover:text-gray-600 transition-colors">{t('Welcome to React')}</Link></li>
        <li><Link href="/projects" className="hover:text-gray-600 transition-colors">{t('Projects')}</Link></li>
        <li><Link href="/services" className="hover:text-gray-600 transition-colors">{t('Services')}</Link></li>
        <li><Link className='text-nowrap hover:text-gray-600 transition-colors' href="/about">{t('About Us')}</Link></li>
        <li><Link href="/contacts" className="hover:text-gray-600 transition-colors">{t('Contacts')}</Link></li>
        <li><Link href="/gallery" className="hover:text-gray-600 transition-colors">{t('Gallery')}</Link></li>
      </ul>

      <div className="md:hidden max-md:flex max-md:gap-2 relative" ref={containerRef}>
        <motion.button
          className="flex items-center justify-between gap-2 px-4 py-1 bg-[#F3ECE2] text-[#2B2B2B] font-semibold rounded-full shadow-md border border-[#E6DED4]"
          onClick={() => setMobileLangOpen(!mobileLangOpen)}
        >
          {i18n.language.toUpperCase()}
          <motion.span animate={{ rotate: mobileLangOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="text-sm">
            <IoIosArrowDown />
          </motion.span>
        </motion.button>

        <AnimatePresence>
          {mobileLangOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute top-full left-0 mt-2 w-24 bg-white rounded-2xl shadow-lg border border-[#E6DED4] overflow-hidden z-50"
            >
              <ul className="flex flex-col">
                {languages.map((lng) => (
                  <motion.li key={lng} whileHover={{ x: 10, backgroundColor: "#F3ECE2" }} className="cursor-pointer">
                    <button
                      className="w-full px-4 py-2 text-[#2B2B2B] font-medium text-left transition-colors duration-200"
                      onClick={() => changeLanguage(lng)}
                    >
                      {lng}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-center">
        <Image
          src="/logo.png"
          alt="Berluc Logo"
          className="h-14 max-md:h-8 w-auto"
          height={56}
          width={160}
          priority
        />
      </div>

      <div className="flex justify-end max-md:hidden items-center gap-[12px]">
        <div className="relative inline-block font-sans" ref={containerRef} onMouseEnter={() => setLangOpen(true)} onMouseLeave={() => setLangOpen(false)}>
          <motion.button
            className="flex items-center justify-between gap-2 px-6 py-2 bg-[#F3ECE2] text-[#2B2B2B] font-semibold rounded-full shadow-md hover:shadow-xl border border-[#E6DED4] transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {i18n.language.toUpperCase()}
            <motion.span animate={{ rotate: langOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="text-sm">
              <IoIosArrowDown />
            </motion.span>
          </motion.button>

          <AnimatePresence>
            {langOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute top-full left-0 mt-2 w-28 bg-white rounded-2xl shadow-lg border border-[#E6DED4] overflow-hidden z-50"
              >
                <ul className="flex flex-col">
                  {languages.map((lng) => (
                    <motion.li key={lng} whileHover={{ x: 10, backgroundColor: "#F3ECE2" }} className="cursor-pointer">
                      <button className="w-full px-4 py-2 text-[#2B2B2B] font-medium text-left transition-colors duration-200" onClick={() => changeLanguage(lng)}>
                        {lng}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Button width="180px" text={t('Write to us')} onClick={handleClickButtons} />
      </div>

      <div className="md:hidden flex justify-end text-2xl">
        {!showMenu ? (
          <IoIosMenu onClick={handleClickMenu} className="cursor-pointer" />
        ) : (
          <AiOutlineClose onClick={handleClickMenu} className="cursor-pointer" />
        )}
      </div>

      <AnimatePresence>
        {showMenu && (
          <motion.div
            className="px-6 py-8 flex flex-col gap-1 absolute right-0 w-full bg-white top-[50px] z-[999] shadow-lg"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="flex flex-col space-y-7">
              <li>
                <Link href="/" onClick={() => setShowMenu(false)} className="block hover:text-gray-600 transition-colors text-lg">
                  {t('Welcome to React')}
                </Link>
              </li>
              <li>
                <Link href="/projects" onClick={() => setShowMenu(false)} className="block hover:text-gray-600 transition-colors text-lg">
                  {t('Projects')}
                </Link>
              </li>
              <li>
                <Link href="/services" onClick={() => setShowMenu(false)} className="block hover:text-gray-600 transition-colors text-lg">
                  {t('Services')}
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={() => setShowMenu(false)} className="block hover:text-gray-600 transition-colors text-lg">
                  {t('About Us')}
                </Link>
              </li>
              <li>
                <Link href="/contacts" onClick={() => setShowMenu(false)} className="block hover:text-gray-600 transition-colors text-lg">
                  {t('Contacts')}
                </Link>
              </li>
              <li>
                <Link href="/gallery" onClick={() => setShowMenu(false)} className="block hover:text-gray-600 transition-colors text-lg">
                  {t('Gallery')}
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showButtons && (
          <motion.div
            className="mt-4 flex flex-col gap-1 absolute right-5 top-[60px] z-50"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div transition={{ type: "spring", stiffness: 300 }}>
              <a target='_blank' rel="noopener noreferrer" href="https://t.me/mebelberluc">
                <Button width="300px" icon={<RiTelegram2Fill className="text-lg" />} text={t('Telegram')} />
              </a>
            </motion.div>

            <motion.div transition={{ type: "spring", stiffness: 300 }}>
              <a target='_blank' rel="noopener noreferrer" href="https://instagram.com/_berluc_">
                <Button width="300px" icon={<FaInstagram className="text-lg" />} text={t('Instagram')} />
              </a>
            </motion.div>

            <motion.div transition={{ type: "spring", stiffness: 300 }}>
              <a target='_blank' rel="noopener noreferrer" href="https://www.tiktok.com/@berluc.uzb">
                <Button width="300px" icon={<IoLogoTiktok className="text-lg" />} text={t('TikTok')} />
              </a>
            </motion.div>
            <motion.div transition={{ type: "spring", stiffness: 300 }}>
              <a target='_blank' rel="noopener noreferrer" href="https://www.youtube.com/@BERLUCMEBEL">
                <Button width="300px" icon={<FaYoutube className="text-lg" />} text={t('Youtube')} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="max-w-[744px] mx-auto bg-white max-md:px-4 p-8 rounded-xl">
              <h2 className="text-[60px] mb-4 max-md:text-2xl max-md:text-center max-md:font-semibold text-center">{t('Send Request')}</h2>
              <p className="text-2xl mb-4 text-center max-md:text-[16px]">Заполните форму и мы свяжемся с вами</p>
              <input type="text" placeholder="Имя" className="text-[#989898] py-2 px-0.5 w-full border-b-1 border-black mb-6" />
              <input type="text" placeholder="Номер телефона" className="text-[#989898] py-2 px-0.5 w-full border-b-1 border-black mb-8" />
              <Button text={t('Send Request')} />
              <div className="flex mt-6 gap-4 md:items-center max-md:gap-2">
                <input type="checkbox" name="check" id="check" className="w-6 h-6 accent-[#989898]" />
                <label htmlFor="check" className="cursor-pointer max-md:text-sm">
                  Нажимая на кнопку, вы даете согласие на обработку персональных данных и соглашаетесь с&nbsp;
                  <Link href="/privacy-policy" className="font-medium">политикой конфиденциальности</Link>
                </label>
              </div>
            </div>

            <button onClick={handleModalClose} className="absolute top-8 right-8 text-black text-3xl z-50 max-md:text-xl max-md:top-4 max-md:right-4 bg-white rounded-full p-2 hover:bg-gray-100">
              <AiOutlineClose />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Asosiy komponent Suspense bilan
export default function Navbar() {
  return (
    <Suspense fallback={
      <div className="max-w-[1920px] mx-auto px-22 h-22 flex justify-between items-center relative max-md:px-4 max-md:h-[50px] max-md:border-b max-md:border-[#f3f3f3]">
        <div className="flex-1"></div>
        <div className="flex justify-center">
          <Image
            src="/logo.png"
            alt="Berluc Logo"
            className="h-14 max-md:h-8 w-auto"
            height={56}
            width={160}
            priority
          />
        </div>
        <div className="flex-1"></div>
      </div>
    }>
      <NavbarContent />
    </Suspense>
  );
}