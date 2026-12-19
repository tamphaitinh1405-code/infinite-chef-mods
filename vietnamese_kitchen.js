// Custom Kitchen Mod for Infinite Chef
// Includes: Lemongrass (Sả), Curry Powder (Bột cà ri), White Chocolate (Chocolate trắng),
// Fish Sauce (Nước mắm), Rice Paper (Bánh tráng), Pho Noodles (Bánh phở)

ingredients.lemongrass = {
    color: "#9db35b",
    type: "spice",
    keywords: ["sa", "xa", "herb", "vietnam", "vietnamese", "lemongrass"],
    reactions: {
        water: { set1: "lemongrass_broth", tempMin: 80 },
        beer: { set2: "aromatic_beer", tempMin: 75 },
        crab: { set2: "steamed_crab", tempMin: 85 }
    }
};

ingredients.curry_powder = {
    color: "#d4941a",
    type: "spice",
    keywords: ["bot ca ri", "ca ri", "curry", "spice", "powder"],
    reactions: {
        water: { set1: "curry_broth", tempMin: 75 },
        milk: { set1: "curry_sauce", tempMin: 70 },
        coconut_milk: { set1: "curry_sauce", tempMin: 70 }
    }
};

ingredients.white_chocolate = {
    color: "#f5ebd6",
    type: "sweet",
    keywords: ["chocolate trang", "socola trang", "white chocolate", "chocolate", "sweet"],
    reactions: {
        milk: { set1: "white_hot_chocolate", tempMin: 60 },
        cream: { set1: "white_chocolate_ganache", tempMin: 55 }
    },
    meltingPoint: 32,
    melted: "melted_white_chocolate"
};

ingredients.melted_white_chocolate = {
    color: "#ede0c4",
    type: "liquid",
    hidden: true,
    keywords: ["melted chocolate", "white chocolate"]
};

ingredients.white_hot_chocolate = {
    color: "#f2e7d0",
    type: "liquid",
    hidden: true,
    keywords: ["hot chocolate", "drink", "sweet"]
};

ingredients.white_chocolate_ganache = {
    color: "#f7efdc",
    type: "liquid",
    hidden: true,
    keywords: ["ganache", "cream", "dessert"]
};

ingredients.curry_broth = {
    color: "#c97d10",
    type: "liquid",
    hidden: true,
    keywords: ["curry", "soup", "broth"]
};

ingredients.curry_sauce = {
    color: "#d9911e",
    type: "liquid",
    hidden: true,
    keywords: ["curry", "sauce", "ca ri"]
};

ingredients.lemongrass_broth = {
    color: "#b8c77b",
    type: "liquid",
    hidden: true,
    keywords: ["broth", "nuoc sa", "lemongrass"]
};

ingredients.aromatic_beer = {
    color: "#d9a036",
    type: "liquid",
    hidden: true,
    keywords: ["beer", "bia sa", "steamed"]
};

ingredients.fish_sauce = {
    color: "#7a3b10",
    type: "liquid",
    keywords: ["nuoc mam", "sauce", "vietnam", "umami"],
    reactions: {
        lime_juice: { set1: "nuoc_cham" },
        chili: { set1: "spicy_fish_sauce" }
    }
};

ingredients.rice_paper = {
    color: "#f2efe9",
    type: "wrap",
    keywords: ["banh trang", "spring roll", "vietnam"],
    reactions: {
        water: { set1: "wet_rice_paper" }
    }
};

ingredients.pho_noodles = {
    color: "#f7f4eb",
    type: "noodle",
    keywords: ["pho", "banh pho", "rice noodle", "vietnam"],
    reactions: {
        broth: { set1: "pho_bowl", tempMin: 85 }
    }
};

ingredients.nuoc_cham = {
    color: "#b85d19",
    type: "liquid",
    hidden: true,
    keywords: ["dipping sauce", "nuoc cham", "vietnam"]
};

ingredients.pho_bowl = {
    color: "#c9975b",
    type: "dish",
    hidden: true,
    keywords: ["pho", "soup", "vietnam"]
};
