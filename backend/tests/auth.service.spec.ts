import { AuthService } from '../src/services/AuthService';
import { IUserRepository } from '../src/repositories/IUserRepository';
import { User } from '@prisma/client';
import bcrypt from 'bcryptjs';

// Mock Repository
const mockUserRepository: IUserRepository = {
    create: jest.fn(),
    findByEmail: jest.fn(),
    findById: jest.fn(),
};

describe('AuthService', () => {
    let authService: AuthService;

    beforeEach(() => {
        jest.clearAllMocks();
        authService = new AuthService(mockUserRepository);
    });

    describe('register', () => {
        it('should register a new user', async () => {
            const userData = { email: 'test@example.com', password: 'password123', name: 'Test User' };
            const hashedPassword = 'hashedPassword';
            (mockUserRepository.findByEmail as jest.Mock).mockResolvedValue(null);
            (mockUserRepository.create as jest.Mock).mockResolvedValue({ ...userData, id: '1', password: hashedPassword, role: 'USER', createdAt: new Date(), updatedAt: new Date() });

            // Mock bcrypt
            jest.spyOn(bcrypt, 'hash').mockImplementation(async () => hashedPassword);

            const result = await authService.register(userData.email, userData.password, userData.name);

            expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(userData.email);
            expect(mockUserRepository.create).toHaveBeenCalled();
            expect(result).toHaveProperty('id');
            expect(result.email).toBe(userData.email);
        });

        it('should throw error if user already exists', async () => {
            const userData = { email: 'test@example.com', password: 'password123', name: 'Test User' };
            (mockUserRepository.findByEmail as jest.Mock).mockResolvedValue({ ...userData, id: '1' });

            await expect(authService.register(userData.email, userData.password, userData.name)).rejects.toThrow('User already exists');
        });
    });
});
