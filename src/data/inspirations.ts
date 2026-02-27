export interface Inspiration {
    id: string;
    title: string;
    room: string;
    image: string;
    products: string[];
}

export const inspirations: Inspiration[] = [
    {
        id: "1",
        title: "Baño Minimalista con Mármol",
        room: "Baño",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
        products: ["1", "8"],
    },
    {
        id: "2",
        title: "Cocina Industrial Moderna",
        room: "Cocina",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
        products: ["2", "7"],
    },
    {
        id: "3",
        title: "Sala Nórdica con Piso de Madera",
        room: "Sala",
        image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80",
        products: ["3"],
    },
    {
        id: "4",
        title: "Terraza Contemporánea",
        room: "Exterior",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        products: ["6"],
    },
    {
        id: "5",
        title: "Lobby de Hotel de Lujo",
        room: "Lobby",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
        products: ["5", "12"],
    },
    {
        id: "6",
        title: "Recámara Acogedora",
        room: "Recámara",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
        products: ["3"],
    },
    {
        id: "7",
        title: "Baño Terrazo Artesanal",
        room: "Baño",
        image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80",
        products: ["4", "11"],
    },
    {
        id: "8",
        title: "Cocina Clásica Renovada",
        room: "Cocina",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
        products: ["12", "11"],
    },
];
