import Link from "next/link";
import type { Product } from "@/data/products";

interface RelatedProductsProps {
    products: Product[];
}

export default function RelatedProducts({ products }: RelatedProductsProps) {
    return (
        <div>
            <h2 className="font-heading text-2xl font-bold text-carbon mb-6">Productos Complementarios</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {products.map((product) => (
                    <Link
                        key={product.id}
                        href={`/catalogo/${product.slug}`}
                        className="group bg-warm-gray rounded-xl p-4 hover:bg-warm-beige transition-colors duration-300"
                    >
                        <div className="aspect-square rounded-lg overflow-hidden mb-3">
                            <img
                                src={product.image}
                                alt={product.imageAlt}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                            />
                        </div>
                        <h4 className="font-heading text-sm font-semibold text-carbon group-hover:text-slate-blue transition-colors">
                            {product.name}
                        </h4>
                        <p className="text-text-muted text-xs mt-1">
                            ${product.price.toFixed(2)} / {product.priceUnit}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
