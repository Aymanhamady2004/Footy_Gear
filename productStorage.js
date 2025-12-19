const ProductDatabase = {

    categories: {
        FOOTBALLS: 'footballs',
        SHOES: 'football shoes',
        JERSEYS: 'club jerseys'
    },


    products: {
        footballs: [
            { name: 'Nike Premier League Strike', price: 29 },
            { name: 'Adidas Champions League Ball', price: 42 },
            { name: 'Puma LaLiga Accelerate', price: 35.},
            { name: 'Nike Flight Official Match Ball', price: 38},
            { name: 'Adidas Tango Street', price: 25},
            { name: 'Puma Orbita Serie A', price: 45 },
            { name: 'Nike Academy Team Ball', price: 22 },
            { name: 'Adidas World Cup Qatar Ball', price: 55 }
        ],
        
        shoes: [
            { name: 'Nike Mercurial Vapor 15 Elite', price: 279},
            { name: 'Adidas Predator Elite FG', price: 249 },
            { name: 'Puma Future Ultimate FG/AG', price: 199 },
            { name: 'Nike Phantom GX Elite', price: 269 },
            { name: 'Adidas X Speedportal Elite', price: 259 },
            { name: 'Nike Tiempo Legend 10 Elite', price: 289 },
            { name: 'Puma King Ultimate FG', price: 219 },
            { name: 'Adidas Copa Pure Elite', price: 239 }
        ],
        
        jerseys: [
            { name: 'Manchester United Home 24/25', price: 89},
            { name: 'Real Madrid Away Kit', price: 95 },
            { name: 'Barcelona Home Jersey', price: 92},
            { name: 'Bayern Munich Third Kit', price: 88},
            { name: 'Liverpool FC Home Jersey', price: 90 },
            { name: 'PSG Away Kit 24/25', price: 94},
            { name: 'Manchester City Home', price: 91 },
            { name: 'Juventus Classic Jersey', price: 85 }
        ]
    },

    getAllProducts() {
        const allProducts = [];

        this.products.footballs.forEach(product => {
            allProducts.push({
                type: this.categories.FOOTBALLS,
                name: product.name,
                price: product.price
            });
        });

        this.products.shoes.forEach(product => {
            allProducts.push({
                type: this.categories.SHOES,
                name: product.name,
                price: product.price
            });
        });

        this.products.jerseys.forEach(product => {
            allProducts.push({
                type: this.categories.JERSEYS,
                name: product.name,
                price: product.price
            });
        });

        return allProducts;
    },

    getByCategory(category) {
        return this.getAllProducts().filter(product => product.type === category);
    },

    findByName(name) {
        return this.getAllProducts().find(
            product => product.name.toLowerCase().includes(name.toLowerCase())
        );
    },

    getByPriceRange(minPrice, maxPrice) {
        return this.getAllProducts().filter(
            product => product.price >= minPrice && product.price <= maxPrice
        );
    },

    sort(products, sortBy = 'name', order = 'asc') {
        const sorted = [...products];
        
        sorted.sort((a, b) => {
            if (sortBy === 'name') {
                return order === 'asc' 
                    ? a.name.localeCompare(b.name)
                    : b.name.localeCompare(a.name);
            } else if (sortBy === 'price') {
                return order === 'asc' 
                    ? a.price - b.price
                    : b.price - a.price;
            }
            return 0;
        });

        return sorted;
    },

    getStats() {
        const all = this.getAllProducts();
        const prices = all.map(p => p.price);
        
        return {
            total: all.length,
            categories: {
                footballs: this.products.footballs.length,
                shoes: this.products.shoes.length,
                jerseys: this.products.jerseys.length
            },
            prices: {
                min: Math.min(...prices),
                max: Math.max(...prices),
                average: prices.reduce((a, b) => a + b, 0) / prices.length
            }
        };
    }
};

function productStorage() {
    return ProductDatabase.getAllProducts();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ProductDatabase,
        productStorage
    };
}