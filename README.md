# Acme orders API

Run locally with `npm run dev`. Copy `.env.example` to `.env` and fill in the values first.

Production runs on Vercel (project `acme-orders-api`). The Postgres database lives in a private subnet in our AWS VPC, with no public access. The `Migrate database` workflow runs migrations on every push to `main`.

## Other pieces

- `scripts/report.js` is the nightly sales report. It runs from cron on the `ops-1` VM as `0 2 * * * cd /srv/acme-orders-api && infisical run --env=prod -- node scripts/report.js`, using Adrian's Infisical login on that VM.
- `docker-compose.yml` runs the API on `ops-1` for customers who can't use Vercel. It reads `.env.production`.
- `worker/` is the `acme-orders-edge` Cloudflare Worker that verifies Stripe webhooks. Its secrets are set by hand with `wrangler secret put`.
- `terraform/` creates the RDS instance. The master password comes from a local `prod.tfvars` file.
- The repo is mirrored to GitLab (`gitlab.com/adkah/acme-orders-api`), where `.gitlab-ci.yml` runs the tests and deploys from `main`. The deploy job reads `DATABASE_URL` and `STRIPE_SECRET_KEY` from GitLab CI/CD variables.
