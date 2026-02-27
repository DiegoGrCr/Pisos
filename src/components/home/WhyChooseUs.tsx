export default function WhyChooseUs() {
    const features = [
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
            ),
            title: "Calidad Certificada",
            description: "Todos nuestros productos cumplen con las más exigentes normas internacionales de calidad y durabilidad.",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
            ),
            title: "Envío Nacional",
            description: "Entrega segura a todo el país. Embalaje especializado para proteger cada pieza durante el transporte.",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 00-3-3.87" />
                    <path d="M16 3.13a4 4 0 010 7.75" />
                </svg>
            ),
            title: "Asesoría Experta",
            description: "Nuestro equipo de diseñadores te guía para elegir el producto perfecto para cada espacio y proyecto.",
        },
    ];

    return (
        <section className="py-24 bg-warm-gray">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-slate-blue text-sm font-semibold uppercase tracking-widest">¿Por qué elegirnos?</span>
                    <h2 className="font-heading text-4xl sm:text-5xl font-bold text-carbon mt-3">
                        La diferencia está en los detalles
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 sm:p-10 text-center hover:shadow-xl transition-shadow duration-500 group"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-warm-gray text-slate-blue mb-6 group-hover:bg-slate-blue group-hover:text-white transition-all duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="font-heading text-xl font-semibold text-carbon mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-text-secondary leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
