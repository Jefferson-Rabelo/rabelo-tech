
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Hero from "../components/Hero";
import Benefits from "../components/Benefits";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Faq from "../components/Faq";
import Contato from "../components/Contato";
import MiniCta from "../components/MiniCta";
import WhyChoose from "../components/WhyChoose";
import ProcessSection from "../components/ProcessSection";
import Pricing from "../components/Pricing";
import DigitalPresence from "../components/DigitalPresense";

function Home() {
    const location = useLocation();

    useEffect(() => {
    const sectionId = location.state?.scrollTo;

    if (sectionId) {
        const timer = setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({
                behavior: "smooth",
            });

            window.history.replaceState({}, document.title);
        }, 300);

        return () => clearTimeout(timer);
    }
}, [location]);

    return (
        <>
            <Helmet>
                <title>RabeloTec | Criação de Sites Profissionais e Sistemas Web</title>

                <meta
                    name="description"
                    content="Criação de sites profissionais, landing pages e sistemas web sob medida para empresas. Desenvolva sua presença digital com soluções modernas e responsivas."
                />

                <link
                    rel="canonical"
                    href="https://www.rabelotec.com.br/"
                />
            </Helmet>

            <main className="bg-[#030712] text-white">
                <Hero />
                <Benefits />
                <DigitalPresence />
                <Services />
                <ProcessSection />
                <WhyChoose />
                <MiniCta />
                <Portfolio />
                <Pricing />
                <Faq />
                <Contato />
            </main>
        </>
    );
}

export default Home;
