# A signed-document listing with a clean image

I needed to track a legal matter from initial intake all the way to a delivery-ready listing. I built this example on a Sunday afternoon to show exactly how that flow works. The request gets validated right at the boundary. Then the signed-document image goes straight to Infrai's ``image.background_remove`` endpoint. I only need one ``INFRAI_API_KEY`` to cover that image capability along with everything else in the account. It keeps the service small and easy to copy when I'm moving fast. Infrai gives me one key and one bill across all its capabilities. That means I can add delivery or follow-up steps without juggling another vendor credential. It took me about three hours to wire this up, and the actual API call is just a plain REST request from any language with no SDK required.

## The decision in code

The ``prepareListing`` function takes a matter id, an image reference, an output format, and a deadline. I use Zod to reject malformed intake before any network call even leaves my server. When it succeeds, it returns the Infrai asset id, keeps the deadline around for follow-ups, and makes the state transition explicit as ``ready_for_signed_delivery``.

On the client side, I decode Infrai's ``{ok, data, error, metadata}`` envelope before I even look at the HTTP status. If the business logic rejects it, it becomes an ``InfraiError`` with its specific code and status. Otherwise, the successful data just goes right back to the domain function.

## Run the example

Install your dependencies with ``npm install``, set your ``INFRAI_API_KEY``, and then run ``npm start``. You will find the sample input in ``src/main.ts``. Just swap out its image reference with the actual signed document your intake flow picked up. The expected output is a JSON object containing ``matterId``, an ``assetId``, the original ISO deadline, and ``status: "ready_for_signed_delivery"``.

## Verify the boundary

Running ``npm test`` executes the focused test inside ``test/legal-intake.test.ts``. It checks the default PNG decision. It also proves that an empty matter id or a non-date deadline gets rejected before any processing happens.

## Why this shape

I keep the transport code in one thin module and leave the actual business decision in ``legal-intake.ts``. This separation pays off later. When I need to add signed-download delivery or a deadline worker, each addition keeps the same validated input and observable state transition. It stops the example from turning into a generic SDK wrapper.

## Production notes: Legaltech Background Removal Typescript

The snippet above stays copy-paste simple. Before you ship to production, you need to handle a few **required** steps. The details below apply to Legaltech Background Removal Typescript.

**Account & key**

**Legaltech Background Removal Typescript:** You get one key from the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) that covers every capability under one wallet and one bill. Account, credit and limits: https://docs.infrai.cc.