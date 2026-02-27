"use client";

import { useState } from "react";
import { inspirations } from "@/data/inspirations";

const roomFilters = ["Todos", "Baño", "Cocina", "Sala", "Exterior", "Lobby", "Recámara"];

export default function InspiracionPage() {
    const [activeRoom, setActiveRoom] = useState("Todos");

    const filtered = activeRoom === "Todos"
        ? inspirations
        : inspirations.filter((i) => i.room === activeRoom);

    return (
        <div className="pt-20">
            {/* Page Header */}
            <div className="bg-warm-gray py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="text-slate-blue text-sm font-semibold uppercase tracking-widest">Galería</span>
                    <h1 className="font-heading text-4xl sm:text-5xl font-bold text-carbon mt-2 mb-3">
                        Inspírate
                    </h1>
                    <p className="text-text-secondary text-lg max-w-2xl">
                        Descubre cómo lucen nuestros pisos y azulejos en espacios reales. Encuentra la combinación perfecta para tu proyecto.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Room Filters */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {roomFilters.map((room) => (
                        <button
                            key={room}
                            onClick={() => setActiveRoom(room)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${activeRoom === room
                                    ? "bg-carbon text-white"
                                    : "bg-warm-gray text-text-secondary hover:bg-warm-beige"
                                }`}
                        >
                            {room}
                        </button>
                    ))}
                </div>

                {/* Masonry Grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
                    {filtered.map((item, index) => (
                        <div
                            key={item.id}
                            className="product-card group break-inside-avoid relative overflow-hidden rounded-2xl"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className={`product-card-image w-full object-cover ${index % 3 === 0 ? "aspect-[3/4]" : index % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
                                    }`}
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                <span className="text-white/70 text-xs font-medium uppercase tracking-wider">{item.room}</span>
                                <h3 className="text-white font-heading font-semibold text-lg mt-1">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Room Visualizer Placeholder */}
                <div className="mt-20 bg-warm-gray rounded-2xl p-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-blue">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                            <line x1="8" y1="21" x2="16" y2="21" />
                            <line x1="12" y1="17" x2="12" y2="21" />
                        </svg>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-carbon mb-3">Visualizador de Espacios</h3>
                    <p className="text-text-secondary max-w-lg mx-auto mb-6">
                        Próximamente podrás visualizar nuestros productos en tu espacio real. Sube una foto de tu habitación y prueba diferentes pisos y azulejos.
                    </p>
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-carbon text-sm font-semibold">
                        <span className="w-2 h-2 bg-slate-blue rounded-full animate-pulse" />
                        Próximamente
                    </span>
                </div>
            </div>
        </div>
    );
}
