// Products Management for Fashion Bloom

// Sample product database
const PRODUCTS_DATABASE = {
    digitalWatches: [
        {
            id: 1,
            name: 'Premium Digital Watch',
            price: 299.99,
            originalPrice: 399.99,
            image: 'assets/images/products/digital_watches/digital_watch_1.jpg',
            images: [
                'assets/images/products/digital_watches/digital_watch_1.jpg',
                'assets/images/products/digital_watches/digital_watch_2.jpg'
            ],
            rating: 4.8,
            reviews: 124,
            description: 'Advanced digital watch with smart features, water resistance, and long battery life.',
            features: ['Water Resistant', 'Smart Notifications', '30-day Battery', 'GPS Tracking'],
            category: 'digital-watches',
            inStock: true,
            stockCount: 15
        },
        {
            id: 2,
            name: 'Sport Digital Watch',
            price: 199.99,
            originalPrice: 249.99,
            image: 'assets/images/products/digital_watches/digital_watch_3.jpg',
            images: [
                'assets/images/products/digital_watches/digital_watch_3.jpg',
                'assets/images/products/digital_watches/digital_watch_4.jpg'
            ],
            rating: 4.6,
            reviews: 89,
            description: 'Rugged digital watch perfect for sports and outdoor activities.',
            features: ['Shock Resistant', 'Stopwatch', 'Alarm', 'Backlight'],
            category: 'digital-watches',
            inStock: true,
            stockCount: 23
        }
    ],
    normalWatches: [
        {
            id: 3,
            name: 'Classic Analog Watch',
            price: 399.99,
            originalPrice: 499.99,
            image: 'assets/images/products/normal_watches/normal_watch_1.jpg',
            images: [
                'assets/images/products/normal_watches/normal_watch_1.jpg',
                'assets/images/products/normal_watches/normal_watch_2.jpg'
            ],
            rating: 4.9,
            reviews: 156,
            description: 'Elegant analog watch with premium materials and timeless design.',
            features: ['Stainless Steel', 'Sapphire Crystal', 'Water Resistant', 'Swiss Movement'],
            category: 'normal-watches',
            inStock: true,
            stockCount: 8
        },
        {
            id: 4,
            name: 'Luxury Timepiece',
            price: 599.99,
            originalPrice: 799.99,
            image: 'assets/images/products/normal_watches/normal_watch_4.jpg',
            images: [
                'assets/images/products/normal_watches/normal_watch_4.jpg',
                'assets/images/products/normal_watches/normal_watch_6.webp'
            ],
            rating: 4.9,
            reviews: 134,
            description: 'Premium luxury watch with exceptional craftsmanship and attention to detail.',
            features: ['18K Gold Plated', 'Automatic Movement', 'Leather Strap', 'Limited Edition'],
            category: 'normal-watches',
            inStock: true,
            stockCount: 3
        }
    ],
    bracelets: [
        {
            id: 5,
            name: 'Elegant Crystal Bracelet',
            price: 149.99,
            originalPrice: 199.99,
            image: 'assets/images/products/bracelets/bracelet_1.jpg',
            images: [
                'assets/images/products/bracelets/bracelet_1.jpg',
                'assets/images/products/bracelets/bracelet_2.jpg'
            ],
            rating: 4.7,
            reviews: 78,
            description: 'Beautiful crystal bracelet with healing properties and elegant design.',
            features: ['Natural Crystals', 'Adjustable Size', 'Healing Properties', 'Gift Box Included'],
            category: 'bracelets',
            inStock: true,
            stockCount: 12
        },
        {
            id: 6,
            name: 'Designer Bracelet',
            price: 229.99,
            originalPrice: 299.99,
            image: 'assets/images/products/bracelets/bracelet_8.jpg',
            images: [
                'assets/images/products/bracelets/bracelet_8.jpg',
                'assets/images/products/bracelets/bracelet_6.jpg'
            ],
            rating: 4.6,
            reviews: 45,
            description: 'Sophisticated designer bracelet with intricate metalwork and premium finish.',
            features: ['Designer Collection', 'Premium Materials', 'Handcrafted', 'Lifetime Warranty'],
            category: 'bracelets',
            inStock: true,
            stockCount: 7
        }
    ],
    goldChains: [
        {
            id: 7,
            name: 'Gold Chain Necklace',
            price: 399.99,
            originalPrice: 499.99,
            image: 'assets/images/products/gold_chains/gold_chain_1.jpg',
            images: [
                'assets/images/products/gold_chains/gold_chain_1.jpg',
                'assets/images/products/gold_chains/gold_chain_2.jpg'
            ],
            rating: 4.8,
            reviews: 92,
            description: 'Luxurious gold-plated stainless steel chain with superior durability.',
            features: ['18K Gold Plated', 'Stainless Steel Core', 'Tarnish Resistant', 'Multiple Lengths'],
            category: 'gold-chains',
            inStock: true,
            stockCount: 18
        },
        {
            id: 8,
            name: 'Cuban Link Gold Chain',
            price: 299.99,
            originalPrice: 399.99,
            image: 'assets/images/products/gold_chains/gold_chain_3.jpg',
            images: [
                'assets/images/products/gold_chains/gold_chain_3.jpg',
                'assets/images/products/gold_chains/gold_chain_4.jpg'
            ],
            rating: 4.5,
            reviews: 67,
            description: 'Bold Cuban link chain with premium gold plating and modern style.',
            features: ['Cuban Link Design', 'Heavy Weight', 'Secure Clasp', 'Hip-Hop Style'],
            category: 'gold-chains',
            inStock: true,
            stockCount: 11
        }
    ],
    silverChains: [
        {
            id: 9,
            name: 'Silver Chain Bracelet',
            price: 179.99,
            originalPrice: 229.99,
            image: 'assets/images/products/silver_chains/silver_chain_1.jpg',
            images: [
                'assets/images/products/silver_chains/silver_chain_1.jpg',
                'assets/images/products/silver_chains/silver_chain_2.jpg'
            ],
            rating: 4.7,
            reviews: 103,
            description: 'Elegant silver-toned chain bracelet with sophisticated appeal.',
            features: ['Sterling Silver Plated', 'Adjustable Length', 'Hypoallergenic', 'Gift Ready'],
            category: 'silver-chains',
            inStock: true,
            stockCount: 14
        },
        {
            id: 10,
            name: 'Minimalist Silver Chain',
            price: 129.99,
            originalPrice: 169.99,
            image: 'assets/images/products/silver_chains/silver_chain_3.jpg',
            images: [
                'assets/images/products/silver_chains/silver_chain_3.jpg',
                'assets/images/products/silver_chains/silver_chain_4.jpg'
            ],
            rating: 4.4,
            reviews: 56,
            description: 'Clean and minimalist silver chain perfect for everyday wear.',
            features: ['Minimalist Design', 'Lightweight', 'Durable', 'Versatile Style'],
            category: 'silver-chains',
            inStock: true,
            stockCount: 20
        }
    ]
};

// Get all products as a flat array
function getAllProducts() {
    const allProducts = [];
    Object.values(PRODUCTS_DATABASE).forEach(category => {
        allProducts.push(...category);
    });
    return allProducts;
}

// Get products by category
function getProductsByCategory(category) {
    switch(category) {
        case 'digital-watches':
            return PRODUCTS_DATABASE.digitalWatches;
        case 'normal-watches':
            return PRODUCTS_DATABASE.normalWatches;
        case 'bracelets':
            return PRODUCTS_DATABASE.bracelets;
        case 'gold-chains':
            return PRODUCTS_DATABASE.goldChains;
        case 'silver-chains':
            return PRODUCTS_DATABASE.silverChains;
        default:
            return [];
    }
}

// Get product by ID
function getProductById(id) {
    const allProducts = getAllProducts();
    return allProducts.find(product => product.id === parseInt(id));
}

// Search products
function searchProducts(query) {
    const allProducts = getAllProducts();
    const searchTerm = query.toLowerCase();
    
    return allProducts.filter(product => {
        return product.name.toLowerCase().includes(searchTerm) ||
               product.description.toLowerCase().includes(searchTerm) ||
               product.features.some(feature => feature.toLowerCase().includes(searchTerm)) ||
               product.category.toLowerCase().includes(searchTerm);
    });
}

// Filter products
function filterProducts(filters) {
    let products = getAllProducts();
    
    // Filter by category
    if (filters.category && filters.category !== 'all') {
        products = getProductsByCategory(filters.category);
    }
    
    // Filter by price range
    if (filters.minPrice !== undefined) {
        products = products.filter(product => product.price >= filters.minPrice);
    }
    
    if (filters.maxPrice !== undefined) {
        products = products.filter(product => product.price <= filters.maxPrice);
    }
    
    // Filter by rating
    if (filters.minRating !== undefined) {
        products = products.filter(product => product.rating >= filters.minRating);
    }
    
    // Filter by availability
    if (filters.inStock) {
        products = products.filter(product => product.inStock);
    }
    
    return products;
}

// Sort products
function sortProducts(products, sortBy) {
    const sortedProducts = [...products];
    
    switch(sortBy) {
        case 'price-low':
            return sortedProducts.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sortedProducts.sort((a, b) => b.price - a.price);
        case 'rating':
            return sortedProducts.sort((a, b) => b.rating - a.rating);
        case 'reviews':
            return sortedProducts.sort((a, b) => b.reviews - a.reviews);
        case 'name':
            return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        case 'newest':
            return sortedProducts.sort((a, b) => b.id - a.id);
        default:
            return sortedProducts;
    }
}

// Get featured products
function getFeaturedProducts(limit = 4) {
    const allProducts = getAllProducts();
    // Return products with highest ratings
    return sortProducts(allProducts, 'rating').slice(0, limit);
}

// Get recommended products (AI simulation)
function getRecommendedProducts(userId = null, limit = 4) {
    // Simulate AI recommendations based on user behavior
    // In a real application, this would use machine learning algorithms
    
    const allProducts = getAllProducts();
    const userBehavior = getUserBehavior(userId);
    
    if (!userBehavior || userBehavior.length === 0) {
        // Return popular products for new users
        return sortProducts(allProducts, 'reviews').slice(0, limit);
    }
    
    // Simulate collaborative filtering
    const recommendedProducts = [];
    const viewedCategories = [...new Set(userBehavior.map(item => item.category))];
    
    // Recommend products from viewed categories
    viewedCategories.forEach(category => {
        const categoryProducts = getProductsByCategory(category);
        const unviewedProducts = categoryProducts.filter(product => 
            !userBehavior.some(viewed => viewed.productId === product.id)
        );
        recommendedProducts.push(...unviewedProducts.slice(0, 2));
    });
    
    // Fill remaining slots with popular products
    if (recommendedProducts.length < limit) {
        const popularProducts = sortProducts(allProducts, 'rating');
        const additionalProducts = popularProducts.filter(product => 
            !recommendedProducts.some(rec => rec.id === product.id) &&
            !userBehavior.some(viewed => viewed.productId === product.id)
        );
        recommendedProducts.push(...additionalProducts.slice(0, limit - recommendedProducts.length));
    }
    
    return recommendedProducts.slice(0, limit);
}

// Get user behavior (simulated)
function getUserBehavior(userId) {
    // In a real application, this would fetch from a database
    const behavior = localStorage.getItem('userBehavior');
    return behavior ? JSON.parse(behavior) : [];
}

// Track user behavior
function trackUserBehavior(action, productId, category) {
    const behavior = getUserBehavior();
    const timestamp = new Date().toISOString();
    
    behavior.push({
        action,
        productId: parseInt(productId),
        category,
        timestamp
    });
    
    // Keep only last 50 actions
    if (behavior.length > 50) {
        behavior.splice(0, behavior.length - 50);
    }
    
    localStorage.setItem('userBehavior', JSON.stringify(behavior));
}

// Get product recommendations based on current product
function getRelatedProducts(productId, limit = 4) {
    const currentProduct = getProductById(productId);
    if (!currentProduct) return [];
    
    // Get products from the same category
    const categoryProducts = getProductsByCategory(currentProduct.category);
    const relatedProducts = categoryProducts.filter(product => product.id !== productId);
    
    // Sort by rating and return limited results
    return sortProducts(relatedProducts, 'rating').slice(0, limit);
}

// Calculate discount percentage
function getDiscountPercentage(originalPrice, currentPrice) {
    if (!originalPrice || originalPrice <= currentPrice) return 0;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// Check if product is on sale
function isOnSale(product) {
    return product.originalPrice && product.originalPrice > product.price;
}

// Get price range for category
function getPriceRange(category) {
    const products = category === 'all' ? getAllProducts() : getProductsByCategory(category);
    if (products.length === 0) return { min: 0, max: 0 };
    
    const prices = products.map(product => product.price);
    return {
        min: Math.min(...prices),
        max: Math.max(...prices)
    };
}

// Get available categories
function getCategories() {
    return [
        { id: 'digital-watches', name: 'Digital Watches', count: PRODUCTS_DATABASE.digitalWatches.length },
        { id: 'normal-watches', name: 'Classic Watches', count: PRODUCTS_DATABASE.normalWatches.length },
        { id: 'bracelets', name: 'Bracelets', count: PRODUCTS_DATABASE.bracelets.length },
        { id: 'gold-chains', name: 'Gold Chains', count: PRODUCTS_DATABASE.goldChains.length },
        { id: 'silver-chains', name: 'Silver Chains', count: PRODUCTS_DATABASE.silverChains.length }
    ];
}

// Product availability check
function checkProductAvailability(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return { available: false, message: 'Product not found' };
    
    if (!product.inStock) {
        return { available: false, message: 'Product is out of stock' };
    }
    
    if (product.stockCount < quantity) {
        return { 
            available: false, 
            message: `Only ${product.stockCount} items available` 
        };
    }
    
    return { available: true, message: 'Product is available' };
}

// Update product stock (for cart operations)
function updateProductStock(productId, quantity) {
    const allProducts = getAllProducts();
    const product = allProducts.find(p => p.id === parseInt(productId));
    
    if (product && product.stockCount >= quantity) {
        product.stockCount -= quantity;
        if (product.stockCount === 0) {
            product.inStock = false;
        }
        return true;
    }
    
    return false;
}

// Get product reviews (simulated)
function getProductReviews(productId) {
    // Simulate product reviews
    const reviews = [
        {
            id: 1,
            userId: 'user123',
            userName: 'John D.',
            rating: 5,
            comment: 'Excellent quality and fast shipping!',
            date: '2024-01-15',
            verified: true
        },
        {
            id: 2,
            userId: 'user456',
            userName: 'Sarah M.',
            rating: 4,
            comment: 'Great product, exactly as described.',
            date: '2024-01-10',
            verified: true
        }
    ];
    
    return reviews;
}

// Export functions for use in other files
window.ProductsAPI = {
    getAllProducts,
    getProductsByCategory,
    getProductById,
    searchProducts,
    filterProducts,
    sortProducts,
    getFeaturedProducts,
    getRecommendedProducts,
    getRelatedProducts,
    trackUserBehavior,
    getDiscountPercentage,
    isOnSale,
    getPriceRange,
    getCategories,
    checkProductAvailability,
    updateProductStock,
    getProductReviews
};

