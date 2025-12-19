import BreadcrumbNav from "@/components/BreadcrumbNav";
import ContactContent from "@/components/Contacts/contactContent";
import Forma from "@/components/forma";
import PageTitle from "@/components/PageTitle";
export const metadata = {
  title: "Контакты | Дизайн студия",
  description:
    "Свяжитесь с нашей дизайн студией — мы ответим на ваши вопросы и поможем создать идеальный интерьер.",
  keywords: [
    "контакты",
    "дизайн студия",
    "дизайн интерьера",
    "архитектура",
    "связаться",
    "интерьер"
  ],
  openGraph: {
    title: "Контакты | Дизайн студия",
    description:
      "Свяжитесь с нами, чтобы обсудить ваш проект или получить консультацию по дизайну интерьера.",
    url: "https://your-site.com/contacts",
  },
};
export default function Contacts() {
  return (
    <>
      
      <BreadcrumbNav
        items={[{ label: "Главная", path: "/" }, { label: "Контакты" }]}
      /> 
     

      <PageTitle title="Contact Us_title" />
      <ContactContent />
      <Forma />
    </>
  );
}
