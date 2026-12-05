
import { Helmet } from "react-helmet-async";

function Sobre() {
    return (
        <>
            <Helmet>
                <title>Sobre a RabeloTec | Desenvolvedor Web Jefferson Rabelo</title>

                <meta
                    name="description"
                    content="Conheça Jefferson Rabelo, desenvolvedor web responsável pela RabeloTec. Criação de sites profissionais, landing pages e sistemas web sob medida para empresas."
                />

                <link
                    rel="canonical"
                    href="https://www.rabelotec.com.br/sobre"
                />
            </Helmet>

            <main
                id="sobre"
                aria-labelledby="sobre-title"
                className="min-h-screen pt-32 pb-24 bg-[#0B1220]"
            >
                <div className="max-w-6xl mx-auto px-6">

                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        {/* FOTO */}
                        <div className="flex justify-center">
                            <div
                                className="
                                    w-72
                                    h-72
                                    rounded-3xl
                                    bg-slate-800
                                    border
                                    border-slate-700
                                    flex
                                    items-center
                                    justify-center
                                "
                            >
                                <img
                                    src="/images/sua-foto.webp"
                                    alt="Jefferson Rabelo, desenvolvedor web da RabeloTec"
                                    className="w-full h-full object-cover rounded-3xl"
                                />
                            </div>
                        </div>

                        {/* TEXTO */}
                        <div>

                            <h1
                                id="sobre-title"
                                className="text-4xl font-bold text-white mb-6"
                            >
                                Sobre a
                                <span className="text-amber-400">
                                    {" "}RabeloTec
                                </span>
                            </h1>

                            <p className="text-slate-400 leading-relaxed mb-6">
                                Olá, sou Jefferson Rabelo, desenvolvedor web
                                especializado na criação de sites profissionais,
                                landing pages e sistemas web para empresas que
                                desejam fortalecer sua presença digital.
                            </p>

                            <p className="text-slate-400 leading-relaxed mb-8">
                                Meu trabalho é transformar ideias em soluções
                                digitais modernas, funcionais e responsivas,
                                desenvolvidas para atender às necessidades de
                                cada negócio, sempre priorizando a experiência
                                do usuário, a qualidade e os objetivos do cliente.
                            </p>

                            {/* DIFERENCIAIS */}
                            <ul className="space-y-3">
                                {[
                                    "Atendimento personalizado",
                                    "Comunicação transparente",
                                    "Projetos desenvolvidos sob medida",
                                    "Atenção aos detalhes e à qualidade",
                                    "Acompanhamento durante o desenvolvimento"
                                ].map((item) => (
                                    <li
                                        key={item}
                                        className="text-slate-300 flex items-center gap-2"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="text-sky-400"
                                        >
                                            ✓
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Sobre;
