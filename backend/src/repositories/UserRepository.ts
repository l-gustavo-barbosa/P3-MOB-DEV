import { PrismaClient, User } from '@prisma/client';
import { IUserRepository } from './IUserRepository';
import { prisma } from '../prisma/client';

export class UserRepository implements IUserRepository {
    constructor(private db: PrismaClient = prisma) { }

    async create(data: any): Promise<User> {
        return this.db.user.create({ data });
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.db.user.findUnique({ where: { email } });
    }

    async findById(id: string): Promise<User | null> {
        return this.db.user.findUnique({ where: { id } });
    }

    async update(id: string, data: Partial<User>): Promise<User> {
        return this.db.user.update({ where: { id }, data });
    }

    async delete(id: string): Promise<void> {
        await this.db.user.delete({ where: { id } });
    }
}
