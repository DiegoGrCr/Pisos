"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CotizacionPage() {
    const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart();
    const [formSent, setFormSent] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        notes: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormSent(true);
    };

    if (formSent) {
        return (
            <div className="pt-20 min-h-screen flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4 animate-fade-in-up">
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    </div>
                    <h1 className="font-heading text-3xl font-bold text-carbon mb-3">¡Cotización enviada!</h1>
                    <p className="text-text-secondary mb-8">
                        Hemos recibido tu solicitud. Un asesor se pondrá en contacto contigo dentro de las próximas 24 horas.
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-carbon text-white font-semibold text-sm hover:bg-carbon-light transition-colors"
                    >
                        Volver al inicio
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-20">
            {/* Page Header */}
            <div className="bg-warm-gray py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="text-slate-blue text-sm font-semibold uppercase tracking-widest">Mi Lista</span>
                    <h1 className="font-heading text-4xl sm:text-5xl font-bold text-carbon mt-2 mb-3">
                        Cotización
                    </h1>
                    <p className="text-text-secondary text-lg">
                        Revisa los productos seleccionados y solicita tu cotización personalizada.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {items.length === 0 ? (
                    <div className="text-center py-20 animate-fade-in">
                        <div className="w-20 h-20 rounded-full bg-warm-gray flex items-center justify-center mx-auto mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
                                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 01-8 0" />
                            </svg>
                        </div>
                        <h3 className="font-heading text-xl font-semibold text-carbon mb-2">Tu lista está vacía</h3>
                        <p className="text-text-muted text-sm mb-6">Agrega productos desde el catálogo para solicitar una cotización.</p>
                        <Link
                            href="/catalogo"
                            className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-carbon text-white font-semibold text-sm hover:bg-carbon-light transition-colors"
                        >
                            Ir al catálogo
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Products List */}
                        <div className="lg:col-span-2 space-y-4">
                            {items.map((item) => (
                                <div
                                    key={item.product.id}
                                    className="flex gap-4 sm:gap-6 bg-white rounded-2xl border border-border-light p-4 sm:p-6 hover:border-border transition-colors"
                                >
                                    {/* Image */}
                                    <Link href={`/catalogo/${item.product.slug}`} className="flex-shrink-0">
                                        <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-xl overflow-hidden">
                                            <img
                                                src={item.product.image}
                                                alt={item.product.imageAlt}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </Link>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <Link href={`/catalogo/${item.product.slug}`} className="hover:text-slate-blue transition-colors">
                                            <h3 className="font-heading font-semibold text-carbon text-sm sm:text-base truncate">
                                                {item.product.name}
                                            </h3>
                                        </Link>
                                        <p className="text-text-muted text-xs sm:text-sm mt-0.5">
                                            {item.product.format} · {item.product.finish}
                                        </p>
                                        <p className="text-text-secondary text-xs mt-1">
                                            ${item.product.price.toFixed(2)} / {item.product.priceUnit} · {item.product.sqmPerBox} m²/caja
                                        </p>

                                        {/* Quantity */}
                                        <div className="flex items-center gap-3 mt-3">
                                            <div className="flex items-center rounded-lg border border-border overflow-hidden">
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.boxes - 1)}
                                                    className="px-3 py-1.5 hover:bg-warm-gray transition-colors text-sm font-medium"
                                                >
                                                    −
                                                </button>
                                                <span className="px-3 py-1.5 text-sm font-semibold bg-warm-gray/50 min-w-[2.5rem] text-center">
                                                    {item.boxes}
                                                </span>
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.boxes + 1)}
                                                    className="px-3 py-1.5 hover:bg-warm-gray transition-colors text-sm font-medium"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <span className="text-text-muted text-xs">
                                                {(item.boxes * item.product.sqmPerBox).toFixed(2)} m²
                                            </span>
                                        </div>
                                    </div>

                                    {/* Price & Remove */}
                                    <div className="flex flex-col items-end justify-between">
                                        <button
                                            onClick={() => removeItem(item.product.id)}
                                            className="p-1.5 rounded-lg hover:bg-warm-gray text-text-muted hover:text-carbon transition-colors"
                                            aria-label="Eliminar"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18" />
                                                <line x1="6" y1="6" x2="18" y2="18" />
                                            </svg>
                                        </button>
                                        <span className="text-carbon font-bold text-sm sm:text-base">
                                            ${(item.product.price * item.boxes * item.product.sqmPerBox).toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            ))}

                            <button
                                onClick={clearCart}
                                className="text-sm text-text-muted hover:text-carbon transition-colors mt-2"
                            >
                                Vaciar lista
                            </button>
                        </div>

                        {/* Summary & Form */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 space-y-6">
                                {/* Summary */}
                                <div className="bg-warm-gray rounded-2xl p-6">
                                    <h3 className="font-heading text-lg font-semibold text-carbon mb-4">Resumen</h3>
                                    <div className="space-y-3 mb-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-text-secondary">Productos</span>
                                            <span className="text-carbon font-medium">{items.length}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-text-secondary">Total cajas</span>
                                            <span className="text-carbon font-medium">
                                                {items.reduce((sum, i) => sum + i.boxes, 0)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-text-secondary">Cobertura total</span>
                                            <span className="text-carbon font-medium">
                                                {items.reduce((sum, i) => sum + i.boxes * i.product.sqmPerBox, 0).toFixed(1)} m²
                                            </span>
                                        </div>
                                    </div>
                                    <div className="border-t border-border pt-4">
                                        <div className="flex justify-between">
                                            <span className="font-semibold text-carbon">Estimado</span>
                                            <span className="text-xl font-bold text-carbon">${totalPrice.toFixed(2)}</span>
                                        </div>
                                        <p className="text-text-muted text-xs mt-1">*Precios sujetos a disponibilidad</p>
                                    </div>
                                </div>

                                {/* Quote Form */}
                                <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-border-light p-6 space-y-4">
                                    <h3 className="font-heading text-lg font-semibold text-carbon">Solicitar Cotización</h3>
                                    <div>
                                        <label className="text-sm font-medium text-carbon mb-1.5 block">Nombre completo</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-xl bg-warm-gray border-0 text-sm text-carbon placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-slate-blue/20"
                                            placeholder="Tu nombre"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-carbon mb-1.5 block">Email</label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-xl bg-warm-gray border-0 text-sm text-carbon placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-slate-blue/20"
                                            placeholder="tu@email.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-carbon mb-1.5 block">Teléfono</label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-xl bg-warm-gray border-0 text-sm text-carbon placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-slate-blue/20"
                                            placeholder="+52 (55) 1234-5678"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-carbon mb-1.5 block">Notas adicionales</label>
                                        <textarea
                                            rows={3}
                                            value={formData.notes}
                                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-xl bg-warm-gray border-0 text-sm text-carbon placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-slate-blue/20 resize-none"
                                            placeholder="Detalles del proyecto, plazos, etc."
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full py-3.5 rounded-xl bg-carbon text-white font-semibold text-sm uppercase tracking-wide hover:bg-carbon-light transition-colors hover:scale-[1.01] active:scale-[0.99]"
                                    >
                                        Enviar Solicitud
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
