"use client";

import { useState } from "react";
import Link from "next/link";

export default function HeroSection() {
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
                    alt="Interior moderno con pisos premium"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Badge */}
                <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-8">
                    <span className="w-2 h-2 bg-slate-blue rounded-full animate-pulse" />
                    <span className="text-white/80 text-sm font-medium tracking-wide">Nueva Colección 2026</span>
                </div>

                {/* Headline */}
                <h1 className="animate-fade-in-up font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] mb-6" style={{ animationDelay: "0.15s" }}>
                    Superficies que
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-slate-blue-light">
                        inspiran
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="animate-fade-in-up text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed" style={{ animationDelay: "0.3s" }}>
                    Descubre nuestra colección curada de pisos, azulejos y recubrimientos premium.
                    Diseño, calidad y elegancia en cada metro cuadrado.
                </p>

                {/* Search Bar */}
                <div className="animate-fade-in-up max-w-xl mx-auto mb-10" style={{ animationDelay: "0.45s" }}>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Buscar por nombre, material, estilo..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-6 py-4 pr-14 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 backdrop-blur-md focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300 text-base"
                        />
                        <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-white/10 hover:bg-slate-blue text-white transition-colors duration-300">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* CTAs */}
                <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: "0.6s" }}>
                    <Link
                        href="/catalogo"
                        className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-carbon font-semibold text-sm tracking-wide uppercase hover:bg-warm-gray transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Explora Colecciones
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </Link>
                    <Link
                        href="/inspiracion"
                        className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-white/30 text-white font-semibold text-sm tracking-wide uppercase hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Inspírate
                    </Link>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
                    <div className="w-1 h-2.5 bg-white/60 rounded-full" />
                </div>
            </div>
        </section>
    );
}
