import sizes from './image-sizes.json'

/**
 * Every photograph on the site is listed here once.
 *
 * To replace one: save your photo in /photos with the same file name, run
 * `npm run images`, then update its alt text below and delete `concept: true`.
 * `concept` marks temporary artwork and shows a "Concept image" label.
 * `position` controls which part stays visible when the image is cropped.
 */
const define = (name, details) => ({ name, ...sizes[name], ...details })

export const images = {
  longTable: define('long-table', {
    alt: 'A long dining table with taper candles and a runner of cream and blush flowers, beneath draped fabric',
    position: '45% 60%',
    concept: true,
  }),
  roomBare: define('room-1-bare', {
    alt: 'An empty panelled room with tall windows and sunlight on a wooden floor',
    concept: true,
  }),
  roomPlanned: define('room-2-planned', {
    alt: 'The same room with the layout taped on the floor and plain white blocks marking the table, chairs and backdrop',
    concept: true,
  }),
  roomPrepared: define('room-3-prepared', {
    alt: 'The same room with ceiling drapes hung, a long table dressed in linen and chairs in place',
    concept: true,
  }),
  roomDressed: define('room-4-dressed', {
    alt: 'The same room in the evening, fully dressed with flowers and lit by candles',
    concept: true,
  }),
  ceremonyAisle: define('ceremony-aisle', {
    alt: 'A ceremony aisle lined with flowers, leading to a floral arch in front of pleated drapes',
    position: '50% 60%',
    concept: true,
  }),
  tableSetting: define('table-setting', {
    alt: 'Place settings with stacked plates, rolled taupe napkins and glassware beside a floral runner',
    concept: true,
  }),
  bloomVessel: define('bloom-vessel', {
    alt: 'Cream and blush flowers with trailing leaves in a dark clay vase on a plaster plinth',
    position: '50% 40%',
    concept: true,
  }),
  cakeTable: define('cake-table', {
    alt: 'A three-tier cake with fresh flowers on a round linen table, with candles on the floor',
    position: '50% 60%',
    concept: true,
  }),
  corporateStage: define('corporate-stage', {
    alt: 'A conference stage with layered panels in cream and bronze, two armchairs and floral groupings',
    concept: true,
  }),
  lanternSupper: define('lantern-supper', {
    alt: 'A low wooden table with floor cushions beneath a cloud of glowing paper lanterns',
    concept: true,
  }),
  candlelitArch: define('candlelit-arch', {
    alt: 'A floral arch in a dark room, approached by a path of petals between rows of lit candles',
    position: '50% 75%',
    concept: true,
  }),
  drapery: define('drapery', {
    alt: 'Close view of cream pleated fabric crossed by a taupe silk swag',
    concept: true,
  }),
  hangingFlorals: define('hanging-florals', {
    alt: 'A round table set for a small gathering beneath a suspended cloud of flowers',
    concept: true,
  }),
}
