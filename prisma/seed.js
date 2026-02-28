const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { v4: uuidv4 } = require('uuid');

async function main() {
    const products = [
        {
            product_title: 'Wireless Noise Cancelling Headphones',
            product_description: 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.',
            product_rating: '4.8',
            product_category: 'Audio',
            product_price: 299,
            product_discount: '15%',
            product_stocks: '120',
            product_tags: ['audio', 'wireless', 'headphones'],
            product_brand: 'SoundMaster',
            product_sku: 'WH-1000XM4',
            product_weight: '254g',
            product_dimensions: { length: 18, width: 15, height: 8 },
            product_thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '5', comments: 'Amazing sound quality!', reviwer_name: 'John Doe', reviwer_email: 'john@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'Comfortable but expensive.', reviwer_name: 'Jane Smith', reviwer_email: 'jane@example.com' },
                { review_id: uuidv4(), rating: '5', comments: 'Best ANC in the market.', reviwer_name: 'Bob Wilson', reviwer_email: 'bob@example.com' },
            ],
        },
        {
            product_title: 'Mechanical Gaming Keyboard',
            product_description: 'RGB backlit mechanical keyboard with tactile switches and programmable macro keys.',
            product_rating: '4.6',
            product_category: 'Peripherals',
            product_price: 129,
            product_discount: '10%',
            product_stocks: '85',
            product_tags: ['gaming', 'keyboard', 'rgb'],
            product_brand: 'GamePro',
            product_sku: 'GK-500-RGB',
            product_weight: '1.2kg',
            product_dimensions: { length: 45, width: 15, height: 4 },
            product_thumbnail: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '5', comments: 'Very responsive keys.', reviwer_name: 'Alice Johnson', reviwer_email: 'alice@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'RGB is a bit bright but cool.', reviwer_name: 'Charlie Brown', reviwer_email: 'charlie@example.com' },
                { review_id: uuidv4(), rating: '5', comments: 'Great for competitive gaming.', reviwer_name: 'David Miller', reviwer_email: 'david@example.com' },
            ],
        },
        {
            product_title: 'Smart Fitness Tracker',
            product_description: 'Water-resistant fitness band with heart rate monitoring, sleep tracking, and GPS.',
            product_rating: '4.4',
            product_category: 'Wearables',
            product_price: 79,
            product_discount: '20%',
            product_stocks: '200',
            product_tags: ['fitness', 'smartwatch', 'health'],
            product_brand: 'FitLife',
            product_sku: 'FT-202-GPS',
            product_weight: '30g',
            product_dimensions: { length: 4, width: 2, height: 1 },
            product_thumbnail: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '4', comments: 'Good value for money.', reviwer_name: 'Eva Green', reviwer_email: 'eva@example.com' },
                { review_id: uuidv4(), rating: '5', comments: 'Accurate tracking.', reviwer_name: 'Frank White', reviwer_email: 'frank@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'App could be better.', reviwer_name: 'Grace Lee', reviwer_email: 'grace@example.com' },
            ],
        },
        {
            product_title: '4K Ultra HD Monitor',
            product_description: '27-inch IPS panel with 4K resolution, HDR support, and ultra-thin bezels.',
            product_rating: '4.7',
            product_category: 'Displays',
            product_price: 449,
            product_discount: '5%',
            product_stocks: '45',
            product_tags: ['monitor', '4k', 'display'],
            product_brand: 'VisionTech',
            product_sku: 'VT-27-4K',
            product_weight: '5.5kg',
            product_dimensions: { length: 61, width: 36, height: 5 },
            product_thumbnail: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '5', comments: 'Crisp image quality.', reviwer_name: 'Henry Ford', reviwer_email: 'henry@example.com' },
                { review_id: uuidv4(), rating: '5', comments: 'Colors are amazing.', reviwer_name: 'Ivy Taylor', reviwer_email: 'ivy@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'Stand is a bit wobbly.', reviwer_name: 'Jack Ross', reviwer_email: 'jack@example.com' },
            ],
        },
        {
            product_title: 'Portable SSD 1TB',
            product_description: 'Compact and rugged external SSD with high-speed data transfer and USB-C connectivity.',
            product_rating: '4.9',
            product_category: 'Storage',
            product_price: 149,
            product_discount: '12%',
            product_stocks: '150',
            product_tags: ['storage', 'ssd', 'portable'],
            product_brand: 'DataDrive',
            product_sku: 'SSD-1TB-PRO',
            product_weight: '60g',
            product_dimensions: { length: 10, width: 5, height: 1 },
            product_thumbnail: 'https://images.unsplash.com/photo-1597872202169-ad9ce5775271?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '5', comments: 'Blazing fast speeds.', reviwer_name: 'Kelly Blue', reviwer_email: 'kelly@example.com' },
                { review_id: uuidv4(), rating: '5', comments: 'Small and powerful.', reviwer_name: 'Liam Neeson', reviwer_email: 'liam@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'Gets a bit warm.', reviwer_name: 'Mia Wong', reviwer_email: 'mia@example.com' },
            ],
        },
        {
            product_title: 'Ergonomic Office Chair',
            product_description: 'High-back mesh chair with adjustable lumbar support, headrest, and 4D armrests.',
            product_rating: '4.5',
            product_category: 'Furniture',
            product_price: 259,
            product_discount: '15%',
            product_stocks: '30',
            product_tags: ['office', 'chair', 'furniture'],
            product_brand: 'ComfortHome',
            product_sku: 'EC-300-PRO',
            product_weight: '18kg',
            product_dimensions: { length: 65, width: 65, height: 120 },
            product_thumbnail: 'https://images.unsplash.com/photo-1505797149-43b007664977?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '5', comments: 'My back feels so much better.', reviwer_name: 'Noah Ark', reviwer_email: 'noah@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'Assembly took a while.', reviwer_name: 'Olivia Pope', reviwer_email: 'olivia@example.com' },
                { review_id: uuidv4(), rating: '5', comments: 'Worth every penny.', reviwer_name: 'Peter Parker', reviwer_email: 'peter@example.com' },
            ],
        },
        {
            product_title: 'Universal Laptop Dock',
            product_description: 'Multi-port docking station with dual monitor output, HDMI, DisplayPort, and power delivery.',
            product_rating: '4.3',
            product_category: 'Accessories',
            product_price: 189,
            product_discount: '10%',
            product_stocks: '60',
            product_tags: ['dock', 'usb-c', 'laptop'],
            product_brand: 'ConnectPlus',
            product_sku: 'UD-100-TB3',
            product_weight: '400g',
            product_dimensions: { length: 15, width: 10, height: 3 },
            product_thumbnail: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '4', comments: 'Works with my Mac perfectly.', reviwer_name: 'Quinn Fabray', reviwer_email: 'quinn@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'A bit bulky but useful.', reviwer_name: 'Riley Reid', reviwer_email: 'riley@example.com' },
                { review_id: uuidv4(), rating: '5', comments: 'Cleaned up my desk setup.', reviwer_name: 'Sam Smith', reviwer_email: 'sam@example.com' },
            ],
        },
        {
            product_title: 'Streaming Webcam 1080p',
            product_description: 'Full HD webcam with built-in stereo microphone and auto-focus for streaming.',
            product_rating: '4.2',
            product_category: 'Cameras',
            product_price: 69,
            product_discount: '25%',
            product_stocks: '110',
            product_tags: ['webcam', 'streaming', 'video'],
            product_brand: 'StreamCam',
            product_sku: 'SC-1080P-HD',
            product_weight: '150g',
            product_dimensions: { length: 10, width: 4, height: 4 },
            product_thumbnail: 'https://images.unsplash.com/photo-1589578233442-13c5d4442a7c?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '4', comments: 'Great quality for the price.', reviwer_name: 'Tina Fey', reviwer_email: 'tina@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'Auto-focus is a bit slow.', reviwer_name: 'Uma Thurman', reviwer_email: 'uma@example.com' },
                { review_id: uuidv4(), rating: '5', comments: 'Perfect for Zoom calls.', reviwer_name: 'Victor Vance', reviwer_email: 'victor@example.com' },
            ],
        },
        {
            product_title: 'Portable Bluetooth Speaker',
            product_description: 'Rugged waterproof speaker with 360-degree sound and deep bass.',
            product_rating: '4.7',
            product_category: 'Audio',
            product_price: 99,
            product_discount: '15%',
            product_stocks: '180',
            product_tags: ['audio', 'bluetooth', 'speaker'],
            product_brand: 'SoundMaster',
            product_sku: 'BS-500-WATER',
            product_weight: '500g',
            product_dimensions: { length: 20, width: 8, height: 8 },
            product_thumbnail: 'https://images.unsplash.com/photo-1608156639585-342c718337b7?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '5', comments: 'Loud and clear.', reviwer_name: 'Wendy Testaburger', reviwer_email: 'wendy@example.com' },
                { review_id: uuidv4(), rating: '5', comments: 'Great for pool parties.', reviwer_name: 'Xavier Woods', reviwer_email: 'xavier@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'Battery life is decent.', reviwer_name: 'Yara Greyjoy', reviwer_email: 'yara@example.com' },
            ],
        },
        {
            product_title: 'Smart Home Hub',
            product_description: 'Central controller for all your smart home devices with voice assistant integration.',
            product_rating: '4.1',
            product_category: 'Smart Home',
            product_price: 119,
            product_discount: '5%',
            product_stocks: '75',
            product_tags: ['smarthome', 'hub', 'automation'],
            product_brand: 'HomeConnect',
            product_sku: 'SH-100-HUB',
            product_weight: '350g',
            product_dimensions: { length: 12, width: 12, height: 3 },
            product_thumbnail: 'https://images.unsplash.com/photo-1558002038-1037906d8591?w=500&q=80',
            reviews: [
                { review_id: uuidv4(), rating: '4', comments: 'Easy to set up.', reviwer_name: 'Zack Morris', reviwer_email: 'zack@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'Supports most devices.', reviwer_name: 'Aaron Paul', reviwer_email: 'aaron@example.com' },
                { review_id: uuidv4(), rating: '4', comments: 'Voice recognition is good.', reviwer_name: 'Beth Harmon', reviwer_email: 'beth@example.com' },
            ],
        },
    ];

    console.log('Start seeding...');

    // Reset database
    await prisma.review.deleteMany();
    await prisma.product.deleteMany();

    for (const productData of products) {
        const { reviews, ...productFields } = productData;
        const p = await prisma.product.create({
            data: {
                ...productFields,
                review: {
                    create: reviews,
                },
            },
        });
        console.log(`Created product with id: ${p.product_id} and ${reviews.length} reviews`);
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
