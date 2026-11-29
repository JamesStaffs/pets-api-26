import { z } from "zod";
import { UserDto } from "../users/user.types";
import { CreateSponsorSchema, SponsorProfileSchema, UpdateSponsorProfileSchema, UpdateSponsorSchema } from "./sponsor.schema";

export type SponsorProfileDto = z.infer<typeof SponsorProfileSchema>;
export type UpdateSponsorProfileDto = z.infer<typeof UpdateSponsorProfileSchema>;

export type CreateSponsorDto = z.infer<typeof CreateSponsorSchema>;
export type UpdateSponsorDto = z.infer<typeof UpdateSponsorSchema>;

export type SponsorUserDto = UserDto & {
    sponsorProfile: SponsorProfileDto;
};