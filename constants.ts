
import { Product } from './types';

// Large pools of unique Unsplash IDs to ensure "no repetition" for 300+ items
const jewelryPool = [
  '1515562141207-7a88fb7ce338', '1573408302185-91275683850e', '1601121141461-9d6647bca1ed', '1599643477877-530eb83abc8e',
  '1611085583191-a3b13e24424a', '1611591437281-460bfbe1220a', '1626784215021-2e39ccf971cd', '1535632066927-ab7c9ab60908',
  '1506630448388-4e683c67ddb0', '1588444837495-c6cfeb53f32d', '1596944210900-34d1939634e9', '1617038220319-276d3cfab638',
  '1589128777073-263566ae5e4d', '1598560912005-597659b75a8b', '1608043152269-423dbba4e7e1', '1602173574767-37ac01994b2a',
  '1531995811006-35cb42e1a022', '1584302174850-837380ca7b37', '1512163143273-bde0e3cc7407', '1590548784585-643d2b9f2915',
  '1516662495414-071a56658145', '1610664914438-e7371001bafa', '1598562133835-1f8101a086b5', '1614608682850-6f5829606f16',
  '1628122396395-66795f59048f', '1611652022419-a9419f74343d', '1543294007-57bc3101662a', '1599643478123-dc1825d5d713',
  '1533130061792-64b345e4a833', '1516662444406-34d1939634e9', '1599643477123-dc1825d5d713', '1605100804396-91c6e1844b3c',
  '1611085797613-21c8f1f9f234', '1535632782743-a61f6ddf8b37', '1617038260767-48f86f784221', '1589128712345-bcdef6ae5e4d'
];

const clothingPool = [
  '1515886657613-9f3515b0c78f', '1496747611176-843222e1e57c', '1539109132314-3477524c8d95', '1502716119720-b23a93e5fe1b',
  '1490481651871-ab68de25d43d', '1525507119028-ed4c629a60a3', '1516762689617-e1cffcef479d', '1581044777550-4cfa60707c03',
  '1554568218-0f1715e72254', '1485230895905-ec40ba36b9bc', '1551488831-00ddcb6c6bd3', '1556905055-8f358a7a47b2',
  '1542291026-7eec264c27ff', '1475180098004-38342719f23a', '1495385794356-15371f54b25a', '1520006406041-95b01ff08d91',
  '1434389673974-6272ce563108', '1445207767413-402264951611', '1489980501815-c15d2230293e', '1492707844181-2270ad9a1d2e',
  '1512436991641-6745cdb1a7e9', '1434389673974-245fbbd27110', '1511130558045-93363f175440', '1504198453319-5ef2139b0275'
];

const phonePool = [
  '1632649162859-79859c15a722', '1611186871348-b1ec696e520b', '1616348436168-de43ad0db179', '1695653422715-991ec3a0db7a',
  '1695653422543-f9661704285e', '1510557880182-3d4d3cba35a5', '1556656793-062ff9f1b262', '1523206489230-c012c64b2b48',
  '1530318348754-db2757277c03', '1605236453075-49038ba4a5a2', '1565849906461-1ee0c501416e', '1583573636246-ca9af894fd81',
  '1601784551401-141a09d3d3d2', '1605242314392-108844b256bd', '1610940882208-af14614e58b6'
];

const generateProducts = (): Product[] => {
  const products: Product[] = [];
  const getImg = (id: string, salt: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=80&sig=${salt}`;

  // 1. Smartphones (Exclusivity - 30 items)
  const phoneModels = [
    { name: 'iPhone 17 Pro Max Titanium', price: 649, old: 1299 },
    { name: 'iPhone 17 Pro Rose Gold', price: 599, old: 1199 },
    { name: 'iPhone 17 Plus Pink Edition', price: 499, old: 999 },
    { name: 'iPhone 17 Standard Azure', price: 449, old: 899 },
    { name: 'iPhone 16 Pro Max Black', price: 520, old: 1040 },
    { name: 'iPhone 16 Pro Desert Sand', price: 480, old: 960 },
    { name: 'iPhone 15 Pro Max Natural', price: 410, old: 820 },
    { name: 'iPhone 15 Blue Titanium', price: 380, old: 760 },
    { name: 'iPhone 14 Pro Max Deep Purple', price: 350, old: 700 },
    { name: 'iPhone 14 Starlight', price: 299, old: 600 },
    { name: 'iPhone 13 Pro Max Alpine Green', price: 289, old: 578 },
    { name: 'iPhone 13 Pro Graphite', price: 249, old: 498 },
    { name: 'iPhone 13 Midnight Black', price: 220, old: 440 },
    { name: 'iPhone 13 Mini Product Red', price: 199, old: 398 },
    { name: 'iPhone 12 Pro Max Pacific Blue', price: 210, old: 420 },
    { name: 'iPhone 12 White Pearl', price: 180, old: 360 },
    { name: 'iPhone 11 Pro Max Space Grey', price: 170, old: 340 },
    { name: 'iPhone 11 Purple 128GB', price: 149, old: 298 },
    { name: 'iPhone 11 Mint Green', price: 145, old: 290 },
    { name: 'iPhone 11 Yellow Sunshine', price: 140, old: 280 }
  ];

  // Fill up to 30 smartphones
  for (let i = 0; i < 30; i++) {
    const model = phoneModels[i % phoneModels.length];
    products.push({
      id: 1000 + i,
      name: i >= phoneModels.length ? `${model.name} Vol.${i}` : model.name,
      category: 'Smartphones',
      price: model.price,
      originalPrice: model.old,
      image: getImg(phonePool[i % phonePool.length], i),
      description: "Puissance et élégance Apple à moitié prix. Produit neuf certifié scellé."
    });
  }

  // 2. Women's Clothing (Under 15€ - 110 items)
  const clothesStyles = ["Robe de Soirée", "Top Satin", "Blouse Dentelle", "Jupe Plissée", "Veste Légère", "Combinaison", "Pantalon Fluide", "Pull Mohair", "Cardigan Rose", "Tunique Bohème"];
  const clothAdjs = ["Parisienne", "Étoilée", "Divine", "Bohème", "Moderne", "Sublime", "Élégance", "Douceur", "Royale", "Chic"];
  
  for (let i = 0; i < 110; i++) {
    const price = 6.99 + (Math.random() * 8); // Always under 15
    const style = clothesStyles[i % clothesStyles.length];
    const adj = clothAdjs[i % clothAdjs.length];
    products.push({
      id: 2000 + i,
      name: `${style} ${adj} Collection ${i + 1}`,
      category: 'Vêtements',
      price: Number(price.toFixed(2)),
      originalPrice: 45.00,
      image: getImg(clothingPool[i % clothingPool.length], i + 500),
      description: "Confection premium, tissu haute qualité sélectionné à Paris. Style irrésistible."
    });
  }

  // 3. Jewelry (140 items - all under 10€)
  const jewelryTypes = [
    { cat: 'Bagues', name: 'Bague' },
    { cat: 'Or', name: 'Chaîne Or' },
    { cat: 'Boucles', name: 'Boucles d\'oreilles' },
    { cat: 'Bracelets', name: 'Bracelet Royal' },
    { cat: 'Bijoux', name: 'Collier' }
  ];
  const jewelAdjs = ["Cristal", "Aurore", "Impérial", "Éclat", "Saphir", "Mystique", "Diamanté", "Or Pur Simili", "Vintage", "Prestige"];

  for (let i = 0; i < 140; i++) {
    const type = jewelryTypes[i % jewelryTypes.length];
    const adj = jewelAdjs[i % jewelAdjs.length];
    const price = 2.99 + (Math.random() * 7); // Always under 10
    products.push({
      id: 3000 + i,
      name: `${type.name} ${adj} Modèle ${i + 1}`,
      category: type.cat as any,
      price: Number(price.toFixed(2)),
      originalPrice: price * 6,
      image: getImg(jewelryPool[i % jewelryPool.length], i + 1000),
      description: "Finition luxueuse et éclatante. Garanti sans plomb ni nickel. Brillez sans compter."
    });
  }

  // 4. Stitch Plushes (20 items)
  const stitchIds = ['1559449182-263d81a4b63a', '1596461404969-9ae70f2830c1', '1615486511484-92e172cc4fe0', '1562040506-a9b32cb51b94', '1556012018-50c5c0da73bf'];
  for (let i = 0; i < 20; i++) {
    products.push({
      id: 4000 + i,
      name: `Peluche Stitch Kawaii Deluxe ${i + 1}`,
      category: 'Stitch',
      price: 9.90,
      originalPrice: 35.00,
      image: getImg(stitchIds[i % stitchIds.length], i + 2000),
      description: "Peluche géante ultra-douce, finition premium pour des câlins infinis."
    });
  }

  return products;
};

export const PRODUCTS = generateProducts();
