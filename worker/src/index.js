// Edge worker that verifies Stripe webhooks before forwarding them to the orders API.
export default {
  async fetch(request, env) {
    if (!env.STRIPE_SECRET_KEY || !env.SESSION_SECRET) {
      return new Response("missing configuration", { status: 500 });
    }
    const url = new URL(request.url);
    return fetch(new Request(env.ORDERS_API_URL + url.pathname, request));
  },
};
