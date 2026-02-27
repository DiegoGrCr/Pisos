"use client";

import { useState, use } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ImageGallery from "@/components/product/ImageGallery";
import SpecsTable from "@/components/product/SpecsTable";
import SquareMeterCalculator from "@/components/product/SquareMeterCalculator";
import RelatedProducts from "@/components/product/RelatedProducts";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const product = products.find((p) => p.slug === slug);
    const { addItem } = useCart();
    const [boxes, setBoxes] = useState(1);
    const [addedFeedback, setAddedFeedback] = useState(false);

    if (!product) {
        return (
            <div className="pt-32 text-center">
                <h1 className="font-heading text-3xl font-bold text-carbon mb-4">Producto no encontrado</h1>
                <Link href="/catalogo" className="text-slate-blue font-medium hover:underline">
                    ← Volver al catálogo
                </Link>
            </div>
        );
    }

    const complementaryProducts = products.filter((p) => product.complementary.includes(p.id));

    const handleAddToCart = () => {
        addItem(product, boxes);
        setAddedFeedback(true);
        setTimeout(() => setAddedFeedback(false), 2000);
    };

    return (
        <div className="pt-20">
            {/* Breadcrumb */}
            <div className="bg-warm-gray py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm text-text-muted">
                        <Link href="/" className="hover:text-carbon transition-colors">Inicio</Link>
                        <span>/</span>
                        <Link href="/catalogo" className="hover:text-carbon transition-colors">Catálogo</Link>
                        <span>/</span>
                        <span className="text-carbon font-medium">{product.name}</span>
                    </nav>
                </div>
            </div>

            {/* Product Detail */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Image Gallery */}
                    <ImageGallery images={product.images} alt={product.imageAlt} />

                    {/* Product Info */}
                    <div>
                        <span className="text-slate-blue text-sm font-semibold uppercase tracking-widest">{product.collection}</span>
                        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-carbon mt-2 mb-4">
                            {product.name}
                        </h1>
                        <p className="text-text-secondary leading-relaxed mb-6">
                            {product.description}
                        </p>

                        {/* Price */}
                        <div className="flex items-baseline gap-2 mb-8">
                            <span className="text-3xl font-bold text-carbon">${product.price.toFixed(2)}</span>
                            <span className="text-text-muted text-sm">/ {product.priceUnit}</span>
                        </div>

                        {/* Quick specs */}
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {[
                                { label: "Formato", value: product.format },
                                { label: "Acabado", value: product.finish },
                                { label: "Material", value: product.material },
                                { label: "Tráfico", value: product.traffic },
                            ].map((spec) => (
                                <div key={spec.label} className="bg-warm-gray rounded-xl p-3">
                                    <span className="text-text-muted text-xs uppercase tracking-wider">{spec.label}</span>
                                    <p className="text-carbon font-semibold text-sm mt-0.5">{spec.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Quantity & Add to Cart */}
                        <div className="border-t border-border pt-6 mb-6">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="text-sm font-medium text-carbon">Cajas:</span>
                                <div className="flex items-center rounded-xl border border-border overflow-hidden">
                                    <button
                                        onClick={() => setBoxes(Math.max(1, boxes - 1))}
                                        className="px-4 py-2.5 hover:bg-warm-gray transition-colors text-carbon font-medium"
                                    >
                                        −
                                    </button>
                                    <span className="px-5 py-2.5 text-carbon font-semibold bg-warm-gray/50 min-w-[3rem] text-center">
                                        {boxes}
                                    </span>
                                    <button
                                        onClick={() => setBoxes(boxes + 1)}
                                        className="px-4 py-2.5 hover:bg-warm-gray transition-colors text-carbon font-medium"
                                    >
                                        +
                                    </button>
                                </div>
                                <span className="text-text-muted text-sm">
                                    = {(boxes * product.sqmPerBox).toFixed(2)} m²
                                </span>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className={`w-full py-4 rounded-xl font-semibold text-sm uppercase tracking-wide transition-all duration-300 ${addedFeedback
                                        ? "bg-green-600 text-white"
                                        : "bg-carbon text-white hover:bg-carbon-light hover:scale-[1.01] active:scale-[0.99]"
                                    }`}
                            >
                                {addedFeedback ? "✓ Agregado a la cotización" : "Agregar a cotización"}
                            </button>
                        </div>

                        {/* Coverage info */}
                        <div className="bg-warm-gray rounded-xl p-4 flex items-start gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-blue flex-shrink-0 mt-0.5">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="16" x2="12" y2="12" />
                                <line x1="12" y1="8" x2="12.01" y2="8" />
                            </svg>
                            <p className="text-sm text-text-secondary">
                                Cada caja cubre <strong className="text-carbon">{product.sqmPerBox} m²</strong> y contiene{" "}
                                <strong className="text-carbon">{product.piecesPerBox} piezas</strong>. Peso: {product.weight}.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Specs Table */}
                <div className="mt-16">
                    <SpecsTable product={product} />
                </div>

                {/* Calculator */}
                <div className="mt-16">
                    <SquareMeterCalculator sqmPerBox={product.sqmPerBox} pricePerSqm={product.price} />
                </div>

                {/* Related Products */}
                {complementaryProducts.length > 0 && (
                    <div className="mt-16">
                        <RelatedProducts products={complementaryProducts} />
                    </div>
                )}
            </div>
        </div>
    );
}
