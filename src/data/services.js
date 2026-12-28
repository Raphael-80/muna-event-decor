/**
 * Provisional services. Edit, reorder, add or remove freely: the homepage,
 * services page, footer and booking form all read from this list.
 *
 * `project` is the slug of a related entry in projects.js (or null).
 */
export const services = [
  {
    slug: 'wedding-styling',
    name: 'Wedding styling',
    summary: 'Ceremony, reception and every view between them, designed as one story.',
    description:
      'We look at the day as a whole: what guests see as they arrive, what frames the vows, and how the room feels once the candles are lit. Each part is designed to belong with the next.',
    mayInclude: ['Ceremony backdrop and aisle', 'Reception tables', 'Floral arrangements', 'Draping and lighting', 'Couple’s table'],
    image: 'ceremonyAisle',
    project: 'the-aisle',
  },
  {
    slug: 'birthday-celebrations',
    name: 'Birthday celebrations',
    summary: 'A setting shaped around the person, at any age.',
    description:
      'The best birthdays feel like the person they are for. We start with their tastes and build a setting around them, from the cake table to the corner everyone wants a photograph in.',
    mayInclude: ['Cake or dessert table', 'Backdrop design', 'Table styling', 'Candles and flowers'],
    image: 'cakeTable',
    project: 'cake-and-cloth',
  },
  {
    slug: 'bridal-showers',
    name: 'Bridal showers',
    summary: 'An unhurried table for the people closest to the bride.',
    description:
      'Smaller gatherings reward closer attention. Guests sit with these details for hours, so we design at arm’s length: the fold of a napkin, the height of the flowers, the light across the table.',
    mayInclude: ['Table design', 'Place settings', 'Floral centrepieces', 'Photo area'],
    image: 'tableSetting',
    project: 'the-long-table',
  },
  {
    slug: 'corporate-events',
    name: 'Corporate events',
    summary: 'Stages and rooms that carry a brand without shouting it.',
    description:
      'Launches, conferences, dinners and award nights. We translate a brand into material, proportion and light, so the room makes the impression before anyone takes the stage.',
    mayInclude: ['Stage and set design', 'Branded backdrops', 'Guest seating', 'Entrance and registration areas'],
    image: 'corporateStage',
    project: 'the-quiet-stage',
  },
  {
    slug: 'baby-showers',
    name: 'Baby showers',
    summary: 'Soft, warm settings for welcoming someone new.',
    description:
      'Gentle colour, natural texture and somewhere comfortable to sit. We create a calm setting for family and friends to gather before everything changes.',
    mayInclude: ['Welcome area', 'Table styling', 'Suspended or standing florals', 'Gift table'],
    image: 'hangingFlorals',
    project: 'under-the-flowers',
  },
  {
    slug: 'private-celebrations',
    name: 'Private celebrations',
    summary: 'Anniversaries, dinners and evenings that need no other reason.',
    description:
      'For the evenings held at home, in a garden or in a room hired for the night. We work with the character of the space and change how it feels to be inside it.',
    mayInclude: ['Dining and lounge settings', 'Lighting', 'Flowers and tableware', 'Outdoor styling'],
    image: 'lanternSupper',
    project: 'lantern-supper',
  },
  {
    slug: 'proposal-setups',
    name: 'Proposal setups',
    summary: 'One question, and a place worthy of asking it.',
    description:
      'A proposal lasts a few minutes and is retold for years. We design the approach as carefully as the setting itself, and plan the setup so that the surprise stays a surprise.',
    mayInclude: ['Floral arch or backdrop', 'Candle pathway', 'Discreet setup planning', 'Personal details'],
    image: 'candlelitArch',
    project: 'the-question',
  },
  {
    slug: 'other-occasions',
    name: 'Other special occasions',
    summary: 'Something else in mind? Tell us about it.',
    description:
      'Some events do not fit a category, and those are often the most interesting to design. Describe the occasion and we will talk through what is possible.',
    mayInclude: ['A conversation about your idea', 'A styling concept made for the occasion'],
    image: 'bloomVessel',
    project: null,
  },
]

export const findService = (slug) => services.find((service) => service.slug === slug)
