/**
 * Portfolio entries. Every entry below is a CONCEPT, not a completed Muna event.
 * Replace each one as real photographs become available and set `concept: false`.
 *
 * `image` and `gallery` use the names defined in images.js.
 * `service` is a slug from services.js.
 */
export const projects = [
  {
    id: 1,
    slug: 'the-long-table',
    title: 'The long table',
    category: 'Weddings',
    description: 'One table for everyone, under a ceiling of soft drapes.',
    story:
      'A single table changes how a wedding dinner feels: nobody is seated at the back. The flowers stay low so guests can see each other, and the candles rise above them to carry the light upwards into the fabric.',
    details: ['Ceiling drapes', 'Low floral runner', 'Taper candles', 'Linen to the floor'],
    image: 'longTable',
    gallery: ['longTable', 'tableSetting', 'drapery'],
    service: 'wedding-styling',
    concept: true,
  },
  {
    id: 2,
    slug: 'the-quiet-stage',
    title: 'The quiet stage',
    category: 'Corporate',
    description: 'Layered panels and warm uplight in place of a printed banner.',
    story:
      'A stage built from plain panels at different heights, with one fluted column at its centre. The colours do the work a logo wall usually would, and the speakers remain the brightest thing in the room.',
    details: ['Layered stage panels', 'Conversation seating', 'Floral groupings', 'Warm uplighting'],
    image: 'corporateStage',
    gallery: ['corporateStage'],
    service: 'corporate-events',
    concept: true,
  },
  {
    id: 3,
    slug: 'the-aisle',
    title: 'The aisle',
    category: 'Weddings',
    description: 'Flowers at floor level, leading the eye to one arch.',
    story:
      'The flowers begin at the first row and gather towards the arch, so the walk itself builds the moment. Pleated drapes behind keep the background quiet for the photographs.',
    details: ['Floral arch', 'Aisle flowers', 'Pleated backdrop', 'Fabric runner'],
    image: 'ceremonyAisle',
    gallery: ['ceremonyAisle', 'bloomVessel', 'drapery'],
    service: 'wedding-styling',
    concept: true,
  },
  {
    id: 4,
    slug: 'lantern-supper',
    title: 'Lantern supper',
    category: 'Private celebrations',
    description: 'A low table, floor cushions and a sky made of paper.',
    story:
      'Seating guests on the floor makes a large room feel close. Lanterns in several sizes hang at uneven heights, bringing the ceiling down and the conversation in.',
    details: ['Paper lanterns', 'Low dining table', 'Floor cushions', 'Small floral arrangements'],
    image: 'lanternSupper',
    gallery: ['lanternSupper', 'bloomVessel'],
    service: 'private-celebrations',
    concept: true,
  },
  {
    id: 5,
    slug: 'cake-and-cloth',
    title: 'Cake and cloth',
    category: 'Birthdays',
    description: 'A birthday told through texture instead of balloons.',
    story:
      'Heavy folds of fabric, a linen table and a cake finished with fresh flowers. Candles at floor level give the whole scene a glow that works as well in person as it does on camera.',
    details: ['Draped backdrop', 'Cake table', 'Plinths', 'Floor candles'],
    image: 'cakeTable',
    gallery: ['cakeTable', 'drapery'],
    service: 'birthday-celebrations',
    concept: true,
  },
  {
    id: 6,
    slug: 'the-question',
    title: 'The question',
    category: 'Private celebrations',
    description: 'A path of candles, and an arch at the end of it.',
    story:
      'Everything unnecessary is left in the dark. The candles draw a path, the petals soften it, and the arch marks the place to stop.',
    details: ['Floral arch', 'Candle pathway', 'Loose petals'],
    image: 'candlelitArch',
    gallery: ['candlelitArch'],
    service: 'proposal-setups',
    concept: true,
  },
  {
    id: 7,
    slug: 'under-the-flowers',
    title: 'Under the flowers',
    category: 'Private celebrations',
    description: 'A small round table beneath a suspended garden.',
    story:
      'With only a few guests, the flowers can go overhead. The suspended arrangement gives the table its own ceiling and leaves the surface clear for food.',
    details: ['Suspended florals', 'Round table styling', 'Pleated backdrop'],
    image: 'hangingFlorals',
    gallery: ['hangingFlorals', 'bloomVessel'],
    service: 'baby-showers',
    concept: true,
  },
  {
    id: 8,
    slug: 'one-room-by-evening',
    title: 'One room, by evening',
    category: 'Weddings',
    description: 'The same four walls, from bare to candlelit.',
    story:
      'A study in what styling changes. The architecture stays as it was; the ceiling is softened, the table finds its line, and by evening the light belongs to the candles.',
    details: ['Room transformation', 'Ceiling drapes', 'Candlelight', 'Long table'],
    image: 'roomDressed',
    gallery: ['roomDressed', 'roomPrepared', 'roomPlanned', 'roomBare'],
    service: 'wedding-styling',
    concept: true,
  },
]

export const categories = ['Weddings', 'Birthdays', 'Corporate', 'Private celebrations']

/** Shown on the homepage, in this order. */
export const featuredSlugs = ['the-quiet-stage', 'the-question', 'cake-and-cloth', 'lantern-supper', 'the-aisle']

export const findProject = (slug) => projects.find((project) => project.slug === slug)
