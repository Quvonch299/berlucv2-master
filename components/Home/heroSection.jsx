'use client'
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const HeroSection = () => {
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const textRef = useRef(null);

  const isTitleInView = useInView(titleRef, { once: true, amount: 0.3 });
  const isContentInView = useInView(contentRef, { once: true, amount: 0.3 });
  const isTextInView = useInView(textRef, { once: true, amount: 0.3 });

  return (
    <section className="w-full max-w-[1920px] mx-auto relative overflow-hidden">
      {/* Main Title */}
      <div ref={titleRef}>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="text-[32px] md:text-[60px] leading-[120%] px-5 md:px-0 max-w-[992px] mx-auto text-center relative z-20 mb-8 md:mb-16"
        >
          BERLUC FURNITURE HOME
        </motion.h1>
      </div>

      {/* Main Content Section */}
      <div className="relative w-full">
        {/* Background Image Container */}
        <div className="relative w-full h-[500px] md:h-[800px] overflow-hidden">
          <Image
            src="/bgsec11.jpg"
            alt="Interior Design"
            fill
            priority
            unoptimized
            className="object-cover"
            sizes="100vw"
          />

          {/* Overlays */}
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent md:bg-gradient-to-l md:from-black/70 md:via-black/40 md:to-transparent" />
        </div>

        {/* Text Content - Overlay on image */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Empty space on left for desktop */}
              <div className="hidden md:block"></div>

              {/* Text content on right */}
              <div ref={contentRef}>
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={isContentInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full"
                >
                  <div ref={textRef} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-10 border border-white/20 shadow-2xl max-w-[600px] md:max-w-none mx-auto md:mx-0">
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={isTextInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="text-white text-[14px] md:text-[18px] leading-relaxed"
                    >
                      Berluc mebel kompaniyasi — bu sifat, aniqlik va tafsilotlarga alohida
                      e'tibor asosida faoliyat yurituvchi premium mebel kompaniyasi. Biz
                      mebel interyerning shunchaki bir qismi emas, balki makon xarakterini
                      belgilovchi muhim element deb hisoblaymiz.
                      <br /><br />
                      Kompaniyamiz uy-joy va tijorat obyektlari uchun individual mebel
                      yechimlarini loyihalash va ishlab chiqarishga ixtisoslashgan. Har bir
                      loyiha makon arxitekturasi, mijozning turmush tarzi hamda estetik didi
                      asosida puxta rejalashtiriladi.
                      <br className="max-md:hidden" /><br className="max-md:hidden" />
                      <span className="max-md:hidden">
                        Bizning asosiy maqsadimiz — mijoz g'oyalarini uzoq xizmat qiladigan,
                        funksional va estetik jihatdan mukammal mebel yechimlariga
                        aylantirish. Ishlab chiqarishda zamonaviy texnologiyalar va premium
                        sifatdagi materiallardan foydalanib, har bir mahsulotning
                        mustahkamligi va nafisligini ta'minlaymiz.
                      </span>
                      <br className="max-md:hidden" /><br className="max-md:hidden" />
                      <span className="max-md:hidden">

                        Har bir loyiha — bu professional yondashuv, mas'uliyat va
                        mukammallikka intilish natijasidir. Biz yashash va ishlash makoni
                        insonning shaxsiyati, didi va qulaylikka bo'lgan talabini aks ettirishi
                        kerak, deb ishonamiz.
                      </span>
                    </motion.p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;