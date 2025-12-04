import { KanbanService } from '../src/services/KanbanService';
import { IColumnRepository, ICardRepository } from '../src/repositories/IKanbanRepository';

const mockColumnRepo: IColumnRepository = {
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
};

const mockCardRepo: ICardRepository = {
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findByColumnId: jest.fn(),
};

describe('KanbanService', () => {
    let kanbanService: KanbanService;

    beforeEach(() => {
        jest.clearAllMocks();
        kanbanService = new KanbanService(mockColumnRepo, mockCardRepo);
    });

    describe('getBoard', () => {
        it('should return all columns with cards', async () => {
            const columns = [{ id: '1', title: 'To Do', order: 0, cards: [] }];
            (mockColumnRepo.findAll as jest.Mock).mockResolvedValue(columns);

            const result = await kanbanService.getBoard();
            expect(mockColumnRepo.findAll).toHaveBeenCalled();
            expect(result).toEqual(columns);
        });
    });

    describe('moveCard', () => {
        it('should update card position', async () => {
            const cardId = 'card1';
            const targetColumnId = 'col2';
            const newOrder = 1;

            (mockCardRepo.update as jest.Mock).mockResolvedValue({ id: cardId, columnId: targetColumnId, order: newOrder });

            await kanbanService.moveCard(cardId, targetColumnId, newOrder);

            expect(mockCardRepo.update).toHaveBeenCalledWith(cardId, { columnId: targetColumnId, order: newOrder });
        });
    });
});
