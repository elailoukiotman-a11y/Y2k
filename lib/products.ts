export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  longDescription: string;
  image: string;
  cbdContent: string;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: 'portal-brownie',
    name: 'Portal Brownie',
    price: 24.99,
    description: 'Travel through dimensions of flavor with our signature portal-infused brownie.',
    longDescription: 'Our most popular brownie! Infused with 25mg of premium CBD, this brownie will transport your taste buds across infinite dimensions. Made with dark chocolate from dimension C-137 and a hint of interdimensional spices. Perfect for those who want to get schwifty without the hangover.',
    image: '🌀',
    cbdContent: '25mg CBD per brownie',
    featured: true,
  },
  {
    id: 'pickle-rick-brownie',
    name: 'Pickle Rick Brownie',
    price: 27.99,
    description: 'The most scientifically advanced brownie in the multiverse. Pickle-flavored!',
    longDescription: 'I turned myself into a brownie, Morty! This unique creation combines the rich taste of chocolate with a subtle pickle essence that only a genius could conceive. Contains 30mg of CBD for maximum relaxation. Warning: May cause temporary feelings of being the smartest person in the room.',
    image: '🥒',
    cbdContent: '30mg CBD per brownie',
    featured: true,
  },
  {
    id: 'meeseeks-brownie',
    name: 'Mr. Meeseeks Brownie',
    price: 22.99,
    description: 'Existence is pain? Not with this brownie! Blue raspberry swirl edition.',
    longDescription: 'Look at me! I\'m a brownie that will help you relax and forget about your existential dread. Infused with 20mg of CBD and a delightful blue raspberry swirl. Each bite is designed to complete one task: making you feel amazing. Can do!',
    image: '💙',
    cbdContent: '20mg CBD per brownie',
    featured: true,
  },
  {
    id: 'plumbus-brownie',
    name: 'Plumbus Brownie',
    price: 29.99,
    description: 'Everyone has a Plumbus in their home, now you can eat one too!',
    longDescription: 'Made using the traditional Plumbus manufacturing process (minus the fleeb juice). This exotic brownie contains 35mg of CBD and flavors that are impossible to describe but universally loved. The schleem is repurposed for later batches, ensuring consistency across all dimensions.',
    image: '🔮',
    cbdContent: '35mg CBD per brownie',
    featured: false,
  },
  {
    id: 'szechuan-brownie',
    name: 'Szechuan Sauce Brownie',
    price: 99.99,
    description: 'The legendary brownie. Worth waiting 9 seasons for.',
    longDescription: 'That\'s my series arc, Morty! This ultra-rare brownie is infused with the essence of the legendary Szechuan sauce and contains a whopping 50mg of premium CBD. Only available in limited quantities. This is what drives me, Morty. This is my one-armed man!',
    image: '🏆',
    cbdContent: '50mg CBD per brownie',
    featured: true,
  },
  {
    id: 'cronenberg-brownie',
    name: 'Cronenberg Brownie',
    price: 26.99,
    description: 'A twisted, mutated brownie that somehow tastes incredible.',
    longDescription: 'We may have Cronenberged this brownie a little bit, but trust us, it\'s delicious. Contains 28mg of CBD and a mix of flavors that shouldn\'t work together but somehow do. Caramel, sea salt, and a hint of chaos. Not recommended for dimension C-137.',
    image: '🧬',
    cbdContent: '28mg CBD per brownie',
    featured: false,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find(product => product.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(product => product.featured);
}
