// Product Database
const productsData = [
    // Phones
    {
        id: 1,
        name: "iPhone 15 Pro",
        category: "Phones",
        brand: "Apple",
        price: 999,
        image: STATIC_URL + "assets/iphone-15-pro.jpg",
        description: "The iPhone 15 Pro features a titanium design, A17 Pro chip, and advanced camera system with 48MP main camera.",
        specs: {
            ram: "8GB",
            storage: "256GB",
            battery: "3274 mAh",
            screen: "6.1-inch Super Retina XDR",
            processor: "A17 Pro"
        },
        bestseller: true
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        category: "Phones",
        brand: "Samsung",
        price: 1199,
        image: STATIC_URL + "assets/samsung-s24-ultra.jpg",
        description: "Samsung Galaxy S24 Ultra with S Pen, 200MP camera, and powerful Snapdragon 8 Gen 3 processor.",
        specs: {
            ram: "12GB",
            storage: "512GB",
            battery: "5000 mAh",
            screen: "6.8-inch Dynamic AMOLED 2X",
            processor: "Snapdragon 8 Gen 3"
        },
        bestseller: true
    },
    {
        id: 3,
        name: "Xiaomi Redmi Note 13 Pro",
        category: "Phones",
        brand: "Xiaomi",
        price: 399,
        image: STATIC_URL + "./assets/xiaomi-redmi-note13.jpg",
        description: "Xiaomi Redmi Note 13 Pro offers excellent value with 200MP camera and 120Hz AMOLED display.",
        specs: {
            ram: "8GB",
            storage: "256GB",
            battery: "5100 mAh",
            screen: "6.67-inch AMOLED",
            processor: "Snapdragon 7s Gen 2"
        },
        bestseller: false
    },
    // Laptops
    {
        id: 4,
        name: "HP Pavilion 15",
        category: "Laptops",
        brand: "HP",
        price: 749,
        image: STATIC_URL + "./assets/hp-pavilion-laptop.jpg",
        description: "HP Pavilion 15 is a versatile laptop perfect for work and entertainment with powerful performance.",
        specs: {
            ram: "16GB",
            storage: "512GB SSD",
            battery: "Up to 8 hours",
            screen: "15.6-inch FHD IPS",
            processor: "Intel Core i7-13th Gen"
        },
        bestseller: false
    },
    {
        id: 5,
        name: "MacBook Pro 16\"",
        category: "Laptops",
        brand: "Apple",
        price: 2499,
        image: STATIC_URL + "assets/macbook-pro-16.jpg",
        description: "MacBook Pro 16-inch with M3 Pro chip delivers exceptional performance for professionals.",
        specs: {
            ram: "18GB",
            storage: "512GB SSD",
            battery: "Up to 22 hours",
            screen: "16.2-inch Liquid Retina XDR",
            processor: "Apple M3 Pro"
        },
        bestseller: true
    },
    {
        id: 6,
        name: "Lenovo Legion 5 Pro",
        category: "Laptops",
        brand: "Lenovo",
        price: 1399,
        image: STATIC_URL + "./assets/lenovo-legion-gaming.jpg",
        description: "Lenovo Legion 5 Pro gaming laptop with RTX 4060 graphics and 165Hz display.",
        specs: {
            ram: "16GB",
            storage: "1TB SSD",
            battery: "Up to 6 hours",
            screen: "16-inch WQXGA 165Hz",
            processor: "AMD Ryzen 7 7745HX"
        },
        bestseller: true
    },
    // Headphones
    {
        id: 7,
        name: "AirPods Pro 2",
        category: "Headphones",
        brand: "Apple",
        price: 249,
        image: STATIC_URL + "./assets/airpods-pro-2.jpg",
        description: "AirPods Pro 2 with active noise cancellation and spatial audio for immersive sound.",
        specs: {
            battery: "Up to 6 hours (ANC on)",
            connectivity: "Bluetooth 5.3",
            features: "Active Noise Cancellation, Transparency Mode",
            charging: "MagSafe, Wireless"
        },
        bestseller: true
    },
    {
        id: 8,
        name: "Sony WH-1000XM4",
        category: "Headphones",
        brand: "Sony",
        price: 349,
        image: STATIC_URL + "./assets/sony-wh1000xm4.jpg",
        description: "Sony WH-1000XM4 offers industry-leading noise cancellation and exceptional sound quality.",
        specs: {
            battery: "Up to 30 hours",
            connectivity: "Bluetooth 5.0",
            features: "Adaptive Sound Control, Speak-to-Chat",
            charging: "USB-C Quick Charge"
        },
        bestseller: false
    },
    {
        id: 9,
        name: "JBL Tune 760NC",
        category: "Headphones",
        brand: "JBL",
        price: 129,
        image: STATIC_URL + "./assets/jbl-tune-760nc.jpg",
        description: "JBL Tune 760NC wireless headphones with active noise cancellation at an affordable price.",
        specs: {
            battery: "Up to 35 hours (ANC off)",
            connectivity: "Bluetooth 5.0",
            features: "Active Noise Cancellation",
            charging: "USB-C"
        },
        bestseller: false
    },
    // Monitors
    {
        id: 10,
        name: "LG UltraGear 27\"",
        category: "Screens",
        brand: "LG",
        price: 399,
        image: STATIC_URL + "./assets/lg-ultragear-monitor.jpg",
        description: "LG UltraGear 27-inch gaming monitor with 144Hz refresh rate and 1ms response time.",
        specs: {
            screen: "27-inch IPS",
            resolution: "2560 x 1440 (QHD)",
            refreshRate: "144Hz",
            responseTime: "1ms",
            features: "G-Sync Compatible, HDR10"
        },
        bestseller: false
    },
    {
        id: 11,
        name: "Samsung Odyssey G7 32\"",
        category: "Screens",
        brand: "Samsung",
        price: 699,
        image: STATIC_URL + "assets/samsung-odyssey-curved.jpg",
        description: "Samsung Odyssey G7 curved gaming monitor with 240Hz and QLED technology.",
        specs: {
            screen: "32-inch Curved QLED",
            resolution: "2560 x 1440 (QHD)",
            refreshRate: "240Hz",
            responseTime: "1ms",
            features: "G-Sync, FreeSync, HDR600"
        },
        bestseller: true
    },
    // Cameras
    {
        id: 12,
        name: "Canon EOS R6 Mark II",
        category: "Cameras",
        brand: "Canon",
        price: 2499,
        image: STATIC_URL + "./images/CanonEOSR6MarkII.jpg",
        description: "Canon EOS R6 Mark II mirrorless camera with 24.2MP full-frame sensor and advanced autofocus.",
        specs: {
            sensor: "24.2MP Full-Frame CMOS",
            video: "4K 60fps",
            autofocus: "Dual Pixel CMOS AF II",
            iso: "100-102400",
            features: "In-Body Image Stabilization"
        },
        bestseller: false
    },
    {
        id: 13,
        name: "Sony Alpha A7 IV",
        category: "Cameras",
        brand: "Sony",
        price: 2799,
        image: STATIC_URL + "./images/Camera.jpg",
        description: "Sony Alpha A7 IV with 33MP sensor and advanced real-time tracking for professional photography.",
        specs: {
            sensor: "33MP Full-Frame Exmor R",
            video: "4K 60fps",
            autofocus: "Real-time Eye AF",
            iso: "100-51200",
            features: "5-axis Image Stabilization"
        },
        bestseller: true
    }
];
