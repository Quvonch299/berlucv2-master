import AboutText from '@/components/AboutText'
import Forma from '@/components/forma'
import Content from '@/components/Home/content'
import Header from '@/components/Home/header'
import HeaderSlider from '@/components/Home/header-slider'
import HeroSection from '@/components/Home/heroSection'
import React from 'react'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: "Berluc — Дизайн студия | Интерьерный дизайн",
  description:
    "Berluc — студия дизайна интерьеров. Мы создаём стильные, функциональные проекты: от концепции до реализации.",
  keywords: ["дизайн", "интерьер", "архитектура", "дизайнер", "Berluc", "проект"],

  openGraph: {
    title: "Berluc — Дизайн студия | Интерьерный дизайн",
    description:
      "Полный цикл дизайна интерьера: проектирование, визуализация и реализация под ключ.",
    url: "https://imagedelivery.net/bX58rfeVYEtYiwDO119waQ/b46a1579-d4f2-4643-111b-100830577100/public?width=2048,format=webp",

  },
}

export default function Home() {
  return (
    <div>
      {/* <Header /> */}
      <HeaderSlider />
      <Content />
      <HeroSection />
      {/* <AboutText/> */}
      <Forma />
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
    </div>
  )
}
