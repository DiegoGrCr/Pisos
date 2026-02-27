import Link from "next/link";
import { collections } from "@/data/collections";

export default function FeaturedCollections() {
    return (
        <section className="py-24 bg-warm-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-slate-blue text-sm font-semibold uppercase tracking-widest">Colecciones</span>
                    <h2 className="font-heading text-4xl sm:text-5xl font-bold text-carbon mt-3 mb-4">
                        Explora nuestras líneas
                    </h2>
                    <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                        Cada colección ha sido curada para ofrecerte las mejores opciones en diseño, calidad y estilo.
                    </p>
                </div>

                {/* Collections Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
                    {collections.map((collection, index) => (
                        <Link
                            key={collection.id}
                            href="/catalogo"
                            className={`product-card group relative overflow-hidden rounded-2xl ${index === 0 ? "md:col-span-2 md:row-span-2 min-h-[400px] lg:min-h-[500px]" : "min-h-[280px]"
                                }`}
                        >
                            <img
                                src={collection.image}
                                alt={collection.name}
                                className="product-card-image absolute inset-0 w-full h-full object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                            <div className="product-card-overlay absolute inset-0 bg-slate-blue/20" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                <span className="text-white/60 text-xs font-medium uppercase tracking-widest mb-2 block">
                                    {collection.productCount} productos
                                </span>
                                <h3 className={`font-heading text-white font-bold mb-2 ${index === 0 ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>
                                    {collection.name}
                                </h3>
                                <p className={`text-white/70 leading-relaxed ${index === 0 ? "text-base max-w-md" : "text-sm"}`}>
                                    {collection.description}
                                </p>
                                <div className="mt-4 inline-flex items-center gap-2 text-white text-sm font-medium group-hover:gap-3 transition-all duration-300">
                                    Ver colección
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
