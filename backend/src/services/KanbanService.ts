import { IColumnRepository, ICardRepository } from '../repositories/IKanbanRepository';
import { Column, Card } from '@prisma/client';

export class KanbanService {
    constructor(
        private columnRepo: IColumnRepository,
        private cardRepo: ICardRepository
    ) { }

    async getBoard(): Promise<Column[]> {
        return this.columnRepo.findAll();
    }

    async createColumn(title: string, order: number): Promise<Column> {
        return this.columnRepo.create(title, order);
    }

    async createCard(title: string, description: string, columnId: string, order: number): Promise<Card> {
        return this.cardRepo.create({ title, description, columnId, order });
    }

    async moveCard(cardId: string, targetColumnId: string, newOrder: number): Promise<Card> {
        // In a real app, we might need to shift other cards' orders.
        // For simplicity/basic endpoints, we just update the card.
        return this.cardRepo.update(cardId, { columnId: targetColumnId, order: newOrder });
    }

    async deleteCard(cardId: string): Promise<void> {
        return this.cardRepo.delete(cardId);
    }
}
