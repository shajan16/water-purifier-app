
const images = {
  purifier:
    'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600',
  bottle:
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
  dispenser:
    'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600',
  filter:
    'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600',
  pump:
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600',
};

const products = [
  // PURIFIERS
  { id: '1', name: 'Aqua RO Water Purifier', category: 'Purifiers', price: 12000, dealerPrice: 9000, image: images.purifier, description: 'Advanced RO water purification system.' },
  { id: '2', name: 'UV Water Purifier', category: 'Purifiers', price: 8500, dealerPrice: 6500, image: images.purifier, description: 'UV purification for clean drinking water.' },
  { id: '3', name: 'Copper RO Purifier', category: 'Purifiers', price: 15500, dealerPrice: 12000, image: images.purifier, description: 'RO purifier with copper enrichment.' },
  { id: '4', name: 'Alkaline Water Purifier', category: 'Purifiers', price: 14500, dealerPrice: 11000, image: images.purifier, description: 'Alkaline water purification system.' },
  { id: '5', name: 'Smart RO Purifier', category: 'Purifiers', price: 18000, dealerPrice: 14000, image: images.purifier, description: 'Smart purifier with advanced filtration.' },
  { id: '6', name: 'Wall Mount RO Purifier', category: 'Purifiers', price: 11000, dealerPrice: 8500, image: images.purifier, description: 'Space-saving wall-mounted purifier.' },
  { id: '7', name: 'Commercial RO Purifier', category: 'Purifiers', price: 35000, dealerPrice: 29000, image: images.purifier, description: 'High-capacity commercial RO system.' },
  { id: '8', name: 'UF Water Purifier', category: 'Purifiers', price: 6500, dealerPrice: 4800, image: images.purifier, description: 'Ultrafiltration water purifier.' },
  { id: '9', name: 'Mineral RO Purifier', category: 'Purifiers', price: 13500, dealerPrice: 10000, image: images.purifier, description: 'RO system with mineral enhancement.' },
  { id: '10', name: 'Portable Water Purifier', category: 'Purifiers', price: 4500, dealerPrice: 3200, image: images.purifier, description: 'Compact portable water purifier.' },
  { id: '11', name: 'Stainless Steel RO Purifier', category: 'Purifiers', price: 16500, dealerPrice: 12500, image: images.purifier, description: 'Durable stainless steel purifier.' },
  { id: '12', name: 'Gravity Water Purifier', category: 'Purifiers', price: 3500, dealerPrice: 2500, image: images.purifier, description: 'Gravity-based water purification.' },

  // DISPENSERS
  { id: '13', name: 'Water Dispenser', category: 'Dispensers', price: 5500, dealerPrice: 4200, image: images.dispenser, description: 'Modern water dispenser for home and office.' },
  { id: '14', name: 'Hot and Cold Dispenser', category: 'Dispensers', price: 8500, dealerPrice: 6500, image: images.dispenser, description: 'Hot and cold water dispensing system.' },
  { id: '15', name: 'Tabletop Water Dispenser', category: 'Dispensers', price: 4200, dealerPrice: 3200, image: images.dispenser, description: 'Compact tabletop dispenser.' },
  { id: '16', name: 'Bottom Load Dispenser', category: 'Dispensers', price: 12500, dealerPrice: 9500, image: images.dispenser, description: 'Convenient bottom-loading dispenser.' },
  { id: '17', name: 'Office Water Dispenser', category: 'Dispensers', price: 9500, dealerPrice: 7200, image: images.dispenser, description: 'Water dispenser for office use.' },
  { id: '18', name: 'Stainless Steel Dispenser', category: 'Dispensers', price: 7500, dealerPrice: 5700, image: images.dispenser, description: 'Durable stainless steel dispenser.' },
  { id: '19', name: 'Mini Water Dispenser', category: 'Dispensers', price: 3000, dealerPrice: 2200, image: images.dispenser, description: 'Small dispenser for personal use.' },
  { id: '20', name: 'Commercial Water Dispenser', category: 'Dispensers', price: 15000, dealerPrice: 11500, image: images.dispenser, description: 'High-capacity commercial dispenser.' },

  // FILTERS
  { id: '21', name: 'RO Membrane Filter', category: 'Filters', price: 1800, dealerPrice: 1200, image: images.filter, description: 'Replacement RO membrane filter.' },
  { id: '22', name: 'Sediment Filter', category: 'Filters', price: 450, dealerPrice: 300, image: images.filter, description: 'Removes dust and suspended particles.' },
  { id: '23', name: 'Carbon Filter', category: 'Filters', price: 650, dealerPrice: 450, image: images.filter, description: 'Improves water taste and removes odour.' },
  { id: '24', name: 'UV Filter Cartridge', category: 'Filters', price: 1200, dealerPrice: 850, image: images.filter, description: 'Replacement UV filtration cartridge.' },
  { id: '25', name: 'UF Filter Cartridge', category: 'Filters', price: 950, dealerPrice: 700, image: images.filter, description: 'UF replacement filter cartridge.' },
  { id: '26', name: 'Pre Carbon Filter', category: 'Filters', price: 550, dealerPrice: 380, image: images.filter, description: 'Pre-treatment carbon filter.' },
  { id: '27', name: 'Post Carbon Filter', category: 'Filters', price: 700, dealerPrice: 500, image: images.filter, description: 'Post carbon water polishing filter.' },
  { id: '28', name: 'Mineral Filter', category: 'Filters', price: 1100, dealerPrice: 800, image: images.filter, description: 'Adds minerals to purified water.' },
  { id: '29', name: 'Alkaline Filter', category: 'Filters', price: 1500, dealerPrice: 1100, image: images.filter, description: 'Alkaline water filter cartridge.' },
  { id: '30', name: 'Iron Removal Filter', category: 'Filters', price: 2200, dealerPrice: 1700, image: images.filter, description: 'Filter designed to reduce iron content.' },
  { id: '31', name: 'Inline Filter Set', category: 'Filters', price: 1800, dealerPrice: 1300, image: images.filter, description: 'Multi-stage inline filter set.' },
  { id: '32', name: 'Pre Filter Housing', category: 'Filters', price: 850, dealerPrice: 600, image: images.filter, description: 'Housing for pre-filter cartridges.' },

  // PUMPS
  { id: '33', name: 'Booster Pump', category: 'Pumps', price: 2500, dealerPrice: 1800, image: images.pump, description: 'High-pressure water purifier pump.' },
  { id: '34', name: 'RO High Pressure Pump', category: 'Pumps', price: 3200, dealerPrice: 2400, image: images.pump, description: 'High-pressure RO replacement pump.' },
  { id: '35', name: 'Low Pressure Pump', category: 'Pumps', price: 2100, dealerPrice: 1500, image: images.pump, description: 'Pump for low-pressure water supply.' },
  { id: '36', name: '24V RO Pump', category: 'Pumps', price: 2800, dealerPrice: 2100, image: images.pump, description: '24V replacement RO pump.' },
  { id: '37', name: 'Automatic Pressure Pump', category: 'Pumps', price: 3500, dealerPrice: 2700, image: images.pump, description: 'Automatic pressure control pump.' },
  { id: '38', name: 'Commercial RO Pump', category: 'Pumps', price: 6500, dealerPrice: 5000, image: images.pump, description: 'Heavy-duty pump for commercial RO systems.' },
  { id: '39', name: 'Pump Adapter', category: 'Pumps', price: 750, dealerPrice: 500, image: images.pump, description: 'Power adapter for RO pumps.' },
  { id: '40', name: 'Pump Connector Kit', category: 'Pumps', price: 450, dealerPrice: 300, image: images.pump, description: 'Connector kit for water purifier pumps.' },

  // ACCESSORIES
  { id: '41', name: 'Water Storage Tank', category: 'Accessories', price: 1800, dealerPrice: 1300, image: images.bottle, description: 'Replacement water storage tank.' },
  { id: '42', name: 'RO Faucet', category: 'Accessories', price: 350, dealerPrice: 220, image: images.dispenser, description: 'Replacement faucet for RO systems.' },
  { id: '43', name: 'Water Pipe Set', category: 'Accessories', price: 500, dealerPrice: 350, image: images.filter, description: 'Replacement tubing for water purifiers.' },
  { id: '44', name: 'TDS Meter', category: 'Accessories', price: 650, dealerPrice: 450, image: images.pump, description: 'Digital meter for measuring water TDS.' },
  { id: '45', name: 'Water Bottle Set', category: 'Accessories', price: 900, dealerPrice: 650, image: images.bottle, description: 'Reusable drinking water bottle set.' },
  { id: '46', name: 'RO Installation Kit', category: 'Accessories', price: 1200, dealerPrice: 850, image: images.filter, description: 'Complete basic RO installation kit.' },
  { id: '47', name: 'Float Valve', category: 'Accessories', price: 300, dealerPrice: 200, image: images.pump, description: 'Automatic tank water level control valve.' },
  { id: '48', name: 'Water Level Sensor', category: 'Accessories', price: 550, dealerPrice: 380, image: images.pump, description: 'Sensor for monitoring tank water level.' },
  { id: '49', name: 'RO Pipe Connector Set', category: 'Accessories', price: 400, dealerPrice: 280, image: images.filter, description: 'Replacement pipe connector set.' },
  { id: '50', name: 'Water Purifier Cleaning Kit', category: 'Accessories', price: 750, dealerPrice: 550, image: images.filter, description: 'Basic cleaning and maintenance kit.' },
];

const shuffledProducts = [
  ...products
].sort(() => Math.random() - 0.5);

export default shuffledProducts;
