import BreadcrumbNav from "@/components/BreadcrumbNav";
import Forma from "@/components/forma";
import PageTitle from "@/components/PageTitle";
import ServicesContent from "@/components/Services/servicesContent";
export const metadata = {
  title: "Услуги | Дизайн студия",
  description:
    "Мы предлагаем полный спектр услуг по дизайну интерьера: от концепции до реализации. Профессиональный подход, современные решения и индивидуальный стиль.",
  keywords: [
    "услуги",
    "дизайн интерьера",
    "ремонт",
    "архитектурное проектирование",
    "студия дизайна",
    "дизайнер"
  ],
  openGraph: {
    title: "Услуги | Дизайн студия",
    description:
      "Узнайте обо всех услугах нашей дизайн студии — проектирование, визуализации, ремонт и авторский надзор.",
    url: "https://your-site.com/services",
  },
}
export default function Services() {
  return (
    <>
      <BreadcrumbNav
        items={[{ label: "Главная", path: "/" }, { label: "Услуги" }]}
      />
      <PageTitle title="Services_title" mb="mb-10" />
      <ServicesContent />
      <Forma />
    </>
  );
}
