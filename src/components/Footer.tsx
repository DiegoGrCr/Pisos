"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-carbon text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-slate-blue rounded-sm flex items-center justify-center">
                                <span className="text-white font-heading text-sm font-bold">P</span>
                            </div>
                            <span className="font-heading text-xl font-semibold tracking-tight">
                                PISOS<span className="text-slate-blue">.</span>
                            </span>
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed mb-6">
                            La mejor selección de pisos, azulejos y recubrimientos premium para transformar tus espacios.
                        </p>
                        <div className="flex gap-4">
                            {["instagram", "facebook", "pinterest"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-slate-blue hover:border-slate-blue transition-all duration-300"
                                    aria-label={social}
                                >
                                    <span className="text-xs uppercase font-medium">{social[0].toUpperCase()}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-heading text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">Colecciones</h4>
                        <ul className="space-y-3">
                            {["Mármoles Premium", "Urbana", "Maderas", "Artesanal", "Exteriores", "Mosaicos"].map((item) => (
                                <li key={item}>
                                    <Link href="/catalogo" className="text-white/50 text-sm hover:text-white transition-colors duration-300">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-heading text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">Empresa</h4>
                        <ul className="space-y-3">
                            {["Sobre nosotros", "Proyectos", "Blog", "Distribuidores", "Trabaja con nosotros"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-white/50 text-sm hover:text-white transition-colors duration-300">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-heading text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">Newsletter</h4>
                        <p className="text-white/50 text-sm mb-4">
                            Recibe inspiración y novedades directamente en tu correo.
                        </p>
                        <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="tu@email.com"
                                className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-slate-blue transition-colors"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2.5 rounded-lg bg-slate-blue text-sm font-medium hover:bg-slate-blue-light transition-colors"
                            >
                                →
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-white/40 text-xs">
                        © 2026 PISOS. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-white/40 text-xs hover:text-white/70 transition-colors">Aviso de Privacidad</Link>
                        <Link href="#" className="text-white/40 text-xs hover:text-white/70 transition-colors">Términos</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
