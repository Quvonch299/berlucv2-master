import BreadcrumbNav from "@/components/BreadcrumbNav";
import Forma from "@/components/forma";
import PrivacyContent from "@/components/Privacy/privacyContent";
import PrivacyTitle from "@/components/Privacy/privacyTitle";
export const metadata = {
  title: "Политика конфиденциальности | Дизайн студия",
  description:
    "Политика конфиденциальности нашей дизайн студии. Узнайте, как мы собираем, используем и защищаем ваши персональные данные.",
  keywords: [
    "политика конфиденциальности",
    "privacy policy",
    "персональные данные",
    "конфиденциальность",
    "дизайн студия"
  ],

  openGraph: {
    title: "Политика конфиденциальности | Дизайн студия",
    description:
      "Информация о том, как наша студия обрабатывает и защищает персональные данные клиентов.",
    url: "https://your-site.com/privacy-policy",
    
  },
}
export default function PrivacyPolicy() {
    return (
        <>
            <BreadcrumbNav
                items={[
                    { label: "Главная", path: "/" },
                    { label: "Политика конфиденциальности" },
                ]}
            />
            <PrivacyTitle />
            <PrivacyContent />
            <Forma />
        </>
    );
}
