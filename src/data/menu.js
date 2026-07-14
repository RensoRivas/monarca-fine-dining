import coastalScallop from '../assets/images/menu/coastal-scallop.jpg'
import forestEssence from '../assets/images/menu/forest-essence.jpg'
import wagyu from '../assets/images/menu/wagyu.jpg'
import midnightOrchid from '../assets/images/menu/midnight-orchid.jpg'
import heritageGarden from '../assets/images/menu/heritage-garden.jpg'
import amberNectar from '../assets/images/menu/amber-nectar.jpg'

const menu = [
  {
    id: 'coastal-scallop',
    name: 'Coastal Scallop',
    slug: 'coastal-scallop',
    price: '42',
    currency: '€',
    description: 'Hand-dived Atlantic scallop, sea urchin foam, pickled samphire, and elderflower gel.',
    image: coastalScallop,
    category: 'starter',
  },
  {
    id: 'forest-essence',
    name: 'Forest Essence',
    slug: 'forest-essence',
    price: '38',
    currency: '€',
    description: 'Wild mushroom consommé, truffle oil pearls, and crispy Jerusalem artichoke.',
    image: forestEssence,
    category: 'main',
  },
  {
    id: 'a5-wagyu',
    name: 'A5 Miyazaki Wagyu',
    slug: 'a5-miyazaki-wagyu',
    price: '95',
    currency: '€',
    description: 'Smoked over binchotan charcoal, black garlic purée, and seasonal root vegetable mosaic.',
    image: wagyu,
    category: 'main',
  },
  {
    id: 'midnight-orchid',
    name: 'Midnight Orchid',
    slug: 'midnight-orchid',
    price: '24',
    currency: '€',
    description: 'Valrhona dark chocolate mousse, hibiscus-infused raspberries, and gold leaf sugar shards.',
    image: midnightOrchid,
    category: 'dessert',
  },
  {
    id: 'heritage-garden',
    name: 'Heritage Garden',
    slug: 'heritage-garden',
    price: '32',
    currency: '€',
    description: 'Dehydrated beet textures, goat curd snow, and a vibrant garden herb chlorophyll oil.',
    image: heritageGarden,
    category: 'main',
  },
  {
    id: 'amber-nectar',
    name: 'Amber Nectar',
    slug: 'amber-nectar',
    price: '22',
    currency: '€',
    description: 'Artisan gin, distilled wild honey, saffron rim, and hand-carved crystal ice sphere.',
    image: amberNectar,
    category: 'drink',
  },
]

export default menu
