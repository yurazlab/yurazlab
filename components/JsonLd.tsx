"use client";

import { usePathname } from "next/navigation";
import { caseProjects } from "@/data/projects";
const siteUrl = "https://yurazlab.ru";
export default function JsonLd() {
  const pathname = usePathname();
  if (pathname === "/project-sync" || pathname?.startsWith("/project-sync/")) return null;
  const personId = `${siteUrl}/#person`;
  const graph = { "@context": "https://schema.org", "@graph": [
    { "@type": "Person", "@id": personId, name: "Юрий Зуев", url: siteUrl, image: `${siteUrl}/photo.jpg`, givenName: "Юрий", familyName: "Зуев", additionalName: "Васильевич", alternateName: ["Юрий Васильевич Зуев", "Yuri Zuev", "Yuraz Lab"], jobTitle: "Сооснователь агентства SellersHelp, основатель SellersHelp AI", description: "Бизнес-опыт и работа с AI: требования, прототипирование, проверка и внедрение инструментов для автоматизации бизнеса. Более 25 лет в продажах и управлении, с 2019 года продаёт на Wildberries и Ozon, сооснователь агентства SellersHelp (2020) и основатель SellersHelp AI.", email: "mailto:yurazlab@gmail.com", worksFor: [{ "@type": "Organization", "@id": "https://sellershelp.ru/#organization", name: "SellersHelp", url: "https://sellershelp.ru/" }, { "@type": "Organization", "@id": "https://sellershelpai.ru/#organization", name: "SellersHelp AI", url: "https://sellershelpai.ru/" }], sameAs: ["https://t.me/yurazlab", "https://sellershelpai.ru/", "https://sellershelp.ru/"], knowsAbout: ["AI-продукты", "Автоматизация бизнес-процессов", "Управление проектами", "Продажи", "Маркетплейсы", "Wildberries", "Ozon", "Telegram-боты"] },
    { "@type": "ProfilePage", "@id": `${siteUrl}/#profile`, url: siteUrl, name: "Юрий Зуев — AI-инструменты для автоматизации бизнеса", description: "Портфолио, кейсы и сотрудничество с бизнесом и AI-командами.", mainEntity: { "@id": personId }, inLanguage: "ru-RU" },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Yuraz Lab", description: "AI-инструменты для автоматизации бизнеса", publisher: { "@id": personId }, inLanguage: "ru-RU" },
    { "@type": "ItemList", "@id": `${siteUrl}/#cases`, name: "Кейсы и рабочие инструменты", itemListElement: caseProjects.map((project,index) => ({ "@type": "ListItem", position: index+1, item: { "@type": "CreativeWork", name: project.title, description: project.purpose, url: `${siteUrl}/cases/${project.caseSlug}`, creator: { "@id": personId } } })) },
  ] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(graph).replace(/</g,"\\u003c")}} />;
}
