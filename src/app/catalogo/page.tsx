"use client";

import { useState, useMemo } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/catalog/ProductCard";
import FilterSidebar from "@/components/catalog/FilterSidebar";

export default function CatalogoPage() {
    const [selectedColor, setSelectedColor] = useState("");
    const [selectedFormat, setSelectedFormat] = useState("");
    const [selectedMaterial, setSelectedMaterial] = useState("");
    const [selectedStyle, setSelectedStyle] = useState("");
    const [selectedArea, setSelectedArea] = useState("");
    const [sortBy, setSortBy] = useState("name");
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    const filteredProducts = useMemo(() => {
        let result = products.filter((p) => p.collection !== "Complementarios");

        if (selectedColor) result = result.filter((p) => p.color === selectedColor);
        if (selectedFormat) result = result.filter((p) => p.format === selectedFormat);
        if (selectedMaterial) result = result.filter((p) => p.material === selectedMaterial);
        if (selectedStyle) result = result.filter((p) => p.style === selectedStyle);
        if (selectedArea) result = result.filter((p) => p.area.includes(selectedArea));

        switch (sortBy) {
            case "price-asc":
                result.sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                result.sort((a, b) => b.price - a.price);
                break;
            case "name":
            default:
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        return result;
    }, [selectedColor, selectedFormat, selectedMaterial, selectedStyle, selectedArea, sortBy]);

    const clearAllFilters = () => {
        setSelectedColor("");
        setSelectedFormat("");
        setSelectedMaterial("");
        setSelectedStyle("");
        setSelectedArea("");
    };

    return (
        <div className="pt-20">
            {/* Page Header */}
            <div className="bg-warm-gray py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="text-slate-blue text-sm font-semibold uppercase tracking-widest">Catálogo</span>
                    <h1 className="font-heading text-4xl sm:text-5xl font-bold text-carbon mt-2 mb-3">
                        Nuestra Colección
                    </h1>
                    <p className="text-text-secondary text-lg max-w-2xl">
                        Explora nuestra selección curada de pisos, azulejos y recubrimientos para cada espacio.
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex gap-12">
                    {/* Sidebar */}
                    <FilterSidebar
                        selectedColor={selectedColor}
                        selectedFormat={selectedFormat}
                        selectedMaterial={selectedMaterial}
                        selectedStyle={selectedStyle}
                        selectedArea={selectedArea}
                        onColorChange={setSelectedColor}
                        onFormatChange={setSelectedFormat}
                        onMaterialChange={setSelectedMaterial}
                        onStyleChange={setSelectedStyle}
                        onAreaChange={setSelectedArea}
                        onClearAll={clearAllFilters}
                        mobileOpen={mobileFiltersOpen}
                        onMobileClose={() => setMobileFiltersOpen(false)}
                    />

                    {/* Products */}
                    <div className="flex-1">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setMobileFiltersOpen(true)}
                                    className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-warm-gray text-sm font-medium text-carbon hover:bg-warm-beige transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="4" y1="21" x2="4" y2="14" />
                                        <line x1="4" y1="10" x2="4" y2="3" />
                                        <line x1="12" y1="21" x2="12" y2="12" />
                                        <line x1="12" y1="8" x2="12" y2="3" />
                                        <line x1="20" y1="21" x2="20" y2="16" />
                                        <line x1="20" y1="12" x2="20" y2="3" />
                                        <line x1="1" y1="14" x2="7" y2="14" />
                                        <line x1="9" y1="8" x2="15" y2="8" />
                                        <line x1="17" y1="16" x2="23" y2="16" />
                                    </svg>
                                    Filtros
                                </button>
                                <span className="text-text-muted text-sm">
                                    {filteredProducts.length} producto{filteredProducts.length !== 1 ? "s" : ""}
                                </span>
                            </div>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-4 py-2 rounded-lg bg-warm-gray border-0 text-sm font-medium text-carbon focus:outline-none focus:ring-2 focus:ring-slate-blue/30 cursor-pointer"
                            >
                                <option value="name">Nombre A-Z</option>
                                <option value="price-asc">Precio: menor a mayor</option>
                                <option value="price-desc">Precio: mayor a menor</option>
                            </select>
                        </div>

                        {/* Grid */}
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <div className="w-16 h-16 rounded-full bg-warm-gray flex items-center justify-center mx-auto mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
                                        <circle cx="11" cy="11" r="8" />
                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                    </svg>
                                </div>
                                <h3 className="font-heading text-lg font-semibold text-carbon mb-2">No se encontraron productos</h3>
                                <p className="text-text-muted text-sm mb-4">Intenta ajustar los filtros para ver más resultados.</p>
                                <button
                                    onClick={clearAllFilters}
                                    className="px-6 py-2.5 rounded-lg bg-carbon text-white text-sm font-medium hover:bg-carbon-light transition-colors"
                                >
                                    Limpiar filtros
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
