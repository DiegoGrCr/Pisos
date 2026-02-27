import type { Product } from "@/data/products";

interface SpecsTableProps {
    product: Product;
}

export default function SpecsTable({ product }: SpecsTableProps) {
    const specs = [
        { label: "Material", value: product.material },
        { label: "Acabado", value: product.finish },
        { label: "Dimensiones", value: product.dimensions },
        { label: "Formato", value: product.format },
        { label: "Tráfico", value: product.traffic },
        { label: "Absorción de agua", value: product.waterAbsorption },
        { label: "Piezas por caja", value: `${product.piecesPerBox}` },
        { label: "m² por caja", value: `${product.sqmPerBox} m²` },
        { label: "Peso", value: product.weight },
        { label: "Color", value: product.color },
        { label: "Estilo", value: product.style },
        { label: "Áreas de uso", value: product.area.join(", ") },
    ];

    return (
        <div>
            <h2 className="font-heading text-2xl font-bold text-carbon mb-6">Especificaciones Técnicas</h2>
            <div className="bg-warm-gray rounded-2xl overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2">
                    {specs.map((spec, index) => (
                        <div
                            key={spec.label}
                            className={`flex justify-between items-center px-6 py-4 ${index < specs.length - (specs.length % 2 === 0 ? 2 : 1) ? "border-b border-border-light" : ""
                                }`}
                        >
                            <span className="text-text-secondary text-sm">{spec.label}</span>
                            <span className="text-carbon font-semibold text-sm text-right">{spec.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
