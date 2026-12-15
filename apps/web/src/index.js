const api = process.env.ORDERS_API_URL;
const key = process.env.ANALYTICS_WRITE_KEY;
if (!api || !key) {
  console.error("Missing ORDERS_API_URL or ANALYTICS_WRITE_KEY");
  process.exit(1);
}
console.log(`web app using ${api}`);
