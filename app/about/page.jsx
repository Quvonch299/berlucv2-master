import AboutContent from "@/components/About/aboutContent";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Forma from "@/components/forma";
import PageTitle from "@/components/PageTitle";
export const metadata = {
  title: "О нас | Дизайн студия",
  description:
    "Наша дизайн студия специализируется на создании стильных, функциональных и современных интерьеров с индивидуальным подходом.",
  keywords: [
    "дизайн интерьера",
    "студия дизайна",
    "архитектура",
    "ремонт",
    "интерьер"
  ],

  openGraph: {
    title: "О нас | Дизайн студия",
    description:
      "Узнайте больше о нашей дизайн студии и нашем подходе к созданию интерьеров.",
  },
};



export default function About() {
  return (
    <>

      {/* <PageTitle title="About Us_title" /> */}
      <AboutContent />
      <Forma />
    </>
  );
}
