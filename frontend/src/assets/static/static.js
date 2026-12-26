export const products = [
  {
    _id: "1",
    name: "Wireless Mouse",
    description: "Ergonomic 2.4GHz wireless mouse with adjustable DPI.",
    brand: { _id: "66fabc1234567890abcdef01", name: "LogiTech" },
    price: 1499,
    category: [{ _id: "66fabc1234567890abcdea11", name: "Accessories" }],
    image: [
      "http://localhost:8000/public//uploads//images//1756827182709-782165908-logo-dark.png",
    ],
    isActive: true,
    stock: 120,
  },
  {
    _id: "2",
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with blue switches.",
    brand: { _id: "66fabc1234567890abcdef02", name: "Corsair" },
    price: 7499,
    category: [{ _id: "66fabc1234567890abcdea12", name: "Peripherals" }],
    image: [
      "http://localhost:8000/public\\uploads\\images\\1757345099890-675992362-product1.jpg",
    ],
    isActive: true,
    stock: 60,
  },
  {
    _id: "3",
    name: "Gaming Headset",
    description: "Surround sound gaming headset with noise-cancel mic.",
    brand: { _id: "66fabc1234567890abcdef02", name: "Corsair" },
    price: 4999,
    category: [{ _id: "66fabc1234567890abcdea12", name: "Peripherals" }],
    image: [
      "http://localhost:8000/public//uploads//images//1756827182709-782165908-logo-dark.png",
    ],
    isActive: true,
    stock: 45,
  },
  {
    _id: "4",
    name: "USB-C Charger",
    description: "65W fast charger with dual USB-C ports for laptops & phones.",
    brand: { _id: "66fabc1234567890abcdef01", name: "LogiTech" },
    price: 2999,
    category: [{ _id: "66fabc1234567890abcdea11", name: "Accessories" }],
    image: [
      "http://localhost:8000/public\\uploads\\images\\1757345099890-675992362-product1.jpg",
    ],
    isActive: true,
    stock: 150,
  },
  {
    _id: "5",
    name: "4K Monitor",
    description: "27-inch 4K UHD monitor with HDR and slim bezels.",
    brand: { _id: "66fabc1234567890abcdef03", name: "Acer" },
    price: 59999,
    category: [{ _id: "66fabc1234567890abcdea13", name: "Monitors" }],
    image: [
      "http://localhost:8000/public\\uploads\\images\\1757345099890-675992362-product1.jpg",
    ],
    isActive: true,
    stock: 20,
  },
];

export const categories = [
  {
    _id: 1,
    name: "Electronics",
    description: "Latest gadgets, smartphones, laptops and tech accessories",
    image:
      "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
  },
  {
    _id: 2,
    name: "Fashion",
    description: "Trendy clothing, shoes and accessories for all seasons",
    image:
      "https://images.unsplash.com/photo-1525299374597-911581e1bdef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
  },
  {
    _id: 3,
    name: "Home & Kitchen",
    description: "Furniture, appliances and decor to make your house a home",
    image:
      "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
  },
  {
    _id: 4,
    name: "Books",
    description: "Best sellers, classics, and educational books for all ages",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
  },
  {
    _id: 5,
    name: "Sports",
    description:
      "Equipment and apparel for your favorite sports and activities",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
  },
  {
    _id: 6,
    name: "Beauty",
    description: "Skincare, makeup, haircare and personal grooming products",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
  },
  {
    _id: 7,
    name: "Toys & Games",
    description: "Fun and educational toys for kids and family games",
    image:
      "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
  },
  {
    _id: 8,
    name: "Food & Grocery",
    description: "Fresh produce, pantry staples and specialty foods",
    image:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
  },
  {
    _id: 9,
    name: "Health",
    description: "Vitamins, supplements and wellness products",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
  },
];

export const brands = [
  {
    _id: 1,
    name: "Apple",
    image: "https://dummyimage.com/400x300/000/fff&text=Apple+MacBook",
    description:
      "Apple Inc. is a leading technology company known for its iPhones, Mac computers, and innovative ecosystem.",
  },
  {
    _id: 2,
    name: "Samsung",
    image: "https://dummyimage.com/400x300/000/fff&text=Samsung+Galaxy",
    description:
      "Samsung is a South Korean multinational company offering electronics, smartphones, appliances, and more.",
  },
  {
    _id: 3,
    name: "Sony",
    image: "https://dummyimage.com/400x300/000/fff&text=Sony+PlayStation",
    description:
      "Sony Corporation specializes in electronics, gaming (PlayStation), and entertainment content like music and movies.",
  },
  {
    _id: 4,
    name: "Dell",
    image: "https://dummyimage.com/400x300/000/fff&text=Dell+Laptop",
    description:
      "Dell is an American company that develops, sells, and supports computers and related products and services.",
  },
  {
    _id: 5,
    name: "HP",
    image: "https://dummyimage.com/400x300/000/fff&text=HP+Printer",
    description:
      "HP (Hewlett-Packard) is known for its range of printers, laptops, desktops, and other computer hardware.",
  },
  {
    _id: 6,
    name: "Lenovo",
    image: "https://dummyimage.com/400x300/000/fff&text=Lenovo+ThinkPad",
    description:
      "Lenovo is a Chinese multinational technology company that designs, manufactures, and sells personal computers, tablets, and smartphones.",
  },
];

export const cartItems = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 59.99,
    quantity: 2,
    image:
      "https://images.pexels.com/photos/3394654/pexels-photo-3394654.jpeg?auto=compress&cs=tinysrgb&h=100&w=100",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 99.99,
    quantity: 1,
    image:
      "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&h=100&w=100",
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 49.99,
    quantity: 1,
    image:
      "https://images.pexels.com/photos/3747114/pexels-photo-3747114.jpeg?auto=compress&cs=tinysrgb&h=100&w=100",
  },
];
