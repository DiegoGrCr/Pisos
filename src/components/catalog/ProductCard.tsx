"use client";

import Link from "next/link";
import { products } from "@/data/products";

interface ProductCardProps {
    product: typeof products[0];
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Link
            href={`/catalogo/${product.slug}`}
            className="product-card group block bg-white rounded-2xl overflow-hidden border border-border-light hover:border-border hover:shadow-lg transition-all duration-500"
        >
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden">
                <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="product-card-image w-full h-full object-cover"
                    loading="lazy"
                />
                <div className="product-card-overlay absolute inset-0 bg-carbon/10 flex items-center justify-center">
                    <span className="px-5 py-2.5 rounded-xl bg-white/90 backdrop-blur-sm text-carbon text-sm font-semibold transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        Ver detalle
                    </span>
                </div>
                {/* Collection badge */}
                <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-carbon">
                        {product.collection}
                    </span>
                </div>
            </div>

            {/* Info */}
            <div className="p-4 sm:p-5">
                <h3 className="font-heading text-base font-semibold text-carbon mb-1 group-hover:text-slate-blue transition-colors duration-300">
                    {product.name}
                </h3>
                <p className="text-text-muted text-sm mb-3">
                    {product.format} · {product.finish}
                </p>
                <div className="flex items-end justify-between">
                    <div>
                        <span className="text-carbon text-lg font-bold">${product.price.toFixed(2)}</span>
                        <span className="text-text-muted text-xs ml-1">/ {product.priceUnit}</span>
                    </div>
                    <div
                        className="w-5 h-5 rounded-full border border-border"
                        style={{ backgroundColor: product.colorHex }}
                        title={product.color}
                    />
                </div>
            </div>
        </Link>
    );
}
