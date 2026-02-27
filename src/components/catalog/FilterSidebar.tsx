"use client";

import { filterOptions } from "@/data/products";

interface FilterSidebarProps {
    selectedColor: string;
    selectedFormat: string;
    selectedMaterial: string;
    selectedStyle: string;
    selectedArea: string;
    onColorChange: (color: string) => void;
    onFormatChange: (format: string) => void;
    onMaterialChange: (material: string) => void;
    onStyleChange: (style: string) => void;
    onAreaChange: (area: string) => void;
    onClearAll: () => void;
    mobileOpen: boolean;
    onMobileClose: () => void;
}

export default function FilterSidebar({
    selectedColor,
    selectedFormat,
    selectedMaterial,
    selectedStyle,
    selectedArea,
    onColorChange,
    onFormatChange,
    onMaterialChange,
    onStyleChange,
    onAreaChange,
    onClearAll,
    mobileOpen,
    onMobileClose,
}: FilterSidebarProps) {
    const hasFilters = selectedColor || selectedFormat || selectedMaterial || selectedStyle || selectedArea;

    const content = (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="font-heading text-lg font-semibold text-carbon">Filtros</h3>
                {hasFilters && (
                    <button
                        onClick={onClearAll}
                        className="text-slate-blue text-sm font-medium hover:underline"
                    >
                        Limpiar todo
                    </button>
                )}
            </div>

            {/* Color */}
            <div>
                <h4 className="text-sm font-semibold text-carbon mb-3 uppercase tracking-wider">Color</h4>
                <div className="flex flex-wrap gap-2">
                    {filterOptions.colors.map((color) => (
                        <button
                            key={color.name}
                            onClick={() => onColorChange(selectedColor === color.name ? "" : color.name)}
                            className={`w-8 h-8 rounded-full border-2 transition-all duration-200 hover:scale-110 ${selectedColor === color.name
                                    ? "border-slate-blue ring-2 ring-slate-blue/30 scale-110"
                                    : "border-border"
                                }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                        />
                    ))}
                </div>
            </div>

            {/* Format */}
            <div>
                <h4 className="text-sm font-semibold text-carbon mb-3 uppercase tracking-wider">Formato</h4>
                <div className="flex flex-wrap gap-2">
                    {filterOptions.formats.map((format) => (
                        <button
                            key={format}
                            onClick={() => onFormatChange(selectedFormat === format ? "" : format)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${selectedFormat === format
                                    ? "bg-carbon text-white"
                                    : "bg-warm-gray text-text-secondary hover:bg-warm-beige"
                                }`}
                        >
                            {format}
                        </button>
                    ))}
                </div>
            </div>

            {/* Material */}
            <div>
                <h4 className="text-sm font-semibold text-carbon mb-3 uppercase tracking-wider">Material</h4>
                <div className="space-y-1.5">
                    {filterOptions.materials.slice(0, 3).map((mat) => (
                        <button
                            key={mat}
                            onClick={() => onMaterialChange(selectedMaterial === mat ? "" : mat)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${selectedMaterial === mat
                                    ? "bg-carbon text-white font-medium"
                                    : "text-text-secondary hover:bg-warm-gray"
                                }`}
                        >
                            {mat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Style */}
            <div>
                <h4 className="text-sm font-semibold text-carbon mb-3 uppercase tracking-wider">Estilo</h4>
                <div className="flex flex-wrap gap-2">
                    {filterOptions.styles.map((style) => (
                        <button
                            key={style}
                            onClick={() => onStyleChange(selectedStyle === style ? "" : style)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${selectedStyle === style
                                    ? "bg-carbon text-white"
                                    : "bg-warm-gray text-text-secondary hover:bg-warm-beige"
                                }`}
                        >
                            {style}
                        </button>
                    ))}
                </div>
            </div>

            {/* Area */}
            <div>
                <h4 className="text-sm font-semibold text-carbon mb-3 uppercase tracking-wider">Área de uso</h4>
                <div className="flex flex-wrap gap-2">
                    {filterOptions.areas.map((area) => (
                        <button
                            key={area}
                            onClick={() => onAreaChange(selectedArea === area ? "" : area)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${selectedArea === area
                                    ? "bg-slate-blue text-white"
                                    : "bg-warm-gray text-text-secondary hover:bg-warm-beige"
                                }`}
                        >
                            {area}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-24">{content}</div>
            </aside>

            {/* Mobile filter drawer */}
            {mobileOpen && (
                <div className="fixed inset-0 z-40 lg:hidden animate-fade-in">
                    <div className="absolute inset-0 bg-overlay" onClick={onMobileClose} />
                    <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-warm-white shadow-2xl overflow-y-auto p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-heading text-lg font-semibold">Filtros</h3>
                            <button onClick={onMobileClose} className="p-2 hover:bg-warm-gray rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>
                        {content}
                    </div>
                </div>
            )}
        </>
    );
}
