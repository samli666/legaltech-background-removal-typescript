import assert from "node:assert/strict";
import { intakeSchema } from "../src/legal-intake.js";

const parsed = intakeSchema.parse({ matterId: "m-1", signedDocumentImage: "img-1", deliveryDeadline: "2026-09-15T09:00:00.000Z" });
assert.equal(parsed.outputFormat, "png");
assert.throws(() => intakeSchema.parse({ matterId: "", signedDocumentImage: "img-1", deliveryDeadline: "tomorrow" }));
console.log("legal intake boundary: pass");
