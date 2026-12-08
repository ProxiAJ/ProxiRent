# ProxiRent
Find rentals near you anywhere in the US, with roommate shortlists and landlord listings.

## Local setup

> The app is created in #1. Until that is merged, `npm install` and `npm run dev` will not work yet.

1. Install the current [Node.js LTS](https://nodejs.org/) (it includes npm). We use npm only, not yarn or pnpm.
2. Clone the repo and install dependencies:

   ```bash
   git clone https://github.com/ProxiAJ/ProxiRent.git
   cd ProxiRent
   npm install
   ```

3. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

   Fill in each value using the comment above it in the file. Ask a teammate for access to the Supabase, RentCast and Mapbox accounts. `.env.local` is git-ignored, so never commit it and never paste real values into `.env.example`.

   Variables marked `SERVER-ONLY SECRET` must only be used in server code. Anything starting with `NEXT_PUBLIC_` is sent to the browser, so a secret must never have that prefix.

4. Start the app:

   ```bash
   npm run dev
   ```

   Then open http://localhost:3000.

There is no local database. Development runs against the hosted Supabase project.
