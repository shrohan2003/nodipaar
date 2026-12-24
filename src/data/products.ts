export type Dept = 'Women' | 'Men' | 'Accessories'
export type Family = 'white' | 'black' | 'grey' | 'red' | 'pink' | 'yellow' | 'green' | 'blue' | 'purple' | 'brown'
export type Fit = 'women' | 'men' | 'shoes'

export interface Colour {
  id: string
  name: string
  hex: string
  family: Family
  /** Photo keys, best one first. Files are in /public/photos. */
  photos: string[]
  /** Pieces left, in the same order as the product's sizes. */
  stock: number[]
}

export interface Product {
  slug: string
  name: string
  dept: Dept
  type: string
  price: number
  was?: number
  summary: string
  details: string[]
  fabric: string
  care: string
  fit?: Fit
  sizes: string[]
  colours: Colour[]
  goesWith: string[]
}

const W = ['XS', 'S', 'M', 'L', 'XL']
const M = ['S', 'M', 'L', 'XL', 'XXL']
const ONE = ['One size']

/** Listed in the order they appear as "Featured". */
export const products: Product[] = [
  {
    slug: 'kash-linen-sari', name: 'Kash sari', dept: 'Women', type: 'Saris', price: 6800,
    summary: 'White linen with small embroidered buds across the body and yellow brushstrokes on the anchal.',
    details: ['5.5 metres, with a 0.8 metre blouse piece', 'Hand-embroidered buds in red, yellow and pink', 'Soft enough to drape without starch'],
    fabric: 'Linen', care: 'Hand wash cold on its own for the first two washes. Dry in shade.', sizes: ONE,
    colours: [{ id: 'kash', name: 'Kash white', hex: '#f4f1f0', family: 'white', photos: ['sari-1', 'sari-2', 'sari-3'], stock: [6] }],
    goesWith: ['tan-flap-bag', 'jhilik-sunglasses', 'chador-check-shawl'],
  },
  {
    slug: 'oversized-white-shirt', name: 'Pal oversized shirt', dept: 'Women', type: 'Shirts', price: 2950,
    summary: 'A big, crisp shirt with dropped shoulders and full sleeves. Cut long enough to wear untucked.',
    details: ['Hidden button placket', 'Two-button cuffs', 'Curved hem, longer at the back'],
    fabric: 'Cotton poplin', care: 'Machine wash at 30°C. Iron while damp.', fit: 'women', sizes: W,
    colours: [{ id: 'white', name: 'Sail white', hex: '#f7f6f8', family: 'white', photos: ['oversized-1', 'oversized-2'], stock: [3, 7, 9, 5, 2] }],
    goesWith: ['tie-waist-trousers', 'check-box-bag', 'jhilik-sunglasses'],
  },
  {
    slug: 'bagan-sundress', name: 'Bagan sundress', dept: 'Women', type: 'Dresses', price: 3250,
    summary: 'A gathered cotton dress with adjustable straps and shell buttons, in four garden prints.',
    details: ['Adjustable straps', 'Elastic back panel', 'Side pockets'],
    fabric: 'Cotton voile', care: 'Machine wash at 30°C. Hang to dry.', fit: 'women', sizes: W,
    colours: [
      { id: 'coral', name: 'Coral daisy', hex: '#e8492f', family: 'red', photos: ['sun-coral-1', 'sun-coral-2', 'sun-coral-3'], stock: [2, 5, 6, 3, 0] },
      { id: 'navy', name: 'Night garden', hex: '#1e2a44', family: 'blue', photos: ['sun-navy-1', 'sun-navy-2', 'sun-navy-3', 'sun-navy-4'], stock: [4, 0, 8, 6, 2] },
      { id: 'violet', name: 'Violet mix', hex: '#8a6a9c', family: 'purple', photos: ['sun-violet-1', 'sun-violet-2'], stock: [0, 3, 4, 1, 1] },
      { id: 'stripe', name: 'Boat stripe', hex: '#7f90b0', family: 'blue', photos: ['sun-stripe-2', 'sun-stripe-1'], stock: [3, 3, 0, 2, 0] },
    ],
    goesWith: ['chador-check-shawl', 'tan-flap-bag', 'khal-canvas-shoes'],
  },
  {
    slug: 'band-collar-shirt', name: 'Ghat band-collar shirt', dept: 'Men', type: 'Shirts', price: 2450,
    summary: 'Short sleeves, a small band collar and a loose weave that lets the air through.',
    details: ['Band collar with one button', 'Straight hem for wearing out', 'Pre-washed, so it will not shrink'],
    fabric: 'Cotton and linen', care: 'Machine wash at 30°C. Iron while damp.', fit: 'men', sizes: M,
    colours: [{ id: 'white', name: 'Lime white', hex: '#f3f2f5', family: 'white', photos: ['band-2', 'band-1'], stock: [4, 9, 8, 3, 0] }],
    goesWith: ['khal-canvas-shoes', 'pathshala-cap', 'long-road-weekender'],
  },
  {
    slug: 'kolka-tunic', name: 'Kolka tunic', dept: 'Women', type: 'Tunics', price: 3600, was: 4200,
    summary: 'Large blue kolka motifs, finished with a cotton lace border at the neck, cuffs and hem.',
    details: ['Three-quarter sleeves', 'Button front to the waist', 'Lace border sewn by hand'],
    fabric: 'Viscose with cotton lace', care: 'Hand wash cold. Do not wring the lace.', fit: 'women', sizes: W,
    colours: [{ id: 'blue', name: 'River blue', hex: '#2c63b8', family: 'blue', photos: ['tunic-1', 'tunic-2', 'tunic-3'], stock: [1, 4, 0, 5, 2] }],
    goesWith: ['tie-waist-trousers', 'tan-flap-bag', 'jhilik-sunglasses'],
  },
  {
    slug: 'kuasha-hoodie', name: 'Kuasha hoodie', dept: 'Men', type: 'Hoodies and knits', price: 3400,
    summary: 'A heavy hoodie for foggy mornings. Boxy body, double-layer hood, no drawstring.',
    details: ['420 gsm brushed fleece', 'Double-layer hood', 'Ribbed side panels'],
    fabric: 'Cotton fleece', care: 'Machine wash inside out at 30°C.', fit: 'men', sizes: M,
    colours: [
      { id: 'clay', name: 'River clay', hex: '#8b7d70', family: 'brown', photos: ['hoodie-taupe-1'], stock: [3, 6, 6, 2, 1] },
      { id: 'mist', name: 'Mist', hex: '#d4d6d8', family: 'grey', photos: ['hoodie-marl-1', 'hoodie-marl-2'], stock: [5, 0, 4, 4, 2] },
    ],
    goesWith: ['dour-runners', 'pathshala-cap', 'everyday-crew-tee'],
  },
  {
    slug: 'chador-check-shawl', name: 'Chador check shawl', dept: 'Accessories', type: 'Scarves', price: 1650,
    summary: 'A large, light square with a brushed surface and a hand-pulled fringe.',
    details: ['130 × 130 cm', 'Hand-pulled fringe on all four sides', 'Folds small enough for a handbag'],
    fabric: 'Acrylic and wool', care: 'Hand wash cold. Dry flat.', sizes: ONE,
    colours: [
      { id: 'peach', name: 'Peach', hex: '#ee9a86', family: 'pink', photos: ['shawl-peach'], stock: [8] },
      { id: 'mustard-flower', name: 'Mustard flower', hex: '#e3df3f', family: 'yellow', photos: ['shawl-yellow'], stock: [5] },
      { id: 'fog', name: 'Fog', hex: '#cfcac4', family: 'grey', photos: ['shawl-grey'], stock: [0] },
    ],
    goesWith: ['mock-neck-knit', 'oversized-white-shirt', 'check-box-bag'],
  },
  {
    slug: 'kolapata-dress', name: 'Kolapata dress', dept: 'Women', type: 'Dresses', price: 3900,
    summary: 'Banana-leaf green with a deep ruffle, an elastic neckline and a wide tie belt.',
    details: ['Wear on or off the shoulder', 'Detachable belt', 'Fully lined'],
    fabric: 'Cotton sateen', care: 'Machine wash at 30°C. Iron on the inside.', fit: 'women', sizes: W,
    colours: [{ id: 'leaf', name: 'Banana leaf', hex: '#0f9a52', family: 'green', photos: ['green-1', 'green-2', 'green-3'], stock: [2, 4, 5, 0, 1] }],
    goesWith: ['tan-flap-bag', 'jhilik-sunglasses', 'khal-canvas-shoes'],
  },
  {
    slug: 'tie-waist-trousers', name: 'Haat tie-waist trousers', dept: 'Women', type: 'Trousers', price: 2700,
    summary: 'Easy, straight trousers with a soft tie belt. Smart enough for work, comfortable enough for the market.',
    details: ['High waist with tie belt', 'Slanted front pockets', 'Ankle length'],
    fabric: 'Cotton twill', care: 'Machine wash at 30°C.', fit: 'women', sizes: W,
    colours: [{ id: 'olive', name: 'Dried olive', hex: '#86806a', family: 'green', photos: ['trouser-1', 'trouser-2'], stock: [3, 6, 7, 4, 3] }],
    goesWith: ['deck-stripe-tee', 'oversized-white-shirt', 'khal-canvas-shoes'],
  },
  {
    slug: 'everyday-crew-tee', name: 'Everyday crew tee', dept: 'Men', type: 'T-shirts', price: 850,
    summary: 'The one you reach for first. A mid-weight tee in seven washed colours.',
    details: ['190 gsm jersey', 'Taped shoulders that keep their shape', 'Washed before cutting'],
    fabric: 'Cotton jersey', care: 'Machine wash at 40°C with similar colours.', fit: 'men', sizes: M,
    colours: [
      { id: 'teal', name: 'Pond teal', hex: '#2d7a66', family: 'green', photos: ['tee-teal'], stock: [9, 12, 10, 6, 3] },
      { id: 'red', name: 'Hibiscus', hex: '#f0150f', family: 'red', photos: ['tee-red'], stock: [6, 8, 0, 4, 2] },
      { id: 'purple', name: 'Aubergine', hex: '#5f4673', family: 'purple', photos: ['tee-purple'], stock: [5, 7, 9, 2, 0] },
      { id: 'green', name: 'Fern', hex: '#567450', family: 'green', photos: ['tee-green'], stock: [4, 10, 8, 5, 4] },
      { id: 'cobalt', name: 'Cobalt', hex: '#3e5580', family: 'blue', photos: ['tee-cobalt'], stock: [0, 6, 7, 7, 2] },
      { id: 'blue', name: 'Slate blue', hex: '#4b5a72', family: 'blue', photos: ['tee-blue'], stock: [7, 9, 9, 3, 1] },
      { id: 'grey', name: 'Storm', hex: '#56635f', family: 'grey', photos: ['tee-grey'], stock: [8, 0, 5, 5, 5] },
    ],
    goesWith: ['workshop-jacket', 'pathshala-cap', 'dour-runners'],
  },
  {
    slug: 'mock-neck-knit', name: 'Poush mock-neck knit', dept: 'Women', type: 'Hoodies and knits', price: 3850,
    summary: 'A textured rib knit with a short collar and wide sleeves, made for the cold weeks of January.',
    details: ['Mid-weight rib', 'Dropped shoulder', 'Boxy, hip-length fit'],
    fabric: 'Cotton and wool', care: 'Hand wash cold. Dry flat.', fit: 'women', sizes: W,
    colours: [{ id: 'rice', name: 'Rice', hex: '#e2dacd', family: 'white', photos: ['knit-1', 'knit-2'], stock: [2, 3, 5, 0, 0] }],
    goesWith: ['tie-waist-trousers', 'chador-check-shawl', 'black-day-bag'],
  },
  {
    slug: 'workshop-jacket', name: 'Karigor work jacket', dept: 'Men', type: 'Jackets', price: 5400,
    summary: 'An unlined jacket with a dry, nubby handle, based on the coats worn in old print workshops.',
    details: ['Three patch pockets', 'Horn-look buttons', 'Wide sleeves that roll easily'],
    fabric: 'Linen and cotton', care: 'Machine wash at 30°C. It softens with every wash.', fit: 'men', sizes: M,
    colours: [{ id: 'jute', name: 'Jute', hex: '#b9a888', family: 'brown', photos: ['chore-1', 'chore-2'], stock: [2, 3, 3, 1, 0] }],
    goesWith: ['everyday-crew-tee', 'band-collar-shirt', 'long-road-weekender'],
  },
  {
    slug: 'krishnochura-dress', name: 'Krishnochura dress', dept: 'Women', type: 'Dresses', price: 4600,
    summary: 'One shoulder, one big ruffle and the red of a krishnochura tree in May.',
    details: ['Side zip', 'Stretch fabric with a firm hold', 'Knee length'],
    fabric: 'Stretch crepe', care: 'Dry clean.', fit: 'women', sizes: W,
    colours: [{ id: 'red', name: 'Krishnochura red', hex: '#d8121c', family: 'red', photos: ['red-1', 'red-2', 'red-3'], stock: [0, 0, 0, 0, 0] }],
    goesWith: ['check-box-bag', 'jhilik-sunglasses', 'raat-leather-jacket'],
  },
  {
    slug: 'tan-flap-bag', name: 'Tan flap bag', dept: 'Accessories', type: 'Bags', price: 2900,
    summary: 'A slim envelope bag. Carry it as a clutch, or clip on the strap and forget it is there.',
    details: ['29 × 19 × 4 cm', 'Removable, adjustable strap', 'Magnetic closure and one inner pocket'],
    fabric: 'Grained leather', care: 'Wipe with a dry cloth. Keep away from rain.', sizes: ONE,
    colours: [{ id: 'tan', name: 'Tan', hex: '#a8562c', family: 'brown', photos: ['flap-2', 'flap-1', 'flap-3'], stock: [7] }],
    goesWith: ['kash-linen-sari', 'everyday-poplin-shirt', 'bagan-sundress'],
  },
  {
    slug: 'everyday-poplin-shirt', name: 'Office-to-ghat shirt', dept: 'Women', type: 'Shirts', price: 2350,
    summary: 'A light shirt with soft pockets. Roll the sleeves and it is ready for the weekend.',
    details: ['Two chest pockets', 'Sleeve tabs for rolling', 'Slightly sheer: wear a skin-tone layer'],
    fabric: 'Washed cotton', care: 'Machine wash at 30°C.', fit: 'women', sizes: W,
    colours: [{ id: 'white', name: 'Cloud', hex: '#eef0f3', family: 'white', photos: ['poplin-1', 'poplin-2', 'poplin-3'], stock: [4, 8, 8, 6, 4] }],
    goesWith: ['tie-waist-trousers', 'tan-flap-bag', 'silk-square'],
  },
  {
    slug: 'silk-square', name: 'Printed silk square', dept: 'Accessories', type: 'Scarves', price: 1250,
    summary: 'A small square for the neck, the hair or the handle of a bag. Three prints.',
    details: ['53 × 53 cm', 'Contrast rolled edge', 'Printed on one side'],
    fabric: 'Silk twill', care: 'Dry clean or hand wash in cold water.', sizes: ONE,
    colours: [
      { id: 'bird', name: 'Hornbill', hex: '#2c5b48', family: 'green', photos: ['silk-bird-1', 'silk-bird-2'], stock: [6] },
      { id: 'mustard', name: 'Mustard stripe', hex: '#d08a14', family: 'yellow', photos: ['silk-must-1', 'silk-must-2'], stock: [4] },
      { id: 'navy', name: 'Ferry stripe', hex: '#1f2440', family: 'blue', photos: ['silk-navy-1'], stock: [9] },
    ],
    goesWith: ['everyday-poplin-shirt', 'black-day-bag', 'oversized-white-shirt'],
  },
  {
    slug: 'nouka-shell-jacket', name: 'Nouka shell jacket', dept: 'Men', type: 'Jackets', price: 4300,
    summary: 'A packable shell in sky and deep water. Keeps off wind and a short burst of rain.',
    details: ['Water-repellent, not fully waterproof', 'Zipped chest pocket', 'Packs into its own hood'],
    fabric: 'Recycled nylon', care: 'Machine wash cold. Do not use fabric softener.', fit: 'men', sizes: M,
    colours: [{ id: 'sky', name: 'Sky and deep water', hex: '#1a9fd9', family: 'blue', photos: ['shell-1', 'shell-2', 'shell-3'], stock: [3, 5, 4, 4, 1] }],
    goesWith: ['dour-runners', 'everyday-crew-tee', 'pathshala-cap'],
  },
  {
    slug: 'dheu-ruffle-dress', name: 'Dheu ruffle dress', dept: 'Women', type: 'Dresses', price: 3450,
    summary: 'Fine dots on a floating crepe, with a ruffle that moves like a small wave.',
    details: ['Adjustable straps', 'Fully lined', 'Low back'],
    fabric: 'Crepe', care: 'Hand wash cold. Hang to dry.', fit: 'women', sizes: W,
    colours: [
      { id: 'white', name: 'Foam', hex: '#f1efee', family: 'white', photos: ['ruffle-white-1', 'ruffle-white-2', 'ruffle-white-3'], stock: [2, 0, 3, 3, 0] },
      { id: 'navy', name: 'Deep water', hex: '#20263c', family: 'blue', photos: ['ruffle-navy-1', 'ruffle-navy-2', 'ruffle-navy-3'], stock: [3, 5, 6, 1, 1] },
    ],
    goesWith: ['chador-check-shawl', 'black-day-bag', 'jhilik-sunglasses'],
  },
  {
    slug: 'khal-canvas-shoes', name: 'Khal canvas shoes', dept: 'Accessories', type: 'Shoes', price: 2600,
    summary: 'Navy canvas on a flat white sole, with leather laces and a cushioned collar.',
    details: ['Rubber cup sole', 'Leather laces and collar', 'Removable insole'],
    fabric: 'Cotton canvas', care: 'Brush off dry mud, then wipe with a damp cloth.', fit: 'shoes', sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colours: [{ id: 'navy', name: 'Navy', hex: '#28345c', family: 'blue', photos: ['canvas-1', 'canvas-2', 'canvas-3'], stock: [2, 3, 4, 0, 5, 4, 1] }],
    goesWith: ['band-collar-shirt', 'tie-waist-trousers', 'bagan-sundress'],
  },
  {
    slug: 'raat-leather-jacket', name: 'Raat leather jacket', dept: 'Women', type: 'Jackets', price: 12500,
    summary: 'A straight, collared jacket in soft black leather. Wear it on, or just over the shoulders.',
    details: ['Soft lamb leather', 'Shirt collar and hidden buttons', 'Satin lining'],
    fabric: 'Leather', care: 'Specialist leather clean only.', fit: 'women', sizes: W,
    colours: [{ id: 'black', name: 'Midnight', hex: '#17181b', family: 'black', photos: ['leather-1', 'leather-2'], stock: [1, 2, 2, 1, 0] }],
    goesWith: ['dheu-ruffle-dress', 'deck-stripe-tee', 'black-day-bag'],
  },
  {
    slug: 'deck-stripe-tee', name: 'Deck stripe tee', dept: 'Women', type: 'T-shirts', price: 1150,
    summary: 'Yarn-dyed black and white stripes that line up at the side seams.',
    details: ['Yarn-dyed, so the stripes do not fade', 'Relaxed fit', 'Ribbed neck'],
    fabric: 'Cotton jersey', care: 'Machine wash at 40°C.', fit: 'women', sizes: W,
    colours: [{ id: 'stripe', name: 'Black and white', hex: '#2a2a2c', family: 'black', photos: ['stripe-1', 'stripe-2'], stock: [6, 9, 9, 7, 3] }],
    goesWith: ['tie-waist-trousers', 'raat-leather-jacket', 'khal-canvas-shoes'],
  },
  {
    slug: 'elish-flannel-shirt', name: 'Elish flannel shirt', dept: 'Men', type: 'Shirts', price: 2250, was: 2650,
    summary: 'A brushed red and black check, thick enough to wear open as a light jacket.',
    details: ['Brushed on both sides', 'Chest pocket', 'Curved hem'],
    fabric: 'Cotton flannel', care: 'Machine wash at 30°C.', fit: 'men', sizes: M,
    colours: [{ id: 'red', name: 'Red check', hex: '#a51427', family: 'red', photos: ['flannel-1', 'flannel-2'], stock: [2, 4, 6, 6, 3] }],
    goesWith: ['everyday-crew-tee', 'dour-runners', 'pathshala-cap'],
  },
  {
    slug: 'jaali-lace-top', name: 'Jaali lace top', dept: 'Women', type: 'Tunics', price: 1950,
    summary: 'Geometric lace inspired by carved window screens, lined through the body and open at the shoulder.',
    details: ['Open lace yoke', 'Lined body', 'Curved hem'],
    fabric: 'Cotton lace', care: 'Hand wash cold. Dry flat.', fit: 'women', sizes: W,
    colours: [{ id: 'white', name: 'Chalk', hex: '#f2f1ef', family: 'white', photos: ['lace-1', 'lace-2'], stock: [3, 4, 0, 4, 1] }],
    goesWith: ['tie-waist-trousers', 'tan-flap-bag', 'khal-canvas-shoes'],
  },
  {
    slug: 'raat-bomber', name: 'Raat bomber', dept: 'Men', type: 'Jackets', price: 4900,
    summary: 'A light padded bomber with a clean front. Black outside, black inside, no logos.',
    details: ['Light padding', 'Two-way zip', 'Ribbed collar, cuffs and hem'],
    fabric: 'Nylon satin', care: 'Machine wash cold. Hang to dry.', fit: 'men', sizes: M,
    colours: [{ id: 'black', name: 'Midnight', hex: '#1b1c1f', family: 'black', photos: ['bomber-1', 'bomber-2'], stock: [1, 3, 5, 2, 2] }],
    goesWith: ['dour-runners', 'char-boxy-tee', 'long-road-weekender'],
  },
  {
    slug: 'char-boxy-tee', name: 'Char boxy tee', dept: 'Men', type: 'T-shirts', price: 1100,
    summary: 'Heavy, undyed cotton in a wide cut, the colour of dry river sand.',
    details: ['240 gsm jersey', 'Undyed: small flecks are natural', 'Wide body, short sleeves'],
    fabric: 'Undyed cotton', care: 'Machine wash at 30°C. No bleach.', fit: 'men', sizes: M,
    colours: [{ id: 'sand', name: 'River sand', hex: '#ddcdb9', family: 'brown', photos: ['boxy-1', 'boxy-2'], stock: [5, 8, 8, 4, 2] }],
    goesWith: ['workshop-jacket', 'raat-bomber', 'dour-runners'],
  },
  {
    slug: 'check-box-bag', name: 'Jaam box bag', dept: 'Accessories', type: 'Bags', price: 3400,
    summary: 'A small, firm bag in jaam purple with a carved metal clasp.',
    details: ['20 × 16 × 9 cm', 'Long, adjustable strap', 'Two inner compartments'],
    fabric: 'Grained leather', care: 'Wipe with a dry cloth.', sizes: ONE,
    colours: [{ id: 'jaam', name: 'Jaam', hex: '#6a3b42', family: 'purple', photos: ['box-1', 'box-2'], stock: [3] }],
    goesWith: ['oversized-white-shirt', 'kash-linen-sari', 'mock-neck-knit'],
  },
  {
    slug: 'pocket-ringer-tee', name: 'Pocket ringer tee', dept: 'Women', type: 'T-shirts', price: 990,
    summary: 'Bright red with a white collar, one navy cuff and one yellow. The cuffs are meant to be different.',
    details: ['Contrast collar and cuffs', 'Chest pocket', 'Regular fit'],
    fabric: 'Cotton jersey', care: 'Machine wash at 30°C, inside out.', fit: 'women', sizes: W,
    colours: [{ id: 'red', name: 'Signal red', hex: '#d7142b', family: 'red', photos: ['ringer-2', 'ringer-1', 'ringer-3'], stock: [4, 6, 7, 0, 2] }],
    goesWith: ['tie-waist-trousers', 'khal-canvas-shoes', 'jhilik-sunglasses'],
  },
  {
    slug: 'jhilik-sunglasses', name: 'Jhilik sunglasses', dept: 'Accessories', type: 'Eyewear', price: 1450,
    summary: 'Small tinted frames in two shapes. Light on the nose, loud in photos.',
    details: ['UV400 lenses', 'Acetate frame', 'Comes with a soft pouch'],
    fabric: 'Acetate', care: 'Rinse, then dry with a soft cloth.', sizes: ONE,
    colours: [
      { id: 'pink', name: 'Rose water', hex: '#eba995', family: 'pink', photos: ['sun-pink'], stock: [10] },
      { id: 'white', name: 'Shell', hex: '#ecdfd9', family: 'white', photos: ['sun-white'], stock: [6] },
      { id: 'blue', name: 'Sky', hex: '#7fb0e0', family: 'blue', photos: ['sun-blue'], stock: [2] },
    ],
    goesWith: ['bagan-sundress', 'oversized-white-shirt', 'kash-linen-sari'],
  },
  {
    slug: 'long-road-weekender', name: 'Long road weekender', dept: 'Accessories', type: 'Bags', price: 9800,
    summary: 'Waxed leather with room for three days. Every scratch adds to it.',
    details: ['50 × 28 × 24 cm, about 33 litres', 'Side and end pockets', 'Shoulder strap included'],
    fabric: 'Waxed leather', care: 'Wax twice a year. Dry slowly if wet.', sizes: ONE,
    colours: [{ id: 'brown', name: 'Old boat', hex: '#6b3524', family: 'brown', photos: ['weekender-1', 'weekender-2'], stock: [2] }],
    goesWith: ['workshop-jacket', 'band-collar-shirt', 'pathshala-cap'],
  },
  {
    slug: 'phul-satin-cami', name: 'Phul satin cami', dept: 'Women', type: 'Tunics', price: 2100,
    summary: 'Deep blue satin with two embroidered flowers, placed like a pair of brooches.',
    details: ['Adjustable straps', 'Embroidered flowers', 'Straight hem'],
    fabric: 'Satin', care: 'Hand wash cold, inside out.', fit: 'women', sizes: W,
    colours: [{ id: 'blue', name: 'Ink blue', hex: '#142a63', family: 'blue', photos: ['cami-1', 'cami-2'], stock: [2, 5, 4, 0, 0] }],
    goesWith: ['raat-leather-jacket', 'black-day-bag', 'tie-waist-trousers'],
  },
  {
    slug: 'dour-runners', name: 'Dour runners', dept: 'Accessories', type: 'Shoes', price: 3700,
    summary: 'Black knit on a light white sole. Built for walking across the city, happy to run for a bus.',
    details: ['Breathable knit upper', 'Foam sole', 'Speckled laces'],
    fabric: 'Polyester knit', care: 'Hand wash. Remove the laces first.', fit: 'shoes', sizes: ['39', '40', '41', '42', '43', '44'],
    colours: [{ id: 'black', name: 'Black and white', hex: '#202124', family: 'black', photos: ['runner-2', 'runner-1'], stock: [3, 4, 6, 6, 3, 0] }],
    goesWith: ['kuasha-hoodie', 'nouka-shell-jacket', 'everyday-crew-tee'],
  },
  {
    slug: 'black-day-bag', name: 'Black day bag', dept: 'Accessories', type: 'Bags', price: 5200,
    summary: 'A soft, roomy bag that fits a laptop, a lunch box and an umbrella.',
    details: ['38 × 28 × 14 cm', 'Fits a 13-inch laptop', 'Two handles and a long strap'],
    fabric: 'Soft leather', care: 'Wipe with a dry cloth. Fill with paper to store.', sizes: ONE,
    colours: [{ id: 'black', name: 'Black', hex: '#1d1d20', family: 'black', photos: ['daybag-2', 'daybag-1', 'daybag-3'], stock: [4] }],
    goesWith: ['everyday-poplin-shirt', 'mock-neck-knit', 'raat-leather-jacket'],
  },
  {
    slug: 'jonaki-sequin-dress', name: 'Jonaki sequin dress', dept: 'Women', type: 'Dresses', price: 7200,
    summary: 'Large sequins that catch the light one at a time, like fireflies over a field.',
    details: ['Hand-placed sequins', 'Thin adjustable straps', 'Soft lining, so nothing scratches'],
    fabric: 'Sequins on mesh', care: 'Dry clean.', fit: 'women', sizes: W,
    colours: [{ id: 'night', name: 'Firefly night', hex: '#1c2136', family: 'black', photos: ['sequin-1', 'sequin-2'], stock: [1, 2, 1, 1, 0] }],
    goesWith: ['raat-leather-jacket', 'check-box-bag', 'chador-check-shawl'],
  },
  {
    slug: 'long-sleeve-tee', name: 'Kalo long-sleeve tee', dept: 'Men', type: 'T-shirts', price: 1200,
    summary: 'A long, plain black tee with a tiny chest pocket. Good alone and better under a jacket.',
    details: ['180 gsm jersey', 'Long, straight body', 'Flat seams'],
    fabric: 'Cotton jersey', care: 'Machine wash at 30°C, inside out.', fit: 'men', sizes: M,
    colours: [{ id: 'black', name: 'Black', hex: '#141416', family: 'black', photos: ['longtee-1'], stock: [6, 7, 7, 5, 4] }],
    goesWith: ['workshop-jacket', 'nouka-shell-jacket', 'dour-runners'],
  },
  {
    slug: 'pathshala-cap', name: 'Pathshala cap', dept: 'Accessories', type: 'Hats', price: 750,
    summary: 'A six-panel cap in mustard canvas with a blank leather patch.',
    details: ['Adjustable strap', 'Leather patch', 'Flat brim that can be curved'],
    fabric: 'Cotton canvas', care: 'Spot clean.', sizes: ONE,
    colours: [{ id: 'mustard', name: 'Mustard', hex: '#a5792a', family: 'yellow', photos: ['cap-1', 'cap-2'], stock: [11] }],
    goesWith: ['kuasha-hoodie', 'everyday-crew-tee', 'nouka-shell-jacket'],
  },
]

const bySlug = new Map(products.map((p) => [p.slug, p]))
export const findProduct = (slug: string | undefined) => (slug ? bySlug.get(slug) : undefined)
export const findColour = (product: Product, id: string | null | undefined) =>
  product.colours.find((c) => c.id === id) ?? product.colours[0]!

export const stockOf = (product: Product, colour: string, size: string) =>
  product.colours.find((c) => c.id === colour)?.stock[product.sizes.indexOf(size)] ?? 0
export const totalStock = (product: Product) => product.colours.flatMap((c) => c.stock).reduce((a, b) => a + b, 0)

export const DEPTS: Dept[] = ['Women', 'Men', 'Accessories']
export const TYPES = [...new Set(products.map((p) => p.type))].sort()
export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
export const FAMILIES: { id: Family; name: string; hex: string }[] = [
  { id: 'red', name: 'Red', hex: '#d8121c' },
  { id: 'pink', name: 'Pink', hex: '#ee9a86' },
  { id: 'yellow', name: 'Yellow', hex: '#e9c81e' },
  { id: 'green', name: 'Green', hex: '#0f8a4c' },
  { id: 'blue', name: 'Blue', hex: '#2c63b8' },
  { id: 'purple', name: 'Purple', hex: '#6a4478' },
  { id: 'brown', name: 'Brown', hex: '#9a6a45' },
  { id: 'black', name: 'Black', hex: '#1b1c1f' },
  { id: 'grey', name: 'Grey', hex: '#b4b9bd' },
  { id: 'white', name: 'White', hex: '#f4f1f0' },
]
