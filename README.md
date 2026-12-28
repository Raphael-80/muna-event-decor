# Muna Events & Design

Multi-page website and portfolio. React, Vite, Tailwind CSS v4, React Router and Motion, in plain JavaScript.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev       # work on the site locally
npm run build     # production build, in /dist
npm run preview   # view the production build
npm run images    # process new photographs from /photos
```

## Before launch

1. **Contact details:** `src/config/site.js`. Add the WhatsApp number (digits only, with country code), email, location, social links and the live web address. Until the WhatsApp number is set, enquiries open WhatsApp and ask the visitor to pick a contact.
2. **Hide leftover placeholders:** set `showPlaceholders: false` in the same file.
3. **Services:** `src/data/services.js`. The eight listed are provisional. Keep only what Muna offers.
4. **Photographs and projects:** see below.
5. **Brand story:** `story` in `src/data/about.js`.
6. **Process wording:** `src/data/process.js`.
7. **Testimonials:** `src/data/testimonials.js`. The homepage section appears once a genuine one is added.

## Replacing photographs

Every current image is a computer-generated placeholder and is labelled "Concept image" on the site.

1. Save the new photo in `/photos` with the same file name as the one it replaces, and delete the old file. Aim for at least 2000px on the long side.
2. Run `npm run images`.
3. In `src/data/images.js`, update the `alt` text and delete `concept: true`.

To add a photo, save it in `/photos`, run the command, then add an entry to `images.js`.

Projects are in `src/data/projects.js`. When an entry becomes a real event, rewrite its text and set `concept: false`.

## Where things are

| Folder | Contents |
|---|---|
| `src/config` | Business details, navigation, page titles and descriptions |
| `src/data` | Services, projects, images, process, about, testimonials |
| `src/pages` | One file per page |
| `src/components` | Building blocks, grouped by the page that uses them |
| `src/hooks`, `src/utils` | Form state, WhatsApp message, validation, gallery layout |
| `src/index.css` | Colours, type sizes, spacing |

## Deploy to Vercel

Import the project in Vercel and keep the detected Vite settings. `vercel.json` handles page addresses. Set `url` in `src/config/site.js` to the live address and redeploy, so link previews show an image and a sitemap is created.
