'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import { motion } from 'framer-motion'
import Image from 'next/image'

import 'swiper/css'
import 'swiper/css/effect-fade'

const slides = [
  '/1111.jpg',
  '/slider11.jpg',
  '/slider22.jpg',
  '/slider33.jpg',
  '/slider44.jpg',
  '/slider55.jpg',
  '/slider66.jpg',
]

export default function HeaderSlider() {
  return (
    <Swiper
      modules={[Autoplay, EffectFade]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      speed={3000}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      className="!h-[calc(100vh-88px)]"
    >
      {slides.map((src, i) => (
        <SwiperSlide key={i}>
          <motion.div
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 3,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="relative w-full h-full"
          >
            <Image
              src={src}
              alt="furniture"
              fill
              priority={i === 0}
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
