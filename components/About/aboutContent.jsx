'use client';

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Target,
  Users,
  Award,
  Phone,
  Clock,
  Shield,
  Heart,
  Star,
  Calendar,
  MapPin,
  CheckCircle,
  Factory,
  Handshake,
  UserCog
} from "lucide-react";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import BreadcrumbNav from "../BreadcrumbNav";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.7, ease: "easeOut" },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const AccordionItem = ({ title, icon: Icon, children, isOpen, onClick }) => {
  return (
    <motion.div
      className="border border-gray-300 rounded-xl overflow-hidden mb-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
      whileHover={{ scale: 1.005 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <button
        onClick={onClick}
        className="w-full p-4 md:p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
      >
        <div className="flex items-center gap-3 md:gap-4">
          <div className="p-2 md:p-3 rounded-xl bg-gray-100">
            <Icon className="text-[#111827]" />
          </div>
          <span className="text-lg md:text-xl font-semibold text-gray-900">{title}</span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="text-gray-500" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-4 md:p-6 pt-0 border-t border-gray-200">
              <div className="pl-0 md:pl-16 pr-0 md:pr-4 pb-4">
                {children}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FeatureCard = ({ icon: Icon, title, description }) => (
  <motion.div
    className="group bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border border-gray-300 hover:shadow-lg transition-all duration-300"
    whileHover={{ y: -5 }}
    whileTap={{ scale: 0.98 }}
  >
    <div className="inline-flex p-2 md:p-3 rounded-xl bg-gray-100 mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
      <Icon className="text-[#111827]" />
    </div>
    <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm md:text-base text-gray-700">{description}</p>
  </motion.div>
);

export default function AboutContent() {
  const { t } = useTranslation();
  const [openSections, setOpenSections] = useState({
    company: true,
    founder: false,
    capabilities: false,
    whyUs: false,
    contact: false
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <>
      <BreadcrumbNav
        items={[{ label: t('Welcome to React'), path: "/" }, { label: t('About Us') }]}
      />
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-24">
        {/* Header Section */}
        <motion.div
          className="text-center mb-8 md:mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 mb-3 md:mb-4 px-3 md:px-4 py-1 md:py-2 bg-gray-100 rounded-full">
            <Star className="text-[#111827]" />
            <span className="text-xs md:text-sm font-medium text-gray-900">{t("about.since")}</span>
          </div>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            {t("about.title")}
          </h1>
          <p className="text-base md:text-xl text-gray-700 max-w-3xl mx-auto px-2 md:px-0">
            <span className="font-bold text-gray-900">BERLUC</span> — {t("about.subtitle")}
          </p>
        </motion.div>

        {/* Main Content with Image */}
        <motion.div
          className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-20"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Image Section - Mobile first */}
          <div className="relative w-full order-1 md:order-1">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl"
            >
              <Image
                src="/bgsec11.jpg"
                alt="Interior Design"
                width={600}
                height={400}
                className="w-full h-[280px] md:h-[480px] object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/20" />

              {/* Floating Stats - Mobile optimized */}
              <motion.div
                className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-white/90 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4 shadow-lg"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="grid grid-cols-3 gap-2 md:gap-4">
                  <div className="text-center">
                    <div className="text-lg md:text-2xl font-bold text-gray-900">15+</div>
                    <div className="text-xs md:text-sm text-gray-700">{t('about.experience')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg md:text-2xl font-bold text-gray-900">5000+</div>
                    <div className="text-xs md:text-sm text-gray-700">{t('about.projects')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg md:text-2xl font-bold text-gray-900">98%</div>
                    <div className="text-xs md:text-sm text-gray-700">{t('about.satisfaction')}</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Text Content */}
          <div className="space-y-4 md:space-y-6 order-2 md:order-2">
            <div className="flex items-center gap-2 mb-3 md:mb-4">
              <div className="w-8 md:w-12 h-1 bg-gray-900 rounded-full" />
              <span className="text-sm md:text-base text-gray-900 font-semibold">{t('about.historyLabel')}</span>
            </div>

            <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
              {t('about.historyTitle')}
            </h2>

            <p className="text-sm md:text-lg text-gray-700 leading-relaxed md:leading-relaxed">
              {t('about.historyText')}
            </p>

            {/* Feature Cards - Stack on mobile, grid on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mt-6 md:mt-8">
              <FeatureCard
                icon={Target}
                title={t('about.missionTitle')}
                description={t('about.missionText')}
              />
              <FeatureCard
                icon={Heart}
                title={t('about.valuesTitle')}
                description={t('about.valuesText')}
              />
            </div>
          </div>
        </motion.div>

        {/* Accordion Sections */}
        <motion.div
          className="max-w-4xl mx-auto space-y-4 md:space-y-6"
          variants={fadeIn}
          initial="initial"
          whileInView="whileInView"
          viewport={fadeIn.viewport}
        >
          {/* Founder Accordion */}
          <AccordionItem
            title={t('about.accordion.founder.title')}
            icon={UserCog}
            isOpen={openSections.founder}
            onClick={() => toggleSection('founder')}
          >
            <div className="space-y-4 md:space-y-6">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="flex-shrink-0 mx-auto sm:mx-0">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-100 rounded-full flex items-center justify-center">
                    <UserCog className="text-[#111827]" />
                  </div>
                </div>
                <div className="text-center sm:text-left">
                  <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                    {t('about.accordion.founder.name')}
                  </h4>
                  <p className="text-sm md:text-base text-gray-700 mb-3">
                    {t('about.accordion.founder.description')}
                  </p>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                    {t('about.accordion.founder.tags', { returnObjects: true }).map((tag, idx) => (
                      <span key={idx} className="px-2 md:px-3 py-1 bg-gray-100 text-gray-900 rounded-full text-xs md:text-sm font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mt-4 md:mt-6">
                {t('about.accordion.founder.points', { returnObjects: true }).map((point, index) => (
                  <div key={index} className="flex items-start md:items-center gap-3 p-3 hover:bg-gray-50 rounded-lg">
                    <CheckCircle className="text-[#111827]" className="mt-0.5 md:mt-0" />
                    <span className="text-sm md:text-base text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </AccordionItem>

          {/* Capabilities Accordion */}
          <AccordionItem
            title={t('about.accordion.capabilities.title')}
            icon={Factory}
            isOpen={openSections.capabilities}
            onClick={() => toggleSection('capabilities')}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {t('about.accordion.capabilities.items', { returnObjects: true }).map((text, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <span className="text-2xl">🛋️</span>
                  <span className="text-sm md:text-base text-gray-900">{text}</span>
                </motion.div>
              ))}
            </div>
          </AccordionItem>

          {/* Why Us Accordion */}
          <AccordionItem
            title={t('about.accordion.whyUs.title')}
            icon={Award}
            isOpen={openSections.whyUs}
            onClick={() => toggleSection('whyUs')}
          >
            <div className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {t('about.accordion.whyUs.items', { returnObjects: true }).map((text, index) => (
                  <div key={index} className="p-3 md:p-4 bg-white border border-gray-300 rounded-xl hover:shadow-md transition-all">
                    <div className="inline-flex p-2 rounded-lg bg-gray-100 mb-2 md:mb-3">
                      <Award className="text-[#111827]" />
                    </div>
                    <span className="text-sm md:text-base font-medium text-gray-900">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </AccordionItem>

          {/* Contact Accordion */}
          <AccordionItem
            title={t('about.accordion.contact.title')}
            icon={Phone}
            isOpen={openSections.contact}
            onClick={() => toggleSection('contact')}
          >
            <div className="space-y-4 md:space-y-6">
              <p className="text-sm md:text-lg text-gray-700">
                {t('about.accordion.contact.text')}
              </p>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="p-4 md:p-6 bg-gray-100 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">{t('about.accordion.contact.contactInfo')}</h4>
                  <div className="space-y-2 md:space-y-3">
                    <div className="flex items-center gap-2 md:gap-3">
                      <Phone className="text-[#111827]" />
                      <span className="text-sm md:text-base text-gray-900"> +998 93 519-19-99</span>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3">
                      <MapPin className="text-[#111827]" />
                      <span className="text-sm md:text-base text-gray-900">{t('about.accordion.contact.city')}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 md:p-6 bg-gray-100 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">{t('about.accordion.contact.workTime')}</h4>
                  <div className="space-y-1 md:space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm md:text-base text-gray-700">{t('about.accordion.contact.days.weekday')}:</span>
                      <span className="text-sm md:text-base font-medium text-gray-900">9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm md:text-base text-gray-700">{t('about.accordion.contact.days.saturday')}:</span>
                      <span className="text-sm md:text-base font-medium text-gray-900">10:00 - 16:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm md:text-base text-gray-700">{t('about.accordion.contact.days.sunday')}:</span>
                      <span className="text-sm md:text-base font-medium text-gray-900">{t('about.accordion.contact.days.holiday')}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </AccordionItem>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-12 md:mt-20 text-center bg-gray-900 rounded-xl md:rounded-3xl p-6 md:p-10 text-white"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl md:text-3xl font-bold mb-3 md:mb-4">
            {t('about.cta.title')}
          </h3>
          <p className="text-sm md:text-base text-gray-300 mb-6 md:mb-8 max-w-2xl mx-auto px-2 md:px-0">
            {t('about.cta.text')}
          </p>

          <motion.a
            href="tel:+998935191999"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <button className="px-6 md:px-10 py-3 md:py-4 bg-white text-gray-900 font-semibold rounded-lg md:rounded-xl hover:bg-gray-200 transition text-sm md:text-base">
              {t('about.cta.button')}
            </button>
          </motion.a>
        </motion.div>
      </section>
    </>
  );
}