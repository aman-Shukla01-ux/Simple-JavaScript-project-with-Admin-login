const products = [
    // Electronics
    {
        id: 1,
        name: 'Premium Wireless Headphones',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Electronics',
        description: 'High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality.'
    },
    {
        id: 2,
        name: 'Smart 4K TV - 55"',
        price: 699.99,
        image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Electronics',
        description: 'Ultra HD Smart TV with HDR, built-in voice assistant, and seamless streaming capabilities.'
    },
    {
        id: 3,
        name: 'Professional Camera Kit',
        price: 1299.99,
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Electronics',
        description: 'Professional-grade digital camera with 24.2MP sensor, 4K video recording, and included lens kit.'
    },

    // Fashion
    {
        id: 4,
        name: 'Designer Leather Handbag',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Fashion',
        description: 'Genuine leather designer handbag with gold-tone hardware and multiple compartments.'
    },
    {
        id: 5,
        name: 'Premium Wool Coat',
        price: 249.99,
        image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Fashion',
        description: 'Luxurious wool-blend winter coat with classic design and modern silhouette.'
    },
    {
        id: 6,
        name: 'Designer Sunglasses',
        price: 159.99,
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Fashion',
        description: 'Premium UV-protected sunglasses with polarized lenses and designer frame.'
    },

    // Home & Living
    {
        id: 7,
        name: 'Modern Coffee Table',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Home & Living',
        description: 'Contemporary coffee table with tempered glass top and solid wood base.'
    },
    {
        id: 8,
        name: 'Smart Home Security System',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1558002038-76f45789c4a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Home & Living',
        description: 'Complete home security system with HD cameras, motion sensors, and smartphone integration.'
    },
    {
        id: 9,
        name: 'Luxury Bedding Set',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Home & Living',
        description: '1000-thread-count Egyptian cotton bedding set with duvet cover and pillow shams.'
    },

    // Books
    {
        id: 10,
        name: 'Bestselling Novel Collection',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Books',
        description: 'Collection of five award-winning contemporary novels in hardcover edition.'
    },
    {
        id: 11,
        name: 'Cooking Masterclass Book',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Books',
        description: 'Comprehensive cookbook featuring 150+ gourmet recipes from world-renowned chefs.'
    },
    {
        id: 12,
        name: 'Art & Photography Book',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1576872381149-7847515ce5d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Books',
        description: 'Large-format art book showcasing contemporary photography and visual arts.'
    },

    // Fitness
    {
        id: 13,
        name: 'Smart Fitness Watch',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Fitness',
        description: 'Advanced fitness tracker with heart rate monitoring, GPS, and workout analytics.'
    },
    {
        id: 14,
        name: 'Premium Yoga Mat',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1592432678016-972c419abb58?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Fitness',
        description: 'Eco-friendly, non-slip yoga mat with perfect cushioning and carrying strap.'
    },
    {
        id: 15,
        name: 'Adjustable Dumbbell Set',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1586401100295-7a8096fd231a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        category: 'Fitness',
        description: 'Space-saving adjustable dumbbells with quick-change weight system (5-50 lbs each).'
    }
];