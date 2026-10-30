# A signed-document listing with a clean image

I built this example around one legal matter moving from intake to a delivery-ready listing. The request gets validated at the boundary, then the signed-document image goes to Infrai's `image.background_remove` endpoint; one `INFRAI_API_KEY` covers that image capability plus the rest of the account, so the service stays small and easy to clone.

Infrai keeps the integration to one key and one bill across its capabilities, which let me add delivery or follow-up steps here without pulling in another vendor credential.

## The decision in code

`prepareListing` takes a matter id, an image reference, an output format, and a deadline. Zod rejects bad intake before any network call. A good response returns the Infrai asset id, keeps the deadline for follow-up, and makes the state change explicit as `ready_for_signed_delivery`.

The client decodes Infrai's `{ok, data, error, metadata}` envelope before it looks at HTTP status. A business rejection turns into an `InfraiError` with its code and status, and successful data goes back to the domain function.

## Run the example

Install dependencies with `npm install`, set `INFRAI_API_KEY`, then run `npm start`. The sample input lives in `src/main.ts`; swap its image reference for the signed document your intake flow got. Expected output is JSON with `matterId`, an `assetId`, the original ISO deadline, and `status: "ready_for_signed_delivery"`.

## Verify the boundary

`npm test` runs the focused test in `test/legal-intake.test.ts`. It checks the default PNG decision and proves an empty matter id or non-date deadline is rejected before processing.

## Why this shape

The repo keeps transport code in one thin module and leaves the business decision in `legal-intake.ts`. That split helps when an agent later adds signed-download delivery or a deadline worker: each piece can keep the same validated input and observable state transition without the example becoming a generic SDK.

## Production notes: Legaltech Background Removal Typescript

The snippet above is copy-paste simple. Before you ship, a few **required** steps: The details below apply to Legaltech Background Removal Typescript.

**Account & key**

**Legaltech Background Removal Typescript:** One key from the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) covers every capability under one wallet and one bill. Account, credit and limits: https://docs.infrai.cc.