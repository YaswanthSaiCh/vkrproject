# College Template 2

A distinct academic website design for VKR Group of Institutions. Built with Next.js 16, Tailwind CSS v4, and shadcn/ui.

## Design

- **Typography:** Crimson Pro (headings) + Inter (body)
- **Colors:** Deep navy primary with gold accent
- **Style:** Editorial, institutional, sharp corners
- **Features:** Hero video, parallax sections, featured video block

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding Videos

### Hero Video (Home Page)

1. Download a campus video from [Pexels](https://www.pexels.com/video/college-students-in-class-8198515/), [Coverr](https://coverr.co/stock-video-footage/college-campus), or use your own footage.
2. Save as `public/videos/campus-hero.mp4`
3. The hero will autoplay (muted, loop). If the file is missing, it falls back to the campus image.

### Featured Video (VKR Ready Block)

1. Add your video as `public/videos/featured.mp4`
2. Update `lib/content.js` if needed:
   ```js
   export const featuredVideo = {
     src: "/videos/featured.mp4",
     thumbnail: "/images/college-building.jpg",
     title: "VKR Ready",
     subtitle: "Ready to learn, lead, and serve...",
   };
   ```

## Pages

- `/` - Home (hero video, parallax, institutions, principal message, featured video)
- `/about` - About (campus, vision, mission, founder)
- `/engineering` - Engineering programs, placements, courses, facilities, team
- `/polytechnic` - Polytechnic departments
- `/contact` - Contact form, admissions, map

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- shadcn/ui (base-nova)
- lucide-react
- react-countup
