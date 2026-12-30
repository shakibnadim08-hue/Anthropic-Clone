# Anthropic Clone

*A frontend study of Anthropic’s public website, built with React, TypeScript, and Vite.*

This project recreates the feel of the site’s editorial homepage: a scroll-responsive hero, layered navigation, search, announcement cards, and article dialogs. The interface is built from reusable React components, with its copy and navigation kept in local data files.

## What you can explore

- A responsive homepage with an expanding hero and featured stories
- Desktop dropdowns and a full-screen navigation menu
- Search across the project’s article collection
- Article and model-selection dialogs

## Get it running

Install [Node.js](https://nodejs.org/) and npm, then run:

```sh
npm install
npm run dev
```

Vite will print the local address. To check the code and build a production bundle, run:

```sh
npm run lint
npm run build
```

## Find your way around

```text
src/
├── components/       Header, menus, page sections, search, and dialogs
├── data/
│   ├── editorial.ts  Article content
│   ├── homepage.ts   Announcement and safety cards
│   ├── navigation.ts Menus and featured stories
│   ├── search.ts     Search terms and indexed articles
│   └── types.ts      Shared content types
├── App.tsx           Page state and composition
├── index.css         Global styles and animations
└── main.tsx          React entry point

public/assets/images/ Images used by the page
```

The content modules are the easiest place to start if you want to change what appears on the page. The components that render them are in `src/components/`.

## A note on the content

This is an unofficial frontend project. The headlines, dates, and model details are sample copy written for the recreation, not live Anthropic announcements.
