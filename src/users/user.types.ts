import { z } from "zod";

import {
    UserSchema,
    UpdateUserSchema,
    CreateUserSchema,
    LoginUserSchema
} from "./user.schema";

export type UserDto = z.infer<typeof UserSchema>;
export type CreateUserDto = z.infer<typeof CreateUserSchema>;
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;

export type UserLoginDto = z.infer<typeof LoginUserSchema>;

export type UnsafeUserEntity = UserDto & {
    passwordHash: string;
};

export type UnsafeCreateUserDto = Omit<UnsafeUserEntity, 'id'>;