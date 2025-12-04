import { Column, Card } from '@prisma/client';

export interface IColumnRepository {
    findAll(): Promise<Column[]>;
    create(title: string, order: number): Promise<Column>;
    update(id: string, data: Partial<Column>): Promise<Column>;
    delete(id: string): Promise<void>;
}

export interface ICardRepository {
    create(data: Partial<Card>): Promise<Card>;
    update(id: string, data: Partial<Card>): Promise<Card>;
    delete(id: string): Promise<void>;
    findByColumnId(columnId: string): Promise<Card[]>;
}
