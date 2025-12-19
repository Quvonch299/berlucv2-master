import BreadcrumbNav from "@/components/BreadcrumbNav";
import Forma from "@/components/forma";
import Forma2 from "@/components/forma2";
import GalleryContent from "@/components/Galery/galeryContent";
import PageTitle from "@/components/PageTitle";
export const metadata = {
  title: "Галерея | Дизайн студия",
  description:
    "Посмотрите нашу галерею — лучшие работы, современные интерьеры и реализованные проекты дизайн студии.",
  keywords: [
    "галерея",
    "портфолио",
    "проекты",
    "дизайн интерьера",
    "фото интерьеров",
    "студия дизайна"
  ],
  openGraph: {
    title: "Галерея | Дизайн студия",
    description:
      "Коллекция наших реализованных проектов и лучших интерьерных решений.",
    url: "https://your-site.com/gallery",
  },
}
export default function Galery() {
    return (
        <>
            <BreadcrumbNav
                items={[{ label: "Главная", path: "/" }, { label: "Галерея" }]}
            />
            <PageTitle title="Gallery_title" />
            <GalleryContent />
            <Forma />
        </>
    );
}