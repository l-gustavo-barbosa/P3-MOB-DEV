import { PrismaClient, Column, Card } from '@prisma/client';
import { IColumnRepository, ICardRepository } from './IKanbanRepository';
import { prisma } from '../prisma/client';

export class ColumnRepository implements IColumnRepository {
    constructor(private db: PrismaClient = prisma) { }

    async findAll(): Promise<Column[]> {
        return this.db.column.findMany({
            include: { cards: { orderBy: { order: 'asc' } } },
            orderBy: { order: 'asc' },
        });
    }

    async create(title: string, order: number): Promise<Column> {
        return this.db.column.create({ data: { title, order } });
    }

    async update(id: string, data: Partial<Column>): Promise<Column> {
        return this.db.column.update({ where: { id }, data });
    }

    async delete(id: string): Promise<void> {
        await this.db.column.delete({ where: { id } });
    }
}

export class CardRepository implements ICardRepository {
    constructor(private db: PrismaClient = prisma) { }

    async create(data: any): Promise<Card> {
        return this.db.card.create({ data });
    }

    async update(id: string, data: Partial<Card>): Promise<Card> {
        return this.db.card.update({ where: { id }, data });
    }

    async delete(id: string): Promise<void> {
        await this.db.card.delete({ where: { id } });
    }

    async findByColumnId(columnId: string): Promise<Card[]> {
        return this.db.card.findMany({ where: { columnId }, orderBy: { order: 'asc' } });
    }
}
