import { z } from "zod";

export const productStages = [
  "Idea",
  "Private beta",
  "Public beta",
  "Live product",
  "Preparing to launch"
] as const;

export const serviceOptions = [
  "First Impression Audit",
  "UX & Product Audit",
  "Launch Readiness Audit",
  "Custom scope"
] as const;

export const platformOptions = ["Desktop", "Mobile", "Both"] as const;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  company: z.string().trim().min(2, "Enter your company or product name.").max(120),
  productUrl: z
    .string()
    .trim()
    .url("Enter a valid product URL, including https://.")
    .max(240),
  productStage: z.enum(productStages),
  service: z.enum(serviceOptions),
  whatToTest: z.string().trim().min(20, "Add a little more context.").max(1200),
  platforms: z.enum(platformOptions),
  keyFlow: z.string().trim().min(8, "Describe the key flow to test.").max(500),
  deadline: z.string().trim().max(80).optional(),
  details: z.string().trim().max(1200).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm the privacy consent." })
  }),
  turnstileToken: z.string().optional()
});

export type ContactInput = z.infer<typeof contactSchema>;
