# Artisan Story

Artisan Story is a digital heritage platform for documenting Ethiopian artisans and the handmade products they create. It connects craft makers with customers by giving artisans a place to share their profiles and product stories, and by linking each physical item to a scannable QR code.

## What the system does

- **Artisan portal:** Artisans can register, maintain a profile, follow their registration status, and manage their products.
- **Product and item records:** Products can include craft category, materials, techniques, and cultural background. Individual pieces can be tracked separately.
- **QR stories and tags:** Each item can have a unique QR code that opens its public product story. Tags can be prepared for printing.
- **Public discovery:** Visitors can browse artisan profiles and open product stories without an account.
- **ETTE administration:** Staff can review artisan registrations, manage artisan and product records, create item QR codes, and view dashboard analytics and reports.
- **Localization:** The interface and craft content support multiple languages, including English and Ethiopian languages.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available commands

```sh
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Data and prototype notes

This version stores artisan, product, item, activity, and portal-session data in the browser's `localStorage`; it does not connect to a server-side database. Demo data is initialized by the application and can be reset from the administration interface. Data is specific to the browser and device where it was entered.
