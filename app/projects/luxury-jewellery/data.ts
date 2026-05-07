export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    image: string;
    description: string;
    material: string;
    rating: number;
    reviews: number;
    inStock: boolean;
}

export const products: Product[] = [
    // ── RINGS ──────────────────────────────────────────────────────
    {
        id: "ring-1",
        name: "Eternity Diamond Ring",
        category: "Rings",
        price: 25000,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
        description: "A stunning eternity ring featuring brilliant-cut diamonds set in 18k white gold. Symbolises everlasting love.",
        material: "18k White Gold, Diamond",
        rating: 4.9,
        reviews: 124,
        inStock: true
    },
    {
        id: "ring-2",
        name: "Classic Solitaire Ring",
        category: "Rings",
        price: 29999,
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop",
        description: "A timeless classic. A single flawless diamond on a delicate 18k yellow gold band.",
        material: "18k Yellow Gold, Diamond",
        rating: 4.8,
        reviews: 89,
        inStock: true
    },
    {
        id: "ring-3",
        name: "Rose Gold Twist Ring",
        category: "Rings",
        price: 12500,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
        description: "A delicate twisted band in warm rose gold. Perfect for everyday wear.",
        material: "18k Rose Gold",
        rating: 4.7,
        reviews: 67,
        inStock: true
    },
    {
        id: "ring-4",
        name: "Pearl Accent Ring",
        category: "Rings",
        price: 18999,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
        description: "A lustrous freshwater pearl set in a minimalist 14k gold band.",
        material: "14k Gold, Freshwater Pearl",
        rating: 4.6,
        reviews: 45,
        inStock: true
    },
    {
        id: "ring-5",
        name: "Stackable Diamond Band",
        category: "Rings",
        price: 15000,
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop",
        description: "Slim diamond-studded band designed to be worn alone or stacked.",
        material: "18k White Gold, Diamond",
        rating: 4.8,
        reviews: 102,
        inStock: true
    },
    // ── NECKLACES ──────────────────────────────────────────────────
    {
        id: "necklace-1",
        name: "Pearl Drop Necklace",
        category: "Necklaces",
        price: 18500,
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop",
        description: "An elegant freshwater pearl suspended from a delicate 14k gold chain.",
        material: "14k Gold, Freshwater Pearl",
        rating: 4.7,
        reviews: 56,
        inStock: true
    },
    {
        id: "necklace-2",
        name: "Sapphire Pendant",
        category: "Necklaces",
        price: 22000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
        description: "A deep blue sapphire pendant surrounded by a halo of small diamonds, set in platinum.",
        material: "Platinum, Sapphire, Diamond",
        rating: 4.9,
        reviews: 112,
        inStock: true
    },
    {
        id: "necklace-3",
        name: "Layered Gold Chain",
        category: "Necklaces",
        price: 14999,
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop",
        description: "Three delicate gold chains worn together for a modern layered look.",
        material: "14k Yellow Gold",
        rating: 4.6,
        reviews: 78,
        inStock: true
    },
    {
        id: "necklace-4",
        name: "Diamond Bar Necklace",
        category: "Necklaces",
        price: 19999,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop",
        description: "A sleek horizontal diamond bar pendant on a fine 18k gold chain.",
        material: "18k Gold, Diamond",
        rating: 4.8,
        reviews: 93,
        inStock: true
    },
    {
        id: "necklace-5",
        name: "Emerald Teardrop Pendant",
        category: "Necklaces",
        price: 27500,
        image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop",
        description: "A vivid emerald teardrop framed in 18k gold with diamond accents.",
        material: "18k Gold, Emerald, Diamond",
        rating: 4.9,
        reviews: 41,
        inStock: true
    },
    // ── BRACELETS ──────────────────────────────────────────────────
    {
        id: "bracelet-1",
        name: "Diamond Tennis Bracelet",
        category: "Bracelets",
        price: 28000,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
        description: "A continuous line of sparkling diamonds set in 18k white gold. A timeless luxury piece.",
        material: "18k White Gold, Diamond",
        rating: 4.9,
        reviews: 201,
        inStock: true
    },
    {
        id: "bracelet-2",
        name: "Gold Charm Bracelet",
        category: "Bracelets",
        price: 15000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
        description: "A playful 18k gold charm bracelet with star, moon, and heart charms.",
        material: "18k Yellow Gold",
        rating: 4.6,
        reviews: 78,
        inStock: true
    },
    {
        id: "bracelet-3",
        name: "Rose Gold Bangle Set",
        category: "Bracelets",
        price: 19999,
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
        description: "A set of three slim rose gold bangles, perfect for stacking.",
        material: "18k Rose Gold",
        rating: 4.7,
        reviews: 55,
        inStock: true
    },
    {
        id: "bracelet-4",
        name: "Sapphire Cuff Bracelet",
        category: "Bracelets",
        price: 26500,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
        description: "A bold open cuff bracelet featuring a row of blue sapphires.",
        material: "18k White Gold, Sapphire",
        rating: 4.8,
        reviews: 33,
        inStock: true
    },
    {
        id: "bracelet-5",
        name: "Pearl Link Bracelet",
        category: "Bracelets",
        price: 13500,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
        description: "Lustrous freshwater pearls linked with 14k gold in a classic bracelet.",
        material: "14k Gold, Freshwater Pearl",
        rating: 4.5,
        reviews: 49,
        inStock: true
    },
    // ── EARRINGS ──────────────────────────────────────────────────
    {
        id: "earring-1",
        name: "Diamond Stud Earrings",
        category: "Earrings",
        price: 21000,
        image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=80&w=800&auto=format&fit=crop",
        description: "Classic diamond stud earrings set in 18k white gold. An essential for every jewellery box.",
        material: "18k White Gold, Diamond",
        rating: 4.8,
        reviews: 156,
        inStock: true
    },
    {
        id: "earring-2",
        name: "Emerald Drop Earrings",
        category: "Earrings",
        price: 26500,
        image: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=800&auto=format&fit=crop",
        description: "Stunning emerald drop earrings accented with diamonds, set in 18k yellow gold.",
        material: "18k Yellow Gold, Emerald, Diamond",
        rating: 4.7,
        reviews: 45,
        inStock: true
    },
    {
        id: "earring-3",
        name: "Gold Hoop Earrings",
        category: "Earrings",
        price: 10999,
        image: "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?q=80&w=800&auto=format&fit=crop",
        description: "Sleek polished gold hoops in a modern medium size. Effortlessly versatile.",
        material: "18k Yellow Gold",
        rating: 4.6,
        reviews: 88,
        inStock: true
    },
    {
        id: "earring-4",
        name: "Pearl Drop Earrings",
        category: "Earrings",
        price: 14500,
        image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=80&w=800&auto=format&fit=crop",
        description: "Elegant freshwater pearls suspended from 14k gold hooks.",
        material: "14k Gold, Freshwater Pearl",
        rating: 4.8,
        reviews: 72,
        inStock: true
    },
    {
        id: "earring-5",
        name: "Ruby Chandelier Earrings",
        category: "Earrings",
        price: 29500,
        image: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=800&auto=format&fit=crop",
        description: "Statement chandelier earrings with rubies and diamonds set in 18k gold.",
        material: "18k Gold, Ruby, Diamond",
        rating: 4.9,
        reviews: 38,
        inStock: true
    },
];

export const categories = ["All", "Rings", "Necklaces", "Bracelets", "Earrings"];
