import Link from "next/link";
import { inspirations } from "@/data/inspirations";

export default function InspirationPreview() {
    const featured = inspirations.slice(0, 4);

    return (
        <section className="py-24 bg-warm-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
                    <div>
                        <span className="text-slate-blue text-sm font-semibold uppercase tracking-widest">Inspiración</span>
                        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-carbon mt-3">
                            Visualiza el resultado
                        </h2>
                    </div>
                    <Link
                        href="/inspiracion"
                        className="inline-flex items-center gap-2 text-slate-blue text-sm font-semibold uppercase tracking-wide hover:gap-3 transition-all duration-300"
                    >
                        Ver galería completa
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </Link>
                </div>

                {/* Masonry-style Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
                    {featured.map((item, index) => (
                        <Link
                            key={item.id}
                            href="/inspiracion"
                            className={`product-card group relative overflow-hidden rounded-2xl ${index === 0 ? "col-span-2 row-span-2 min-h-[400px] lg:min-h-[520px]" : "min-h-[250px]"
                                }`}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="product-card-image absolute inset-0 w-full h-full object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            <div className="product-card-overlay absolute inset-0 bg-slate-blue/20" />
                            <div className="absolute bottom-0 left-0 right-0 p-5">
                                <span className="text-white/60 text-xs font-medium uppercase tracking-wider">{item.room}</span>
                                <h3 className="text-white font-heading font-semibold text-base mt-1">
                                    {item.title}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
