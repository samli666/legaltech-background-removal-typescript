import { prepareListing } from "./legal-intake.js";

const sample = {
  matterId: "matter-1042",
  signedDocumentImage: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
  outputFormat: "png",
  deliveryDeadline: "2026-09-15T09:00:00.000Z"
};

const result = await prepareListing(sample);
console.log(JSON.stringify(result, null, 2));
