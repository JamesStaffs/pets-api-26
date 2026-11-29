import { z } from "zod";
import { CreateUserSchema, UpdateUserSchema } from "../users/user.schema";

export const SponsorProfileSchema = z.object({
    userId: z.number().int().positive(),
    city: z.string().trim().min(1),
    newsletterSubscribed: z.boolean(),
}).strict();

const SponsorProfileFieldsSchema = SponsorProfileSchema.omit({ userId: true });

export const CreateSponsorSchema = CreateUserSchema.extend(SponsorProfileFieldsSchema.shape).strict();

export const UpdateSponsorProfileSchema = SponsorProfileFieldsSchema.partial().extend({
    userId: SponsorProfileSchema.shape.userId,
}).strict();

export const UpdateSponsorSchema = UpdateUserSchema.extend(
    SponsorProfileFieldsSchema.partial().shape
).strict();