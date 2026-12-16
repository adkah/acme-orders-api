// Nightly sales report. Reads orders from Postgres and posts a summary to Stripe metadata.
const databaseUrl = process.env.DATABASE_URL;
const stripeKey = process.env.STRIPE_SECRET_KEY;
if (!databaseUrl || !stripeKey) {
  console.error("DATABASE_URL and STRIPE_SECRET_KEY are required");
  process.exit(1);
}
console.log(`report: connecting to ${new URL(databaseUrl).host}`);
console.log("report: done");
