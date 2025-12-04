import { IUserRepository } from '../repositories/IUserRepository';
import { User } from '@prisma/client';

export class UserService {
    constructor(private userRepository: IUserRepository) { }

    async getUser(id: string): Promise<User | null> {
        return this.userRepository.findById(id);
    }

    async updateUser(id: string, data: Partial<User>): Promise<User> {
        return this.userRepository.update(id, data);
    }

    async deleteUser(id: string): Promise<void> {
        return this.userRepository.delete(id);
    }
}
