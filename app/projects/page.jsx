import BreadcrumbNav from "@/components/BreadcrumbNav";
import Forma from "@/components/forma";
import PageTitle from "@/components/PageTitle";
import ProductContent from "@/components/Product/productContent";
export const metadata = {
  title: "Проекты | Дизайн студия",
  description:
    "Профессиональные дизайн-проекты интерьера: современные решения, качественные материалы и внимание к деталям.",
  keywords: [
    "дизайн проекты",
    "интерьер",
    "архитектура",
    "ремонт",
    "дизайн студия",
  ],

  openGraph: {
    title: "Проекты | Дизайн студия",
    description:
      "Коллекция профессиональных дизайн-проектов интерьера, созданных нашей студией.",
    url: "https://berlucv2.vercel.app/phero.png",
  },
}
export default function Projects() {
  return (
    <>


      {/* <PageTitle title="Projects_title" mb="mb-10" /> */}
      <ProductContent />
      <Forma />
    </>
  );
}
