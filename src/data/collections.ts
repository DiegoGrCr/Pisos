export interface Collection {
    id: string;
    slug: string;
    name: string;
    description: string;
    image: string;
    productCount: number;
}

export const collections: Collection[] = [
    {
        id: "1",
        slug: "marmoles-premium",
        name: "Mármoles Premium",
        description: "La máxima expresión de lujo. Porcelánicos que replican fielmente los mármoles más exclusivos del mundo.",
        image: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=800&q=80",
        productCount: 3,
    },
    {
        id: "2",
        slug: "urbana",
        name: "Urbana",
        description: "Líneas limpias y acabados industriales. Para quienes buscan un estilo cosmopolita y contemporáneo.",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
        productCount: 2,
    },
    {
        id: "3",
        slug: "maderas",
        name: "Maderas",
        description: "La calidez de la madera con la durabilidad del porcelánico. Texturas realistas que invitan al confort.",
        image: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80",
        productCount: 2,
    },
    {
        id: "4",
        slug: "artesanal",
        name: "Artesanal",
        description: "Diseños con alma. Terrazos, zellige y acabados hechos a mano para espacios con personalidad.",
        image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
        productCount: 2,
    },
    {
        id: "5",
        slug: "exteriores",
        name: "Exteriores",
        description: "Resistencia y belleza para tus espacios al aire libre. Antiderrapante y resistente a la intemperie.",
        image: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80",
        productCount: 2,
    },
    {
        id: "6",
        slug: "mosaicos",
        name: "Mosaicos",
        description: "Formatos especiales que rompen con lo convencional. Hexagonales, chevron y patrones geométricos.",
        image: "https://images.unsplash.com/photo-1600566752229-250ed79470f8?w=800&q=80",
        productCount: 1,
    },
];
