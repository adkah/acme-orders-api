# Acme orders API

Run locally with `npm run dev`. Copy `.env.example` to `.env` and fill in the values first.

Production runs on Vercel (project `acme-orders-api`). The Postgres database lives in a private subnet in our AWS VPC, with no public access. The `Migrate database` workflow runs migrations on every push to `main`.
