export const testProducts = [
  {
    id: "1",
    title: "Premium Wireless Bluetooth Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.5,
    stock: 15,
    discount: 25,
    variants: [
      {
        id: "1a",
        name: "Black",
        price: 89.99,
        stock: 8
      },
      {
        id: "1b",
        name: "White",
        price: 94.99,
        stock: 5
      },
      {
        id: "1c",
        name: "Silver",
        price: 99.99,
        stock: 2
      }
    ]
  },
  {
    id: "2",
    title: "Smart Fitness Watch with Heart Rate Monitor",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.8,
    stock: 0,
    discount: 20,
    variants: [
      {
        id: "2a",
        name: "44mm - Space Gray",
        price: 199.99,
        stock: 0
      },
      {
        id: "2b",
        name: "40mm - Rose Gold",
        price: 189.99,
        stock: 0
      },
      {
        id: "2c",
        name: "44mm - Silver",
        price: 199.99,
        stock: 0
      }
    ]
  },
  {
    id: "3",
    title: "Organic Cotton T-Shirt Collection",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    price: 29.99,
    rating: 4.3,
    stock: 25,
    variants: [
      {
        id: "3a",
        name: "Small - Navy Blue",
        price: 29.99,
        stock: 12
      },
      {
        id: "3b",
        name: "Medium - Navy Blue",
        price: 29.99,
        stock: 8
      },
      {
        id: "3c",
        name: "Large - Navy Blue",
        price: 29.99,
        stock: 5
      },
      {
        id: "3d",
        name: "Small - White",
        price: 29.99,
        stock: 0
      },
      {
        id: "3e",
        name: "Medium - White",
        price: 29.99,
        stock: 3
      },
      {
        id: "3f",
        name: "Large - White",
        price: 29.99,
        stock: 7
      }
    ]
  },
  {
    id: "4",
    title: "Professional Camera Lens 50mm f/1.4",
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500&h=500&fit=crop",
    price: 899.99,
    rating: 4.9,
    stock: 3,
    variants: [
      {
        id: "4a",
        name: "Canon EF Mount",
        price: 899.99,
        stock: 1
      },
      {
        id: "4b",
        name: "Nikon F Mount",
        price: 899.99,
        stock: 2
      },
      {
        id: "4c",
        name: "Sony E Mount",
        price: 949.99,
        stock: 0
      }
    ]
  },
  {
    id: "5",
    title: "Luxury Leather Handbag",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    price: 159.99,
    originalPrice: 199.99,
    rating: 4.6,
    stock: 8,
    discount: 20,
    variants: [
      {
        id: "5a",
        name: "Black Leather",
        price: 159.99,
        stock: 4
      },
      {
        id: "5b",
        name: "Brown Leather",
        price: 159.99,
        stock: 2
      },
      {
        id: "5c",
        name: "Cognac Leather",
        price: 169.99,
        stock: 2
      }
    ]
  },
  {
    id: "6",
    title: "Gaming Mechanical Keyboard RGB",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&h=500&fit=crop",
    price: 149.99,
    rating: 4.4,
    stock: 12,
    variants: [
      {
        id: "6a",
        name: "Cherry MX Blue",
        price: 149.99,
        stock: 5
      },
      {
        id: "6b",
        name: "Cherry MX Red",
        price: 149.99,
        stock: 4
      },
      {
        id: "6c",
        name: "Cherry MX Brown",
        price: 159.99,
        stock: 3
      }
    ]
  },
  {
    id: "7",
    title: "Artisan Coffee Beans - Single Origin",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=500&fit=crop",
    price: 24.99,
    rating: 4.7,
    stock: 1,
    variants: [
      {
        id: "7a",
        name: "Ethiopian Light Roast",
        price: 24.99,
        stock: 1
      },
      {
        id: "7b",
        name: "Colombian Medium Roast",
        price: 22.99,
        stock: 0
      },
      {
        id: "7c",
        name: "Brazilian Dark Roast",
        price: 21.99,
        stock: 0
      }
    ]
  },
  {
    id: "8",
    title: "Wireless Charging Pad",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.2,
    stock: 20,
    discount: 33,
    variants: [
      {
        id: "8a",
        name: "10W Fast Charging",
        price: 39.99,
        stock: 12
      },
      {
        id: "8b",
        name: "15W Ultra Fast",
        price: 49.99,
        stock: 8
      }
    ]
  }
];

// Products without variants for comparison
export const simpleTestProducts = [
  {
    id: "simple1",
    title: "Classic Notebook",
    image: "https://images.unsplash.com/photo-1517971129774-39b2e37fcdce?w=500&h=500&fit=crop",
    price: 12.99,
    rating: 4.1,
    stock: 50
  },
  {
    id: "simple2",
    title: "Vintage Sunglasses",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.4,
    stock: 0,
    discount: 31
  }
]; 