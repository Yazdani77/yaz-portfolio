export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    image?: string;
    isVeg: boolean;
}

export interface Restaurant {
    id: string;
    name: string;
    cuisine: string;
    rating: number;
    deliveryTime: string;
    price: string;
    offer: string;
    image: string;
    distance: string;
    popular: boolean;
    menu: MenuItem[];
}

export const restaurants: Restaurant[] = [
    {
        id: "spice-junction",
        name: "Spice Junction",
        cuisine: "North Indian, Mughlai",
        rating: 4.5,
        deliveryTime: "30-35 mins",
        price: "₹199 for two",
        offer: "50% OFF up to ₹100",
        image: "/food-north-indian.png",
        distance: "2.5 km",
        popular: true,
        menu: [
            { id: "sj-1", name: "Butter Chicken", description: "Creamy tomato gravy with tender chicken", price: 249, isVeg: false },
            { id: "sj-2", name: "Paneer Tikka Masala", description: "Grilled paneer in spicy gravy", price: 199, isVeg: true },
            { id: "sj-3", name: "Garlic Naan", description: "Soft bread with garlic butter", price: 49, isVeg: true },
            { id: "sj-4", name: "Dal Makhani", description: "Slow-cooked black lentils", price: 179, isVeg: true }
        ]
    },
    {
        id: "dosa-palace",
        name: "Dosa Palace",
        cuisine: "South Indian, Breakfast",
        rating: 4.7,
        deliveryTime: "25-30 mins",
        price: "₹149 for two",
        offer: "40% OFF up to ₹80",
        image: "/food-south-indian.png",
        distance: "1.8 km",
        popular: true,
        menu: [
            { id: "dp-1", name: "Masala Dosa", description: "Crispy crepe with potato filling", price: 129, isVeg: true },
            { id: "dp-2", name: "Idli Sambar", description: "Steamed rice cakes with lentil soup", price: 89, isVeg: true },
            { id: "dp-3", name: "Medu Vada", description: "Crispy lentil donuts", price: 99, isVeg: true }
        ]
    },
    {
        id: "la-bella-italia",
        name: "La Bella Italia",
        cuisine: "Italian, Pizza, Pasta",
        rating: 4.6,
        deliveryTime: "35-40 mins",
        price: "₹249 for two",
        offer: "60% OFF up to ₹120",
        image: "/food-italian.png",
        distance: "3.2 km",
        popular: true,
        menu: [
            { id: "lbi-1", name: "Margherita Pizza", description: "Classic cheese and tomato pizza", price: 249, isVeg: true },
            { id: "lbi-2", name: "Penne Arrabbiata", description: "Pasta in spicy tomato sauce", price: 219, isVeg: true },
            { id: "lbi-3", name: "Garlic Bread", description: "Toasted bread with garlic and herbs", price: 129, isVeg: true }
        ]
    },
    {
        id: "dragon-wok",
        name: "Dragon Wok",
        cuisine: "Chinese, Asian",
        rating: 4.4,
        deliveryTime: "30-35 mins",
        price: "₹199 for two",
        offer: "FREE DELIVERY",
        image: "/food-north-indian.png", // fallback
        distance: "2.1 km",
        popular: false,
        menu: [
            { id: "dw-1", name: "Hakka Noodles", description: "Wok-tossed noodles with veggies", price: 179, isVeg: true },
            { id: "dw-2", name: "Chilli Chicken", description: "Spicy fried chicken chunks", price: 229, isVeg: false },
            { id: "dw-3", name: "Veg Manchurian", description: "Veg dumplings in soy sauce", price: 189, isVeg: true }
        ]
    },
    {
        id: "burger-barn",
        name: "Burger Barn",
        cuisine: "Fast Food, Burgers",
        rating: 4.3,
        deliveryTime: "20-25 mins",
        price: "₹129 for two",
        offer: "50% OFF up to ₹100",
        image: "/food-italian.png", // fallback
        distance: "1.5 km",
        popular: false,
        menu: [
            { id: "bb-1", name: "Classic Chicken Burger", description: "Juicy chicken patty with fresh lettuce", price: 149, isVeg: false },
            { id: "bb-2", name: "Veggie Supreme Burger", description: "Crispy veg patty with cheese", price: 129, isVeg: true },
            { id: "bb-3", name: "French Fries", description: "Crispy golden fries", price: 89, isVeg: true }
        ]
    },
    {
        id: "sweet-treats",
        name: "Sweet Treats",
        cuisine: "Desserts, Bakery",
        rating: 4.8,
        deliveryTime: "25-30 mins",
        price: "₹149 for two",
        offer: "30% OFF up to ₹75",
        image: "/food-south-indian.png", // fallback
        distance: "2.8 km",
        popular: false,
        menu: [
            { id: "st-1", name: "Chocolate Truffle Cake", description: "Rich chocolate cake slice", price: 149, isVeg: true },
            { id: "st-2", name: "Red Velvet Cupcake", description: "Soft cupcake with cream cheese frosting", price: 99, isVeg: true },
            { id: "st-3", name: "Brownie with Ice Cream", description: "Warm brownie with vanilla ice cream", price: 179, isVeg: true }
        ]
    },
    {
        id: "hyderabad-biryani-house",
        name: "Hyderabad Biryani House",
        cuisine: "Biryani, Mughlai",
        rating: 4.9,
        deliveryTime: "35-40 mins",
        price: "₹220 for two",
        offer: "20% OFF",
        image: "/food-north-indian.png", // fallback
        distance: "4.0 km",
        popular: true,
        menu: [
            { id: "hbh-1", name: "Chicken Dum Biryani", description: "Authentic Hyderabadi chicken biryani", price: 249, isVeg: false },
            { id: "hbh-2", name: "Mutton Biryani", description: "Flavorful mutton biryani", price: 299, isVeg: false },
            { id: "hbh-3", name: "Veg Biryani", description: "Aromatic rice with mixed vegetables", price: 199, isVeg: true }
        ]
    },
    {
        id: "sushi-master",
        name: "Sushi Master",
        cuisine: "Japanese, Sushi",
        rating: 4.6,
        deliveryTime: "40-45 mins",
        price: "₹249 for two",
        offer: "10% OFF",
        image: "/food-italian.png", // fallback
        distance: "5.1 km",
        popular: false,
        menu: [
            { id: "sm-1", name: "California Roll", description: "Crab, avocado, and cucumber", price: 249, isVeg: false },
            { id: "sm-2", name: "Spicy Tuna Roll", description: "Tuna with spicy mayo", price: 279, isVeg: false },
            { id: "sm-3", name: "Veggie Roll", description: "Cucumber, avocado, and carrot", price: 199, isVeg: true }
        ]
    }
];

export const cuisines = [
    { name: "North Indian", icon: "🍛", image: "/food-north-indian.png", color: "from-orange-400 to-red-500", description: "Rich, aromatic curries" },
    { name: "South Indian", icon: "🥘", image: "/food-south-indian.png", color: "from-green-400 to-teal-500", description: "Crispy dosas & idlis" },
    { name: "Italian", icon: "🍕", image: "/food-italian.png", color: "from-red-400 to-pink-500", description: "Pizza & pasta perfection" },
    { name: "Chinese", icon: "🥡", color: "from-yellow-400 to-orange-500", description: "Wok-tossed delights" },
    { name: "Fast Food", icon: "🍔", color: "from-yellow-500 to-red-500", description: "Quick bites, big taste" },
    { name: "Desserts", icon: "🍰", color: "from-pink-400 to-purple-500", description: "Sweet indulgence" },
    { name: "Biryani", icon: "🥘", color: "from-orange-500 to-yellow-500", description: "Aromatic rice dishes" },
    { name: "Japanese", icon: "🍣", color: "from-red-500 to-pink-500", description: "Fresh sushi & more" }
];
