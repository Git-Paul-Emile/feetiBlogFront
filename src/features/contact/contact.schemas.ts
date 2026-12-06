import { z } from "zod";
import { contactReasons } from "../store/store.types";

const reasonValues = contactReasons.map((reason) => reason.value) as [
  (typeof contactReasons)[number]["value"],
  ...(typeof contactReasons)[number]["value"][],
];

/** Miroir du validateur serveur de Fééti Store (contact.validator.ts). */
export const contactRequestSchema = z.strictObject({
  firstName: z.string().trim().min(1, "Saisissez votre prénom.").max(80),
  lastName: z.string().trim().min(1, "Saisissez votre nom.").max(80),
  email: z.string().trim().toLowerCase().email("Saisissez une adresse e-mail valide."),
  phone: z.string().trim().min(6, "Saisissez un numéro de téléphone valide.").max(30),
  company: z.string().trim().min(1, "Saisissez le nom de votre société.").max(120),
  vertical: z.string().trim().min(1, "Choisissez votre secteur d’activité.").max(80),
  country: z.string().trim().min(1, "Choisissez votre pays.").max(80),
  ticketsPerYear: z.string().trim().max(40),
  averagePrice: z.string().trim().max(40),
  reason: z.enum(reasonValues, { message: "Choisissez le motif de votre demande." }),
  message: z.string().trim().max(3000),
  // Champ piège anti-robot : doit rester vide.
  website: z.string().max(0),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email("Saisissez une adresse e-mail valide.").max(254),
});
