export const categories = [
  { name: 'Fresh & Perishables', slug: 'fresh-perishables', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=300&fit=crop' },
  { name: 'Staples & Groceries', slug: 'staples-groceries', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { name: 'Ready-to-Eat', slug: 'ready-to-eat', image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=300&fit=crop' },
  { name: 'Spices & Condiments', slug: 'spices-condiments', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop' },
  { name: 'Beverages', slug: 'beverages', image: 'https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400&h=300&fit=crop' },
  { name: 'Personal Care', slug: 'personal-care', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=300&fit=crop' },
  { name: 'Household Items', slug: 'household-items', image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&h=300&fit=crop' },
  { name: 'Baby Care', slug: 'baby-care', image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=300&fit=crop' },
  { name: 'Stationery', slug: 'stationery', image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&h=300&fit=crop' },
  { name: 'Kitchen Tools', slug: 'kitchen-tools', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop' },
  { name: 'Plastic & Storage', slug: 'plastic-storage', image: 'https://images.unsplash.com/photo-1595348020949-87cdfbb44174?w=400&h=300&fit=crop' },
];

const productData = {
  'Fresh & Perishables': [
    { name: 'Fresh Milk 1L', price: 32 }, { name: 'Curd 500g', price: 28 }, { name: 'Paneer 200g', price: 75 },
    { name: 'Butter 100g', price: 55 }, { name: 'Eggs 6pcs', price: 45 }, { name: 'Bread White', price: 40 },
    { name: 'Cheese Slice 10pc', price: 120 }, { name: 'Fresh Tomato 1kg', price: 45 }, { name: 'Fresh Onion 1kg', price: 38 },
    { name: 'Potato 1kg', price: 35 }, { name: 'Green Chilli 100g', price: 15 }, { name: 'Fresh Coriander', price: 12 },
    { name: 'Banana 1 Dozen', price: 50 }, { name: 'Apple 1kg', price: 180 }, { name: 'Orange 1kg', price: 120 },
    { name: 'Grapes 500g', price: 80 }, { name: 'Mango 1kg', price: 150 }, { name: 'Fresh Ginger 100g', price: 25 },
    { name: 'Garlic 200g', price: 35 }, { name: 'Lemon 250g', price: 20 },
  ],
  'Staples & Groceries': [
    { name: 'Basmati Rice 5kg', price: 450 }, { name: 'Toor Dal 1kg', price: 180 }, { name: 'Sugar 1kg', price: 55 },
    { name: 'Salt 1kg', price: 25 }, { name: 'Wheat Flour 5kg', price: 220 }, { name: 'Cooking Oil 1L', price: 150 },
    { name: 'Moong Dal 1kg', price: 160 }, { name: 'Chana Dal 1kg', price: 120 }, { name: 'Urad Dal 1kg', price: 140 },
    { name: 'Masoor Dal 1kg', price: 110 }, { name: 'Rava 500g', price: 40 }, { name: 'Suji 500g', price: 35 },
    { name: 'Poha 500g', price: 30 }, { name: 'Vermicelli 200g', price: 25 }, { name: 'Soya Chunks 500g', price: 90 },
    { name: 'Coconut Oil 500ml', price: 120 }, { name: 'Groundnut Oil 1L', price: 180 }, { name: 'Mustard Oil 1L', price: 160 },
    { name: 'Ghee 1L', price: 550 }, { name: 'Honey 500g', price: 250 },
  ],
  'Ready-to-Eat': [
    { name: 'Potato Chips Classic', price: 40 }, { name: 'Namkeen Mix 200g', price: 60 }, { name: 'Biscuit Pack', price: 30 },
    { name: 'Chocolate Bar', price: 50 }, { name: 'Popcorn 100g', price: 45 }, { name: 'Pretzels 150g', price: 70 },
    { name: 'Murukku 200g', price: 80 }, { name: 'Mixture 250g', price: 90 }, { name: 'Banana Chips 200g', price: 70 },
    { name: 'Cookies Pack', price: 60 }, { name: 'Rusk 200g', price: 40 }, { name: 'Cake Slice', price: 30 },
    { name: 'Lollipop Pack 10pc', price: 50 }, { name: 'Toffee 200g', price: 80 }, { name: 'Gummies 150g', price: 60 },
    { name: 'Instant Noodles 5pc', price: 65 }, { name: 'Cup Noodles', price: 45 }, { name: 'Papad 100g', price: 35 },
    { name: 'Roasted Peanuts 200g', price: 60 }, { name: 'Trail Mix 300g', price: 180 },
  ],
  'Spices & Condiments': [
    { name: 'Turmeric Powder 200g', price: 50 }, { name: 'Red Chilli Powder 200g', price: 60 }, { name: 'Coriander Powder 200g', price: 55 },
    { name: 'Black Pepper 100g', price: 120 }, { name: 'Cumin Seeds 200g', price: 80 }, { name: 'Cardamom 50g', price: 150 },
    { name: 'Cloves 100g', price: 180 }, { name: 'Cinnamon Stick 100g', price: 90 }, { name: 'Bay Leaves 50g', price: 40 },
    { name: 'Mustard Seeds 200g', price: 45 }, { name: 'Fenugreek Seeds 100g', price: 35 }, { name: 'Fennel Seeds 100g', price: 40 },
    { name: 'Garam Masala 100g', price: 85 }, { name: 'Sambar Powder 200g', price: 70 }, { name: 'Rasam Powder 200g', price: 65 },
    { name: 'Chicken Masala 100g', price: 75 }, { name: 'Biryani Masala 100g', price: 90 }, { name: 'Tamarind 250g', price: 55 },
    { name: 'Asafoetida 25g', price: 95 }, { name: 'White Pepper 100g', price: 130 },
  ],
  'Beverages': [
    { name: 'Tea Powder 500g', price: 200 }, { name: 'Coffee Powder 200g', price: 180 }, { name: 'Instant Coffee 100g', price: 220 },
    { name: 'Milk Powder 500g', price: 320 }, { name: 'Hot Chocolate 200g', price: 180 }, { name: 'Green Tea 25pc', price: 150 },
    { name: 'Lemon Tea 25pc', price: 120 }, { name: 'Masala Chai 200g', price: 140 }, { name: 'Cold Drink 2L', price: 90 },
    { name: 'Orange Juice 1L', price: 110 }, { name: 'Apple Juice 1L', price: 140 }, { name: 'Coconut Water 1L', price: 80 },
    { name: 'Mango Drink 1L', price: 75 }, { name: 'Soda Water 1L', price: 40 }, { name: 'Mineral Water 2L', price: 30 },
    { name: 'Energy Drink 250ml', price: 65 }, { name: 'Buttermilk 200ml', price: 20 }, { name: 'Lassi 200ml', price: 25 },
    { name: 'Iced Tea 500ml', price: 55 }, { name: 'Fresh Lime Soda', price: 35 },
  ],
  'Personal Care': [
    { name: 'Shampoo 200ml', price: 180 }, { name: 'Body Lotion 250ml', price: 250 }, { name: 'Face Cream 100ml', price: 300 },
    { name: 'Soap 3 Pack', price: 120 }, { name: 'Toothpaste 200g', price: 95 }, { name: 'Toothbrush', price: 45 },
    { name: 'Hair Oil 200ml', price: 150 }, { name: 'Deodorant 150ml', price: 220 }, { name: 'Perfume 50ml', price: 600 },
    { name: 'Face Wash 100ml', price: 180 }, { name: 'Sunscreen SPF50', price: 350 }, { name: 'Lip Balm', price: 80 },
    { name: 'Conditioner 200ml', price: 180 }, { name: 'Body Scrub 200g', price: 280 }, { name: 'Hand Sanitizer 200ml', price: 120 },
    { name: 'Foot Cream 100ml', price: 180 }, { name: 'Moisturizer 50ml', price: 280 }, { name: 'Nail Polish', price: 100 },
    { name: 'Hair Serum 100ml', price: 250 }, { name: 'Shaving Cream 100g', price: 85 },
  ],
  'Household Items': [
    { name: 'Detergent Powder 1kg', price: 180 }, { name: 'Dish Wash Bar 3pc', price: 60 }, { name: 'Floor Cleaner 1L', price: 150 },
    { name: 'Toilet Cleaner 500ml', price: 90 }, { name: 'Glass Cleaner 500ml', price: 80 }, { name: 'Room Freshener', price: 120 },
    { name: 'Agarbathi 100pc', price: 55 }, { name: 'Matchbox 10pc', price: 30 }, { name: 'Garbage Bags 30pc', price: 65 },
    { name: 'Tissue Box 3pc', price: 85 }, { name: 'Toilet Paper 4 Roll', price: 110 }, { name: 'Aluminium Foil', price: 70 },
    { name: 'Cling Wrap 10m', price: 80 }, { name: 'Broom', price: 120 }, { name: 'Mop', price: 250 },
    { name: 'Bucket 12L', price: 180 }, { name: 'Mug', price: 85 }, { name: 'Dustbin 10L', price: 150 },
    { name: 'Scrub Pad 3pc', price: 35 }, { name: 'Steel Wool 3pc', price: 45 },
  ],
  'Baby Care': [
    { name: 'Baby Diapers 30pc', price: 450 }, { name: 'Baby Wipes 80pc', price: 180 }, { name: 'Baby Shampoo 200ml', price: 220 },
    { name: 'Baby Lotion 200ml', price: 250 }, { name: 'Baby Soap 100g', price: 85 }, { name: 'Baby Powder 100g', price: 95 },
    { name: 'Baby Oil 200ml', price: 180 }, { name: 'Baby Cream 100ml', price: 160 }, { name: 'Baby Food 200g', price: 140 },
    { name: 'Baby Cereal 300g', price: 180 }, { name: 'Baby Milk Powder 400g', price: 350 }, { name: 'Baby Feeding Bottle', price: 220 },
    { name: 'Baby Teethers', price: 120 }, { name: 'Baby Bib 3pc', price: 150 }, { name: 'Baby Towel', price: 180 },
    { name: 'Baby Shampoo+Body Wash', price: 280 }, { name: 'Diaper Rash Cream', price: 160 }, { name: 'Baby Utensil Set', price: 190 },
    { name: 'Baby Nail Clipper', price: 95 }, { name: 'Baby Thermometer', price: 250 },
  ],
  'Stationery': [
    { name: 'Notebook A4 200pg', price: 80 }, { name: 'Pen Set Blue 5pc', price: 100 }, { name: 'Pencil Box', price: 50 },
    { name: 'Eraser Pack 5pc', price: 30 }, { name: 'Geometry Box', price: 150 }, { name: 'Color Pencils 24pc', price: 120 },
    { name: 'Sketch Pens 12pc', price: 180 }, { name: 'Drawing Book A3', price: 90 }, { name: 'Sticky Notes 5pc', price: 60 },
    { name: 'Scissors Large', price: 45 }, { name: 'Glue Stick', price: 25 }, { name: 'Paper Clips 100pc', price: 20 },
    { name: 'Stapler Mini', price: 120 }, { name: 'Staple Pins 1000pc', price: 30 }, { name: 'Ruler 30cm', price: 20 },
    { name: 'Highlighter Set 6pc', price: 90 }, { name: 'Marker Set 10pc', price: 150 }, { name: 'White Board Marker 3pc', price: 40 },
    { name: 'Chart Paper 10pc', price: 80 }, { name: 'File Folder 5pc', price: 100 },
  ],
  'Kitchen Tools': [
    { name: 'Steel Plate Set 6pc', price: 350 }, { name: 'Steel Bowl Set 5pc', price: 280 }, { name: 'Tawa Non-Stick', price: 450 },
    { name: 'Pressure Cooker 3L', price: 850 }, { name: 'Knife Set 3pc', price: 320 }, { name: 'Chopping Board', price: 180 },
    { name: 'Peeler', price: 60 }, { name: 'Grater', price: 80 }, { name: 'Ladle Set 3pc', price: 150 },
    { name: 'Spatula Set 2pc', price: 120 }, { name: 'Rolling Pin', price: 90 }, { name: 'Dough Maker', price: 140 },
    { name: 'Strainer', price: 70 }, { name: 'Colander', price: 95 }, { name: 'Whisk', price: 80 },
    { name: 'Tongs', price: 110 }, { name: 'Sieve', price: 65 }, { name: 'Measuring Cup Set', price: 120 },
    { name: 'Cutting Board Plastic', price: 100 }, { name: 'Can Opener', price: 85 },
  ],
  'Plastic & Storage': [
    { name: 'Container Set 5pc', price: 250 }, { name: 'Water Bottle 1L', price: 120 }, { name: 'Lunch Box 3 Compartment', price: 180 },
    { name: 'Fridge Container 1L', price: 85 }, { name: 'Spice Box 7 Jar', price: 220 }, { name: 'Tiffin Set 4pc', price: 350 },
    { name: 'Mug Plastic 3pc', price: 150 }, { name: 'Bucket 15L', price: 220 }, { name: 'Dustbin 20L', price: 280 },
    { name: 'Clothes Hanger 10pc', price: 180 }, { name: 'Shoe Rack Plastic', price: 350 }, { name: 'Tray Set 3pc', price: 200 },
    { name: 'Ice Cube Tray', price: 45 }, { name: 'Storage Basket', price: 160 }, { name: 'Laundry Basket', price: 250 },
    { name: 'Jar 1L', price: 90 }, { name: 'Jar 2L', price: 130 }, { name: 'Airtight Container 2L', price: 140 },
    { name: 'Microwave Safe Container', price: 120 }, { name: 'Stackable Box Set 3pc', price: 280 },
  ],
};

const categorySeeds = {
  'Fresh & Perishables': 'milk,vegetables,fruit,cheese,bread,eggs,butter,pancake,banana,apple,orange,tomato,onion,potato,lemon,garlic,ginger,mango,grape,pear',
  'Staples & Groceries': 'rice,wheat,flour,oil,sugar,salt,honey,spice,grain,cereal,lentil,bean,noodle,pasta,bread,olive,coconut,sunflower,canola,sesame',
  'Ready-to-Eat': 'snack,chips,cookie,biscuit,candy,chocolate,popcorn,cake,pastry,muffin,donut,cereal,brownie,pretzel,nachos,cracker,truffle,nougat,marshmallow,waffle',
  'Spices & Condiments': 'spice,pepper,cinnamon,clove,herb,seasoning,salt,saffron,turmeric,coriander,cumin,basil,oregano,thyme,paprika,cardamom,nutmeg,vanilla,ginger,garlic',
  'Beverages': 'tea,coffee,juice,water,soda,smoothie,milkshake,wine,beer,cocktail,lemonade,iced-tea,espresso,latte,cappuccino,milk,shake,sprite,cola,mocha',
  'Personal Care': 'soap,shampoo,lotion,cream,skincare,toothpaste,perfume,cologne,deodorant,moisturizer,sunscreen,lipstick,mascara,blush,powder,serum,mask,oil,balm,scrub',
  'Household Items': 'cleaning,detergent,broom,mop,bucket,tissue,sponge,brush,rag,disinfectant,bleach,wipe,soap,trash,garbage,bag,freshener,spray,dust,vacuum',
  'Baby Care': 'baby,diaper,bottle,lotion,soap,powder,cream,bib,towel,rattle,toy,milk,food,pacifier,stroller,crib,blanket,onesie,bootie,bear',
  'Stationery': 'notebook,pen,pencil,paper,scissors,glue,ruler,marker,eraser,stapler,clipboard,folder,envelope,stamp,book,diary,calculator,tape,pin,binder',
  'Kitchen Tools': 'pan,pot,knife,spoon,fork,whisk,ladle,grater,peeler,bowl,plate,cup,mug,blender,oven,toaster,mixer,grill,oven,skillet',
  'Plastic & Storage': 'container,bottle,box,bag,bin,jar,tupperware,bucket,basket,crate,cooler,ice,tray,wrap,foil,pouch,sachet,tube,wrap,dispenser',
};

const getCatImg = (cat, i) => {
  const seeds = categorySeeds[cat]?.split(',') || ['product'];
  const seed = seeds[i % seeds.length];
  return `https://picsum.photos/seed/${seed}${i}/300/300`;
};

export const products = (() => {
  const result = [];
  let id = 1;
  Object.keys(productData).forEach(category => {
    productData[category].forEach(product => {
      result.push({
        id: id++,
        name: product.name,
        category,
        price: product.price,
        rating: (3.5 + Math.random() * 1.5).toFixed(1),
        image: getCatImg(category, result.length),
      });
    });
  });
  return result;
})();

export const getProductById = (id) => products.find(p => p.id === parseInt(id));

export const getProductsByCategory = (category) => products.filter(p => p.category === category);

export const getSimilarProducts = (productId, category, limit = 5) => {
  return products.filter(p => p.category === category && p.id !== productId).slice(0, limit);
};

export const getRandomProducts = (limit = 10) => {
  const shuffled = [...products].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, limit);
};
