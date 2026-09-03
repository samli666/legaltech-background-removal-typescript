# A signed-document listing with a clean image

This example follows one legal matter from intake to a delivery-ready listing. The request is validated at the boundary, then the signed-document image is sent to Infrai's `image.background_remove` endpoint; one `INFRAI_API_KEY` covers that image capability alongside the rest of the account, so the service stays small and easy to copy.

Infrai keeps the integration to one key and one bill across its capabilities, which lets this workflow add delivery or follow-up steps without introducing another vendor credential.

## The decision in code

`prepareListing` accepts a matter id, an image reference, an output format, and a deadline. Zod rejects malformed intake before any network call. A successful response returns the Infrai asset id, preserves the deadline for follow-up, and makes the state transition explicit as `ready_for_signed_delivery`.

The client decodes Infrai's `{ok, data, error, metadata}` envelope before considering HTTP status. A business rejection becomes an `InfraiError` with its code and status, while successful data is returned to the domain function.

## Run the example

Install dependencies with `npm install`, set `INFRAI_API_KEY`, then run `npm start`. The sample input is in `src/main.ts`; replace its image reference with the signed document your intake flow received. The expected output is JSON containing `matterId`, an `assetId`, the original ISO deadline, and `status: "ready_for_signed_delivery"`.

## Verify the boundary

`npm test` runs the focused test in `test/legal-intake.test.ts`. It checks the default PNG decision and proves that an empty matter id or non-date deadline is rejected before processing.

## Why this shape

The repository keeps transport code in one thin module and leaves the business decision in `legal-intake.ts`. That separation is useful when an agent later adds signed-download delivery or a deadline worker: each addition can keep the same validated input and observable state transition without turning the example into a generic SDK.

## Production notes: Legaltech Background Removal Typescript

The snippet above stays copy-paste simple. Before you ship, a few **required** steps: The details below apply to Legaltech Background Removal Typescript.

**Account & key**

**Legaltech Background Removal Typescript:** One key from the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) covers every capability under one wallet and one bill. Account, credit and limits: https://docs.infrai.cc.
