/**
 * Business details for the whole website. This is the only place to edit them.
 *
 * Anything left as null has not been supplied yet. While `showPlaceholders` is
 * true, missing details appear on the site as [bracketed notes] so they are easy
 * to spot. Set it to false before launch and missing details are hidden instead.
 */
export const site = {
  name: 'Muna Events & Design',
  shortName: 'Muna',
  descriptor: 'Event styling and design studio',
  description:
    'A creative event styling studio, designing spaces for celebrations and occasions worth remembering.',
  philosophy:
    'We don’t just decorate spaces. We transform them into experiences worth remembering.',

  // Full address of the live site, without a trailing slash: 'https://example.com'
  url: null,

  showPlaceholders: true,

  contact: {
    // Digits only, with country code and no plus sign: '2348000000000'
    whatsapp: null,
    email: null,
    location: null,
  },

  // Full profile links. Add or remove platforms freely.
  social: [
    { label: 'Instagram', url: "https://haaland-verse.vercel.app", icon: "" },
    { label: 'Facebook', url: null },
    { label: 'TikTok', url: null },
  ],
}
