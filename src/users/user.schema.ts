import { z } from "zod";

export enum UserRole {
    Sponsor = 'sponsor',
    Admin = 'admin',
}

export const UserRoleSchema = z.enum(UserRole);

export const UserSchema = z.object({
    id: z.number().int().positive(),
    name: z.string().trim().min(1),
    email: z.email(),
    role: UserRoleSchema,
}).strict();

export const CreateUserSchema = UserSchema.omit({
    id: true,
    role: true
}).extend({
    password: z.string().trim().min(8),
});

export const UpdateUserSchema = CreateUserSchema.omit({
    password: true
}).partial();

export const LoginUserSchema = CreateUserSchema.pick({
    email: true,
    password: true,
}).strict();