"use client";

import { useState } from "react";

interface ImageGalleryProps {
    images: string[];
    alt: string;
}

export default function ImageGallery({ images, alt }: ImageGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square rounded-2xl overflow-hidden bg-warm-gray">
                <img
                    src={images[activeIndex]}
                    alt={alt}
                    className="w-full h-full object-cover transition-opacity duration-300"
                />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="flex gap-3">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 ${index === activeIndex
                                    ? "border-slate-blue ring-2 ring-slate-blue/20"
                                    : "border-transparent hover:border-border opacity-70 hover:opacity-100"
                                }`}
                        >
                            <img
                                src={image}
                                alt={`${alt} - Vista ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
