const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock Products Database
const products = [
  {
    id: "aerosound-pro",
    name: "AeroSound Pro ANC",
    price: 299.99,
    category: "Audio",
    rating: 4.8,
    reviewsCount: 124,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    badge: "Best Seller",
    shortDescription: "Immersive active noise-cancelling wireless headphones with high-fidelity sound.",
    description: "Experience music like never before with AeroSound Pro. Featuring hybrid Active Noise Cancellation (ANC), 40mm dynamic drivers, and an ultra-comfortable memory foam headband. With up to 50 hours of battery life and support for high-resolution audio codecs, these headphones are built for audiophiles and daily commuters alike.",
    features: [
      "Hybrid Active Noise Cancellation (up to 40dB reduction)",
      "50-hour battery life with Fast Charging (10 mins = 5 hours)",
      "High-Resolution Audio certified with LDAC & AAC support",
      "Multipoint Connection (Pair with phone and laptop simultaneously)",
      "Ultra-soft protein leather earcups with memory foam padding"
    ],
    specifications: {
      "Driver Size": "40 mm",
      "Frequency Response": "4Hz - 40kHz",
      "Bluetooth Version": "5.3",
      "Battery Life": "50 Hours (ANC Off), 35 Hours (ANC On)",
      "Charging Port": "USB-C",
      "Weight": "250g"
    },
    inStock: true,
    stockCount: 15,
    relatedProducts: ["vibepod-mini", "magcharge-dock"]
  },
  {
    id: "quantum-watch-v2",
    name: "Quantum Watch v2",
    price: 199.99,
    category: "Wearables",
    rating: 4.6,
    reviewsCount: 89,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
    badge: "New Release",
    shortDescription: "Advanced smartwatch with health tracking, AMOLED display, and 7-day battery life.",
    description: "Track your fitness, stay connected, and express your style with the Quantum Watch v2. Boasting a vibrant 1.43-inch AMOLED display, integrated GPS, and advanced sensors to monitor heart rate, blood oxygen (SpO2), stress, and sleep cycles. Water-resistant up to 50 meters, it is the perfect companion for your active lifestyle.",
    features: [
      "1.43\" Crystal-Clear AMOLED Always-On Display",
      "Advanced Heart Rate & SpO2 Bio-Sensors",
      "Built-in GPS & 100+ Workout Modes",
      "7-Day Battery Life on a single charge",
      "5ATM Water Resistance (Swim-proof)"
    ],
    specifications: {
      "Display Size": "1.43 inches AMOLED",
      "Resolution": "466 x 466 px",
      "Sensors": "Optical HR, SpO2, Accelerometer, Gyroscope, Compass",
      "Battery Capacity": "300 mAh",
      "Water Resistance": "5 ATM",
      "Compatibility": "iOS & Android"
    },
    inStock: true,
    stockCount: 8,
    relatedProducts: ["magcharge-dock", "aerosound-pro"]
  },
  {
    id: "horizon-display-34",
    name: "Horizon Curved 34\"",
    price: 549.99,
    category: "Computing",
    rating: 4.9,
    reviewsCount: 56,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
    badge: "Editor's Choice",
    shortDescription: "34-inch ultra-wide curved monitor featuring QHD resolution and 165Hz refresh rate.",
    description: "Elevate your productivity and gaming immersion with the Horizon Curved 34\". Featuring a dramatic 1500R curvature, an ultrawide 21:9 aspect ratio, and UWQHD resolution (3440 x 1440). With a rapid 165Hz refresh rate and 1ms response time, display stuttering is eliminated while vibrant color reproduction makes every detail pop.",
    features: [
      "34\" UWQHD (3440 x 1440) Ultra-Wide Panel",
      "1500R Curvature for comfortable wide viewing",
      "165Hz Refresh Rate & 1ms response time (MPRT)",
      "99% sRGB color gamut with HDR10 support",
      "Height-adjustable stand and VESA mounting compatible"
    ],
    specifications: {
      "Screen Size": "34 inches",
      "Panel Type": "VA",
      "Aspect Ratio": "21:9",
      "Max Resolution": "3440 x 1440",
      "Inputs": "2x HDMI 2.0, 2x DisplayPort 1.4",
      "Refresh Rate": "165 Hz"
    },
    inStock: true,
    stockCount: 4,
    relatedProducts: ["apextype-keyboard", "clearsight-4k"]
  },
  {
    id: "vibepod-mini",
    name: "VibePod Mini",
    price: 79.99,
    category: "Audio",
    rating: 4.5,
    reviewsCount: 204,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop&q=80",
    badge: "",
    shortDescription: "Compact smart speaker with 360-degree sound and voice assistant integration.",
    description: "Fill any room with rich, room-filling sound with the VibePod Mini. Though small in size, it delivers surprisingly punchy bass and crystal-clear vocals. Connect via Wi-Fi or Bluetooth, control your smart home, and manage your day using voice commands with fully integrated smart assistant support.",
    features: [
      "360-degree omnidirectional audio design",
      "Built-in Wi-Fi & Bluetooth streaming",
      "Smart assistant support (Alexa & Google Assistant)",
      "Stereo Pairing (Connect two VibePods for wider sound)",
      "Touch-sensitive controls on top panel"
    ],
    specifications: {
      "Speakers": "1.75 in full-range driver, dual passive radiators",
      "Connectivity": "Wi-Fi 802.11ac, Bluetooth 5.0",
      "Microphones": "Far-field array (3 mics)",
      "Power Source": "AC Wall Adapter",
      "Dimensions": "98 x 98 x 89 mm",
      "Weight": "345g"
    },
    inStock: true,
    stockCount: 30,
    relatedProducts: ["lumina-glow", "aerosound-pro"]
  },
  {
    id: "lumina-glow",
    name: "Lumina Smart LED Strip",
    price: 49.99,
    category: "Smart Home",
    rating: 4.7,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&auto=format&fit=crop&q=80",
    badge: "",
    shortDescription: "Vibrant RGBIC smart ambient LED strip with app control and music sync.",
    description: "Transform the atmosphere of your bedroom, living room, or desk space with Lumina Smart LED Strip. Offering addressable RGBIC technology, which displays multiple colors on a single strip simultaneously. Synchronize the lights with your favorite tunes or control them via smartphone app and voice integration.",
    features: [
      "RGBIC technology displays multi-color custom patterns",
      "Dynamic Music Sync modes using a built-in high-sensitivity mic",
      "Seamless control via smartphone App or Voice commands",
      "Dimmable from 1% to 100% brightness",
      "Simple peel-and-stick installation on flat surfaces"
    ],
    specifications: {
      "Length": "5 meters / 16.4 feet",
      "LED Color Type": "RGBIC (Addressable LEDs)",
      "Voltage": "12 Volts",
      "Control Methods": "App (Wi-Fi/Bluetooth), Voice (Alexa/Google), Control Box",
      "Wattage": "24W"
    },
    inStock: true,
    stockCount: 45,
    relatedProducts: ["vibepod-mini", "magcharge-dock"]
  },
  {
    id: "apextype-keyboard",
    name: "ApexType Keyboard",
    price: 129.99,
    category: "Computing",
    rating: 4.8,
    reviewsCount: 75,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80",
    badge: "Trending",
    shortDescription: "Hot-swappable mechanical keyboard with custom linear switches and RGB.",
    description: "Upgrade your typing experience with the ApexType Keyboard. Designed for enthusiasts and professionals, it features hot-swappable linear mechanical switches, custom-tuned stabilizers, and dual-layer sound dampening foam. Wireless connectivity via Bluetooth/2.4Ghz or wired USB-C ensures you can connect to any device.",
    features: [
      "Hot-Swappable 5-pin PCB layout (customize your switches easily)",
      "Custom linear switches pre-lubed for buttery-smooth keystrokes",
      "Triple connectivity: 2.4GHz Wireless, Bluetooth 5.1, or Wired USB-C",
      "Customizable per-key RGB backlighting with beautiful patterns",
      "Double-shot PBT keycaps resist wear and oily shine"
    ],
    specifications: {
      "Form Factor": "75% Layout (82 Keys)",
      "Switches": "Pre-lubed Custom Linear (Red type)",
      "Keycaps": "Double-shot PBT, OEM Profile",
      "Battery Life": "Up to 150 hours (RGB Off)",
      "Mounting Style": "Gasket Mounted",
      "Software Support": "Custom Remapping & Macro support"
    },
    inStock: true,
    stockCount: 12,
    relatedProducts: ["horizon-display-34", "clearsight-4k"]
  },
  {
    id: "clearsight-4k",
    name: "ClearSight 4K Webcam",
    price: 149.99,
    category: "Computing",
    rating: 4.5,
    reviewsCount: 62,
    image: "https://images.unsplash.com/photo-1600541519463-ee37c5eda16c?w=800&auto=format&fit=crop&q=80",
    badge: "",
    shortDescription: "Ultra-HD 4K streaming webcam with auto-framing and dual stereo microphones.",
    description: "Look your absolute best on video conferences and live streams with the ClearSight 4K Webcam. Integrating a premium Sony image sensor, it captures details in 4K resolution at 30FPS or 1080p at 60FPS. Smart auto-framing automatically tracks you, keeping you centered in the frame, while dual noise-cancelling mics isolate your voice.",
    features: [
      "True 4K UHD resolution at 30 FPS / 1080p at 60 FPS",
      "AI Auto-Framing keeps you centered during movement",
      "Excellent low-light performance with HDR technology",
      "Dual stereo microphones with noise cancellation",
      "Built-in privacy cover to secure your lens"
    ],
    specifications: {
      "Max Resolution": "3840 x 2160 pixels",
      "Field of View": "65° / 78° / 90° Adjustable",
      "Focus Type": "Autofocus",
      "Connection Type": "USB-C to USB-A/C",
      "Cable Length": "1.5 meters",
      "Mounting Options": "Monitor Clip, Tripod Thread"
    },
    inStock: false,
    stockCount: 0,
    relatedProducts: ["horizon-display-34", "apextype-keyboard"]
  },
  {
    id: "magcharge-dock",
    name: "MagCharge Dock 3-in-1",
    price: 59.99,
    category: "Wearables",
    rating: 4.7,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?w=800&auto=format&fit=crop&q=80",
    badge: "",
    shortDescription: "Elegant 3-in-1 fast wireless charging stand for phone, watch, and earbuds.",
    description: "Declutter your nightstand or workspace with the MagCharge Dock. Featuring dedicated magnetic charging spots for your compatible smartphone, smartwatch, and wireless earbuds. Armed with advanced safety systems to prevent over-voltage, temperature spikes, and short circuits, it charges all devices rapidly and simultaneously.",
    features: [
      "Charges Phone, Smartwatch, and Wireless Earbuds simultaneously",
      "Magnetic align-and-charge for secure snaps",
      "Supports 15W fast wireless charging for compatible phones",
      "Sleek aluminum base with weighted stability",
      "Charging status LED indicator lights"
    ],
    specifications: {
      "Input": "9V/2A, 12V/2A (requires QC 3.0/PD adapter)",
      "Phone Output": "15W / 10W / 7.5W / 5W",
      "Watch Output": "2.5W",
      "Earbuds Output": "5.0W",
      "Safety Certs": "FCC, CE, RoHS, Qi Certified",
      "Dimensions": "140 x 140 x 100 mm"
    },
    inStock: true,
    stockCount: 22,
    relatedProducts: ["quantum-watch-v2", "lumina-glow"]
  }
];

// Mock Users Database
const users = [
  {
    id: "usr-1",
    email: "user@aura.tech",
    password: "password123",
    fullName: "Jane Doe",
    shippingDetails: {
      fullName: "Jane Doe",
      address: "123 Cyber Avenue, Apt 4B",
      city: "Neo City",
      zipCode: "94016",
      country: "United States"
    },
    orders: [
      {
        orderId: "ORD-112233",
        date: "2026-06-28T14:32:00.000Z",
        items: [
          { 
            id: "aerosound-pro", 
            name: "AeroSound Pro ANC", 
            price: 299.99, 
            quantity: 1, 
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
            selectedColor: "Space Gray"
          }
        ],
        invoice: {
          subtotal: 299.99,
          tax: 24.00,
          shipping: 0.00,
          total: 323.99
        },
        status: "Delivered"
      }
    ]
  }
];

// Helper to extract user ID from mock token "mock-jwt-token-for-usr-X"
const getUserByToken = (authHeader) => {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.split(' ')[1];
  const userId = token.replace("mock-jwt-token-for-", "");
  return users.find(u => u.id === userId) || null;
};

// --- AUTH ENDPOINTS ---

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({
    success: true,
    user: userWithoutPassword,
    token: `mock-jwt-token-for-${user.id}`
  });
});

// Signup
app.post('/api/auth/signup', (req, res) => {
  const { email, password, fullName } = req.body;
  if (!email || !password || !fullName) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({ error: "Email is already registered" });
  }

  const newUser = {
    id: "usr-" + Math.floor(1000 + Math.random() * 9000),
    email,
    password,
    fullName,
    shippingDetails: {
      fullName,
      address: "",
      city: "",
      zipCode: "",
      country: "United States"
    },
    orders: []
  };

  users.push(newUser);

  const { password: _, ...userWithoutPassword } = newUser;
  res.json({
    success: true,
    user: userWithoutPassword,
    token: `mock-jwt-token-for-${newUser.id}`
  });
});

// Update Profile Shipping Address
app.post('/api/auth/profile/address', (req, res) => {
  const user = getUserByToken(req.headers.authorization);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { fullName, address, city, zipCode, country } = req.body;
  user.shippingDetails = { fullName, address, city, zipCode, country };

  const { password: _, ...userWithoutPassword } = user;
  res.json({ success: true, user: userWithoutPassword });
});

// Get User Orders
app.get('/api/orders', (req, res) => {
  const user = getUserByToken(req.headers.authorization);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  res.json(user.orders);
});

// --- PRODUCT ENDPOINTS ---

// 1. Get all products with query filtering (category, search)
app.get('/api/products', (req, res) => {
  const { category, search } = req.query;
  let filteredProducts = [...products];

  if (category) {
    filteredProducts = filteredProducts.filter(
      p => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search) {
    const query = search.toLowerCase();
    filteredProducts = filteredProducts.filter(
      p => p.name.toLowerCase().includes(query) || 
           p.shortDescription.toLowerCase().includes(query) ||
           p.category.toLowerCase().includes(query)
    );
  }

  res.json(filteredProducts);
});

// 2. Get specific product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

// 3. Post recommendation request
app.post('/api/recommendations', (req, res) => {
  const { productId, cartItems } = req.body;
  let recommendations = [];

  // Scenario A: Product detail page is open
  if (productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
      const related = products.filter(p => product.relatedProducts.includes(p.id));
      const sameCategory = products.filter(
        p => p.category === product.category && p.id !== productId && !related.some(r => r.id === p.id)
      );
      recommendations = [...related, ...sameCategory];
    }
  } 
  // Scenario B: Cart-based recommendations (Upselling/Cross-selling)
  else if (cartItems && cartItems.length > 0) {
    const cartIds = cartItems.map(item => item.id);
    const hasHeadphones = cartIds.includes("aerosound-pro");
    const hasWatch = cartIds.includes("quantum-watch-v2");
    let suggestedIds = [];
    
    if (hasHeadphones && !cartIds.includes("vibepod-mini")) {
      suggestedIds.push("vibepod-mini");
    }
    if (hasWatch && !cartIds.includes("magcharge-dock")) {
      suggestedIds.push("magcharge-dock");
    }
    
    const cartCategories = [...new Set(cartItems.map(item => item.category))];
    const categoryMatches = products.filter(
      p => cartCategories.includes(p.category) && !cartIds.includes(p.id) && !suggestedIds.includes(p.id)
    );

    const suggestedProducts = products.filter(p => suggestedIds.includes(p.id));
    recommendations = [...suggestedProducts, ...categoryMatches];
    
    if (recommendations.length < 3) {
      const fillers = products.filter(
        p => !cartIds.includes(p.id) && !recommendations.some(r => r.id === p.id)
      );
      fillers.sort((a, b) => b.rating - a.rating);
      recommendations = [...recommendations, ...fillers];
    }
  } 
  // Scenario C: Default recommendations
  else {
    recommendations = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  }

  const uniqueRecs = Array.from(new Set(recommendations.map(r => r.id)))
    .map(id => products.find(p => p.id === id))
    .slice(0, 4);

  res.json(uniqueRecs);
});

// 4. Checkout Simulation
app.post('/api/checkout', (req, res) => {
  const { cartItems, shippingDetails, paymentDetails } = req.body;

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }
  if (!shippingDetails || !shippingDetails.fullName || !shippingDetails.address) {
    return res.status(400).json({ error: "Invalid shipping details" });
  }
  if (!paymentDetails || !paymentDetails.cardNumber || !paymentDetails.expiryDate) {
    return res.status(400).json({ error: "Invalid payment details" });
  }

  const user = getUserByToken(req.headers.authorization);

  // Calculate invoice
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 150 ? 0 : 15.00;
  const total = subtotal + tax + shipping;

  setTimeout(() => {
    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    const invoice = {
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      shipping: parseFloat(shipping.toFixed(2)),
      total: parseFloat(total.toFixed(2))
    };

    const newOrder = {
      orderId,
      date: new Date().toISOString(),
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        selectedColor: item.selectedColor || 'Default'
      })),
      invoice,
      status: "Processing"
    };

    if (user) {
      user.orders.unshift(newOrder);
      // Auto-update user's saved profile address to current shipping info
      user.shippingDetails = shippingDetails;
    }

    res.json({
      success: true,
      message: "Order placed successfully!",
      orderId,
      invoice
    });
  }, 500);
});

app.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
});
