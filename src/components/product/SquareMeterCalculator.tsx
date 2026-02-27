"use client";

import { useState } from "react";

interface SquareMeterCalculatorProps {
    sqmPerBox: number;
    pricePerSqm: number;
}

export default function SquareMeterCalculator({ sqmPerBox, pricePerSqm }: SquareMeterCalculatorProps) {
    const [area, setArea] = useState<string>("");
    const [waste, setWaste] = useState(10);

    const areaNum = parseFloat(area) || 0;
    const totalArea = areaNum * (1 + waste / 100);
    const boxesNeeded = Math.ceil(totalArea / sqmPerBox);
    const totalSqm = boxesNeeded * sqmPerBox;
    const totalPrice = totalSqm * pricePerSqm;

    return (
        <div className="bg-warm-gray rounded-2xl p-8">
            <h2 className="font-heading text-2xl font-bold text-carbon mb-2">Calculadora de m²</h2>
            <p className="text-text-secondary text-sm mb-6">
                Ingresa el área a cubrir y te calculamos cuántas cajas necesitas.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div>
                    <label className="text-sm font-medium text-carbon mb-2 block">
                        Área a cubrir (m²)
                    </label>
                    <input
                        type="number"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder="Ej: 25"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-border text-carbon placeholder:text-text-muted focus:outline-none focus:border-slate-blue focus:ring-2 focus:ring-slate-blue/10 transition-all"
                        min="0"
                        step="0.5"
                    />
                </div>
                <div>
                    <label className="text-sm font-medium text-carbon mb-2 block">
                        Desperdicio (%)
                    </label>
                    <div className="flex items-center gap-3">
                        {[5, 10, 15].map((pct) => (
                            <button
                                key={pct}
                                onClick={() => setWaste(pct)}
                                className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${waste === pct
                                        ? "bg-carbon text-white"
                                        : "bg-white border border-border text-text-secondary hover:border-carbon"
                                    }`}
                            >
                                {pct}%
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Results */}
            {areaNum > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in">
                    <div className="bg-white rounded-xl p-4 text-center">
                        <span className="text-text-muted text-xs uppercase tracking-wider block mb-1">Área total</span>
                        <span className="text-carbon text-xl font-bold">{totalArea.toFixed(1)}</span>
                        <span className="text-text-muted text-xs ml-1">m²</span>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-center">
                        <span className="text-text-muted text-xs uppercase tracking-wider block mb-1">Cajas</span>
                        <span className="text-carbon text-xl font-bold">{boxesNeeded}</span>
                        <span className="text-text-muted text-xs ml-1">cajas</span>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-center">
                        <span className="text-text-muted text-xs uppercase tracking-wider block mb-1">Cobertura</span>
                        <span className="text-carbon text-xl font-bold">{totalSqm.toFixed(1)}</span>
                        <span className="text-text-muted text-xs ml-1">m²</span>
                    </div>
                    <div className="bg-slate-blue rounded-xl p-4 text-center">
                        <span className="text-white/70 text-xs uppercase tracking-wider block mb-1">Costo est.</span>
                        <span className="text-white text-xl font-bold">${totalPrice.toFixed(0)}</span>
                    </div>
                </div>
            )}
        </div>
    );
}
