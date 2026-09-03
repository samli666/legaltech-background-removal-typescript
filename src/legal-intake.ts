import { z } from "zod";
import { removeBackground } from "./infra-client.js";

export const intakeSchema = z.object({
  matterId: z.string().min(1),
  signedDocumentImage: z.string().min(1),
  outputFormat: z.enum(["png", "jpg"]).default("png"),
  deliveryDeadline: z.string().datetime()
});
export type MatterIntake = z.infer<typeof intakeSchema>;

export async function prepareListing(input: unknown) {
  const matter = intakeSchema.parse(input);
  const cutout = await removeBackground(matter.signedDocumentImage, matter.outputFormat);
  return { matterId: matter.matterId, assetId: cutout.id, followUpAt: matter.deliveryDeadline, status: "ready_for_signed_delivery" as const };
}
