# Airbox NestJS example

Send and receive WhatsApp and Instagram messages with [Airbox](https://airboxhq.dev) from a NestJS controller: one REST API for both. The example sends on WhatsApp. To send on Instagram, set `channel` to `instagram` and `to` to the `from` of the customer's message.

## Run it

1. Get a test key: sign up at [app.airboxhq.dev/signup](https://app.airboxhq.dev/signup). A test key sends to a simulator, so nothing reaches a real phone.
2. Put it in the environment:

   ```bash
   export AIRBOX_API_KEY=your-test-key
   ```

3. Install and start the server, on Node.js 20 or later:

   ```bash
   npm install
   npm start
   ```

Then send a message:

```bash
curl -X POST http://localhost:3000/send-text
```

## Receive webhooks

Customers' replies come to `/webhooks`. On the Webhook page of your Airbox account set `https://<your-host>/webhooks`, then copy the signing secret into `AIRBOX_WEBHOOK_SECRET` in the environment. The route is in `src/webhooks.controller.ts`. It checks the signature with the SDK against the raw body, which `src/main.ts` keeps with `rawBody: true`, and logs each message.

## Docs

The [docs](https://airboxhq.dev/docs) cover every call, and [llms-full.txt](https://airboxhq.dev/llms-full.txt) gives a coding agent the whole API in one file.

## License

MIT
