import Link from "next/link";

export default function CTABanner() {
    return (
        <section className="relative py-32 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
                    alt="Interior premium"
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-carbon/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                    ¿Listo para transformar
                    <br />
                    tus espacios?
                </h2>
                <p className="text-white/70 text-lg max-w-xl mx-auto mb-10">
                    Solicita una cotización personalizada y recibe asesoría de nuestros expertos sin costo alguno.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/cotizacion"
                        className="inline-flex items-center justify-center px-10 py-4 rounded-xl bg-white text-carbon font-semibold text-sm tracking-wide uppercase hover:bg-warm-gray transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Solicitar Cotización
                    </Link>
                    <Link
                        href="/catalogo"
                        className="inline-flex items-center justify-center px-10 py-4 rounded-xl border border-white/30 text-white font-semibold text-sm tracking-wide uppercase hover:bg-white/10 transition-all duration-300"
                    >
                        Ver Catálogo
                    </Link>
                </div>
            </div>
        </section>
    );
}
