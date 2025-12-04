import { Request, Response } from 'express';
import { UserService } from '../services/UserService';
import { UserRepository } from '../repositories/UserRepository';

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

export class UserController {
    static async getProfile(req: Request, res: Response) {
        try {
            // @ts-ignore
            const userId = req.user.userId;
            const user = await userService.getUser(userId);
            if (!user) return res.status(404).json({ error: 'User not found' });
            res.json(user);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    static async updateProfile(req: Request, res: Response) {
        try {
            // @ts-ignore
            const userId = req.user.userId;
            const user = await userService.updateUser(userId, req.body);
            res.json(user);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async deleteAccount(req: Request, res: Response) {
        try {
            // @ts-ignore
            const userId = req.user.userId;
            await userService.deleteUser(userId);
            res.status(204).send();
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}
