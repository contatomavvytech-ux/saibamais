import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header, Hero, ProblemSection, AcquisitionDiagram, Methodology, Services, Authority, Audience, FAQ, FinalCTA, Footer } from "@/components/consultancy/sections";
import { Questionnaire } from "@/components/consultancy/questionnaire";
import { Privacy, CookiePreferences } from "@/components/consultancy/privacy";
import { enableMeasurement, getConsent, recordEvent } from "@/lib/measurement";
import { firstOrigin } from "@/lib/questionnaire/draft";
import { siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/consultoria")({
  head: () => ({ meta: [
    { title: `Consultoria em Aquisição de Clientes | ${siteConfig.BRAND_NAME}` },
    { name: "description", content: "Estratégia, tráfego pago e otimização de conversão para empresas que desejam estruturar sua aquisição de clientes." },
    { property: "og:title", content: `Consultoria em Aquisição de Clientes | ${siteConfig.BRAND_NAME}` },
    { property: "og:description", content: "Sua empresa não precisa apenas de mais tráfego. Precisa de um processo capaz de transformar oportunidades em clientes." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [questionnaireOpen, setQuestionnaireOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookiesOpen, setCookiesOpen] = useState(false);
  useEffect(() => {
    firstOrigin();
    enableMeasurement();
    if (/^GTM-[A-Z0-9]+$/.test(siteConfig.GTM_CONTAINER_ID) && getConsent() === null) setCookiesOpen(true);
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const targets = document.querySelectorAll<HTMLElement>(".section-heading, .problem-item, .flow-node, .method-step, .service-item, .experience-entry, .audience-list li, .faq-item, .final-inner");
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    targets.forEach((el, i) => { el.classList.add("reveal"); el.style.setProperty("--d", `${(i % 4) * 70}ms`); io.observe(el); });
    return () => io.disconnect();
  }, []);
  function start(location: string) {
    recordEvent("cta_click", { cta_location: location, page_location: window.location.href });
    setQuestionnaireOpen(true);
  }
  return <>
    <Header onStart={start} />
    <main id="conteudo"><Hero onStart={start} /><ProblemSection /><AcquisitionDiagram /><Methodology /><Services /><Authority /><Audience /><FAQ /><FinalCTA onStart={start} /></main>
    <Footer onPrivacy={() => setPrivacyOpen(true)} onCookies={() => setCookiesOpen(true)} />
    <Questionnaire open={questionnaireOpen} onOpenChange={setQuestionnaireOpen} />
    <Privacy open={privacyOpen} onOpenChange={setPrivacyOpen} />
    <CookiePreferences open={cookiesOpen} onOpenChange={setCookiesOpen} />
  </>;
}
