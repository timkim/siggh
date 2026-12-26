# siggh.us

The SIG Global website: SvelteKit and Tailwind CSS, set up to run on Cloudflare Workers.

## Work on it

```sh
npm install
npm run dev        # edit with live reload
npm run preview    # the production build, run locally; form emails are printed, not sent
npm test
npm run check
```

- Site copy, product lines and logos: `src/lib/content.ts`
- Die-cut piece artwork: `src/lib/pieces.ts`
- Colours and type: `src/app.css`
- Inquiry form: `src/lib/components/InquiryForm.svelte`, checked and emailed by
  `src/lib/inquiry.ts` and `src/routes/contact/+page.server.ts`

## Turning on email

Inquiries go to `hello@siggh.us`, with the customer's address as reply-to. Before the form can
send for real, in Cloudflare (Compute > Email Service):

1. Add `hello@siggh.us` as a destination address, and click the link Cloudflare emails to it.
   Sending to a verified address is free on the Workers Free plan.
2. Under Email Sending, onboard **`forms.siggh.us`**, not `siggh.us`. Onboarding adds a DMARC record
   with `p=reject` when a domain has none. On `siggh.us` that could cause the team's normal
   Outlook mail to be rejected, because DKIM isn't set up there yet.

Don't turn on Email Routing for `siggh.us`. It needs to replace the MX records that deliver to Outlook.

To change the inbox, edit `INQUIRY_TO` in `wrangler.jsonc`. To send inquiries somewhere else for a
while, such as during testing, add a secret named `INQUIRY_TO_OVERRIDE` to the Worker. Delete the
secret to go back to `INQUIRY_TO`. Either address has to be a verified destination address.

## Deploy

`npm run deploy` publishes to a `workers.dev` address. Pointing `siggh.us` at it is a separate DNS
step. Leave the MX, TXT and `autodiscover` records alone when doing that.
