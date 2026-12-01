import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { LoginUserSchema } from '../users/user.schema';
import { CreateSponsorSchema } from '../sponsors/sponsor.schema';

export class AuthController {
    constructor(
        private readonly authService: AuthService
    ) {}

    register = async (req: Request, res: Response) => {
        const validate = CreateSponsorSchema.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).send({
                message: "Invalid request body",
                errors: validate.error.issues
            });
        }
        
        const user = await this.authService.registerUser(validate.data);
        return res.status(201).send(user);
    }

    login = async (req: Request, res: Response) => {
        const validate = LoginUserSchema.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).send({
                message: "Invalid request body",
                errors: validate.error.issues
            });
        }

        const token = await this.authService.loginUser(validate.data);
        if (!token) {
            return res.status(401).send({ message: "Invalid email or password" });
        }

        return res.status(200).send({ message: "Login successful", token });
    }

    logout = (req: Request, res: Response) => {
        this.authService.logoutUser(req.user!);
        return res.status(200).send({ message: "Logout successful" });
    }
}